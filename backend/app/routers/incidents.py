from fastapi import APIRouter

from ..models import Incident, IncidentCreate
from ..services.incident_service import create_incident, list_incidents

router = APIRouter()


@router.get("", response_model=list[Incident])
def get_incidents() -> list[Incident]:
    return list_incidents()


@router.post("", response_model=Incident, status_code=201)
def post_incident(payload: IncidentCreate) -> Incident:
    return create_incident(payload)
