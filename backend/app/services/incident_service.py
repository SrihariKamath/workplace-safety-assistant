from datetime import datetime

from .. import data
from ..models import Incident, IncidentCreate, Notification, Severity


def list_incidents() -> list[Incident]:
    # Future: replace with Databricks Delta Table query for incident reports.
    return sorted(data.incidents, key=lambda item: item.reported_at, reverse=True)


def create_incident(payload: IncidentCreate) -> Incident:
    incident = Incident(
        id=data.next_incident_id(),
        status="Open",
        reported_at=datetime.utcnow(),
        **payload.model_dump(),
    )
    data.incidents.append(incident)

    if incident.severity in {Severity.high, Severity.critical}:
        data.notifications.insert(
            0,
            Notification(
                id=data.next_notification_id(),
                title=f"{incident.severity.value} severity incident submitted",
                message=f"{incident.incident_type} reported at {incident.location}.",
                severity=incident.severity,
                created_at=datetime.utcnow(),
                related_incident_id=incident.id,
            ),
        )

    return incident
