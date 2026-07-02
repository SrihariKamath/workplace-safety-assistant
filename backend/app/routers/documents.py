from fastapi import APIRouter

from ..models import SafetyDocument
from ..services.document_service import list_documents

router = APIRouter()


@router.get("", response_model=list[SafetyDocument])
def get_documents() -> list[SafetyDocument]:
    return list_documents()
