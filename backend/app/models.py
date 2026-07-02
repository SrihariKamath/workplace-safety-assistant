from datetime import date, datetime
from enum import Enum
from typing import List, Optional

from pydantic import BaseModel, Field


class Severity(str, Enum):
    low = "Low"
    medium = "Medium"
    high = "High"
    critical = "Critical"


class IncidentCreate(BaseModel):
    location: str = Field(min_length=2)
    incident_type: str = Field(min_length=2)
    severity: Severity
    description: str = Field(min_length=10)
    equipment_involved: Optional[str] = ""
    immediate_action: str = Field(min_length=5)
    reported_by_role: str = "Employee"


class Incident(IncidentCreate):
    id: str
    status: str
    reported_at: datetime


class DashboardMetrics(BaseModel):
    total_incidents: int
    open_incidents: int
    high_severity_incidents: int
    near_misses: int
    incidents_by_type: List[dict]
    incidents_by_location: List[dict]
    monthly_trend: List[dict]
    severity_breakdown: List[dict]


class SafetyDocument(BaseModel):
    id: str
    title: str
    category: str
    uploaded_date: date
    status: str
    summary: str


class ChatRequest(BaseModel):
    question: str = Field(min_length=2)
    role: str = "Employee"


class SourceDocument(BaseModel):
    title: str
    category: str
    excerpt: str


class ChatResponse(BaseModel):
    answer: str
    sources: List[SourceDocument]
    disclaimer: str


class Notification(BaseModel):
    id: str
    title: str
    message: str
    severity: Severity
    created_at: datetime
    read: bool = False
    related_incident_id: Optional[str] = None
