import csv
import io
from users.models import Department, User
from tickets.models import Ticket
from tickets.assignment import assign_ticket_to_staff
from agent.services import classify_grievance
from core.mongo import get_db

def process_ingestion(file_obj):
    try:
        content = file_obj.read()
        print(f"DEBUG: File size: {len(content)} bytes")
        decoded_file = content.decode('utf-8')
        print(f"DEBUG: First 100 chars: {decoded_file[:100]}")
    except Exception as e:
        print(f"DEBUG: Read/Decode Error: {e}")
        return 0, [f"File read error: {e}"]

    io_string = io.StringIO(decoded_file)
    reader = csv.DictReader(io_string)
    print(f"DEBUG: CSV Headers: {reader.fieldnames}")
    
    mongo_db = get_db()
    grievances_collection = mongo_db['grievances']
    
    mongo_db = get_db()
    grievances_collection = mongo_db['grievances']
    
    rows = list(reader) # Read all into memory to distribute
    total_count = len(rows)
    print(f"DEBUG: Processing {total_count} rows with concurrency.")

    import concurrent.futures
    from django.db import connection

    def process_row(row, index):
        try:
            # 1. Save Raw Data (Optional MongoDB)
            mongo_id = ""
            try:
                grievance_doc = { "raw_data": row, "source": "CSV_UPLOAD", "status": "PENDING" }
                insert_result = grievances_collection.insert_one(grievance_doc)
                mongo_id = str(insert_result.inserted_id)
            except Exception:
                pass # MongoDB optional

            # 2. Extract Text
            text_content = row.get("description", "") or row.get("text", "") or str(row)
            
            # 3. AI Classification (Slow Step)
            # This runs in a separate thread, so multiple AI calls happen in parallel (if LLM allows)
            ai_result = classify_grievance(text_content)
            
            department_name = ai_result.get("department", "Other")
            priority = ai_result.get("priority", "MEDIUM").upper()
            summary = ai_result.get("summary", text_content[:50])

            # 4. Map Department (DB Read)
            # Check db connection for thread safety if needed, simple read is usually okay
            dept = Department.objects.filter(name=department_name).first()
            if not dept:
                 dept = Department.objects.filter(name="Other").first() or Department.objects.first()

            # 5. Create Ticket (DB Write)
            ticket = Ticket.objects.create(
                title=summary[:200],
                description=text_content,
                department=dept,
                priority=priority,
                mongo_ref_id=mongo_id,
                status=Ticket.Status.OPEN
            )

            # 6. Assign Staff (DB Read/Write)
            assign_ticket_to_staff(ticket)
            
            # Update Mongo
            if mongo_id:
                try:
                    grievances_collection.update_one(
                        {"_id": insert_result.inserted_id},
                        {"$set": {"status": "PROCESSED", "ticket_id": ticket.id}}
                    )
                except Exception:
                    pass
            
            return (True, None)
        except Exception as e:
            print(f"DEBUG: Row {index} FAILED: {e}")
            return (False, str(e))
        finally:
            # Ensure DB connection is closed for this thread if Django created one
            connection.close()

    # Use ThreadPoolExecutor
    processed_count = 0
    errors = []
    
    # Adjust max_workers based on system. 2-4 is good for CPU/IO mix without overloading local LLM.
    with concurrent.futures.ThreadPoolExecutor(max_workers=3) as executor:
        future_to_row = {executor.submit(process_row, row, i): i for i, row in enumerate(rows)}
        
        for future in concurrent.futures.as_completed(future_to_row):
            success, error = future.result()
            if success:
                processed_count += 1
            else:
                errors.append(error)

    print(f"DEBUG: Processed {processed_count}/{total_count} rows. Errors: {len(errors)}")
    return processed_count, errors
