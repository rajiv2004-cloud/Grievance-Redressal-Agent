from django.db.models import Count, Q
from users.models import User
from .models import Ticket

def assign_ticket_to_staff(ticket):
    """
    Assigns a ticket to the staff member in the ticket's department
    with the lowest number of active (OPEN/IN_PROGRESS) tickets.
    """
    if not ticket.department:
        return None

    # Get all staff in the department
    staff_members = User.objects.filter(
        department=ticket.department,
        role=User.Roles.STAFF
    )

    if not staff_members.exists():
        return None

    # Annotate with active ticket count
    staff_with_counts = staff_members.annotate(
        active_ticket_count=Count(
            'assigned_tickets',
            filter=Q(assigned_tickets__status__in=[Ticket.Status.OPEN, Ticket.Status.IN_PROGRESS])
        )
    ).order_by('active_ticket_count')

    # Select the first one (lowest count)
    best_candidate = staff_with_counts.first()

    if best_candidate:
        ticket.assignee = best_candidate
        ticket.save()
        return best_candidate
    
    return None
