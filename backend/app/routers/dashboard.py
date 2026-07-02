from fastapi import APIRouter

from ..models import DashboardMetrics
from ..services.dashboard_service import get_metrics

router = APIRouter()


@router.get("/metrics", response_model=DashboardMetrics)
def metrics() -> dict:
    return get_metrics()
