from fastapi import APIRouter

from ..models import Notification
from ..services.notification_service import list_notifications, mark_read

router = APIRouter()


@router.get("", response_model=list[Notification])
def get_notifications() -> list[Notification]:
    return list_notifications()


@router.patch("/{notification_id}/read", response_model=Notification)
def patch_notification_read(notification_id: str) -> Notification:
    return mark_read(notification_id)
