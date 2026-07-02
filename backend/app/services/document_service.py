from ..data import documents
from ..models import SafetyDocument


def list_documents() -> list[SafetyDocument]:
    # Future: load document metadata from Databricks Tables / Delta Tables.
    return documents


def search_relevant_documents(question: str) -> list[SafetyDocument]:
    # Future: call Databricks Vector Search / Knowledge Assistant for RAG retrieval.
    query = question.lower()
    matches = [
        doc
        for doc in documents
        if doc.category.lower() in query or any(word in doc.summary.lower() for word in query.split())
    ]
    return matches[:3] or documents[:3]
