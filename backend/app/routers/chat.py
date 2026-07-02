from fastapi import APIRouter

from ..models import ChatRequest, ChatResponse
from ..services.chat_service import answer_question

router = APIRouter()


@router.post("", response_model=ChatResponse)
def post_chat(payload: ChatRequest) -> ChatResponse:
    return answer_question(payload)
