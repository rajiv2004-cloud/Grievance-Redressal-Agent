import os
from langchain_community.llms import Ollama
from langchain_core.prompts import PromptTemplate
from langchain_core.output_parsers import JsonOutputParser
from pydantic import BaseModel, Field

# Define expected output structure
class ClassificationResult(BaseModel):
    department: str = Field(description="The department responsible for handling the grievance.")
    priority: str = Field(description="Priority level: LOW, MEDIUM, or HIGH.")
    summary: str = Field(description="A brief summary of the grievance.")

def get_llm():
    # Toggle between Ollama and API based on env or settings
    # For now default to Ollama
    model_name = os.getenv('OLLAMA_MODEL', 'mistral')
    return Ollama(model=model_name)

def classify_grievance(text: str):
    llm = get_llm()
    parser = JsonOutputParser(pydantic_object=ClassificationResult)

    prompt = PromptTemplate(
        template="""You are an AI assistant for a City Grievance System.
        Analyze the following grievance and categorize it into one of these departments:
        [Water Department, Electric Department, Police Department, Sanitation Department, Education Department, Other].
        Also assign a priority (LOW, MEDIUM, HIGH) and provide a short summary.
        
        Grievance: {query}
        
        {format_instructions}
        """,
        input_variables=["query"],
        partial_variables={"format_instructions": parser.get_format_instructions()},
    )

    chain = prompt | llm | parser

    try:
        print(f"DEBUG: Invoking LLM with query: {text[:50]}...")
        result = chain.invoke({"query": text})
        print(f"DEBUG: LLM Result: {result}")
        return result
    except Exception as e:
        print(f"AI ERROR: {str(e)}")
        import traceback
        traceback.print_exc()
        # Fallback
        return {"department": "Other", "priority": "MEDIUM", "summary": f"Auto-classification failed. Error: {str(e)}"}
