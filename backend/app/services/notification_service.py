from fastapi import HTTPException

from ..data import notifications
from ..models import Notification


def list_notifications() -> list[Notification]:
    # Future: read notifications from a Databricks Delta Table or serving endpoint.
    return sorted(notifications, key=lambda item: item.created_at, reverse=True)


def mark_read(notification_id: str) -> Notification:
    for notification in notifications:
        if notification.id == notification_id:
            notification.read = True
            return notification
    raise HTTPException(status_code=404, detail="Notification not found")
