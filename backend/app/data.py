from datetime import date, datetime, timedelta
from uuid import uuid4

from .models import Incident, Notification, SafetyDocument, Severity

now = datetime.utcnow()

incidents: list[Incident] = [
    Incident(
        id="INC-1001",
        location="Plant A - Assembly",
        incident_type="Near Miss",
        severity=Severity.medium,
        description="Forklift passed within restricted pedestrian zone during shift change.",
        equipment_involved="Forklift FL-22",
        immediate_action="Supervisor paused traffic and reinforced pedestrian walkway controls.",
        reported_by_role="Safety Manager",
        status="Open",
        reported_at=now - timedelta(days=4),
    ),
    Incident(
        id="INC-1002",
        location="Construction Site 3",
        incident_type="Slip / Trip",
        severity=Severity.high,
        description="Worker slipped near temporary stair access after rainfall.",
        equipment_involved="Temporary stairs",
        immediate_action="Area barricaded and anti-slip mats installed.",
        reported_by_role="Employee",
        status="Investigating",
        reported_at=now - timedelta(days=12),
    ),
    Incident(
        id="INC-1003",
        location="Warehouse B",
        incident_type="Equipment",
        severity=Severity.low,
        description="Damaged machine guard identified during pre-use inspection.",
        equipment_involved="Conveyor CV-8",
        immediate_action="Equipment locked out pending maintenance review.",
        reported_by_role="Employee",
        status="Closed",
        reported_at=now - timedelta(days=27),
    ),
    Incident(
        id="INC-1004",
        location="Plant A - Packaging",
        incident_type="Chemical Exposure",
        severity=Severity.critical,
        description="Small chemical splash occurred while transferring cleaning solvent.",
        equipment_involved="Solvent transfer pump",
        immediate_action="Eyewash used, medical evaluation started, spill kit deployed.",
        reported_by_role="Safety Manager",
        status="Open",
        reported_at=now - timedelta(days=35),
    ),
]

documents: list[SafetyDocument] = [
    SafetyDocument(
        id="DOC-1",
        title="PPE Selection Matrix",
        category="PPE",
        uploaded_date=date(2026, 1, 15),
        status="Approved",
        summary="Required eye, hand, hearing, and respiratory protection by work activity.",
    ),
    SafetyDocument(
        id="DOC-2",
        title="Emergency Evacuation Procedure",
        category="Emergency",
        uploaded_date=date(2026, 2, 3),
        status="Approved",
        summary="Alarm response, muster points, accountability, and emergency contacts.",
    ),
    SafetyDocument(
        id="DOC-3",
        title="Lockout Tagout Checklist",
        category="Equipment",
        uploaded_date=date(2026, 2, 26),
        status="Under Review",
        summary="Energy isolation verification steps for maintenance activities.",
    ),
    SafetyDocument(
        id="DOC-4",
        title="OSHA Recordkeeping Guide",
        category="Compliance",
        uploaded_date=date(2026, 3, 9),
        status="Approved",
        summary="Recordable incident definitions and reporting timelines.",
    ),
    SafetyDocument(
        id="DOC-5",
        title="Incident Response Playbook",
        category="Incident Response",
        uploaded_date=date(2026, 4, 1),
        status="Approved",
        summary="Initial response, escalation, investigation, and corrective action workflow.",
    ),
    SafetyDocument(
        id="DOC-6",
        title="Hazardous Atmosphere Response",
        category="Emergency",
        uploaded_date=date(2026, 4, 10),
        status="Approved",
        summary="Controls for gas leaks, oxygen deficiency, vapor releases, atmospheric testing, and ignition source prevention.",
    ),
    SafetyDocument(
        id="DOC-7",
        title="Incident Reporting Policy",
        category="Incident Response",
        uploaded_date=date(2026, 4, 18),
        status="Approved",
        summary="Supervisor notification, emergency escalation, evidence capture, and reporting timelines for workplace incidents.",
    ),
    SafetyDocument(
        id="DOC-8",
        title="Chemical Spill Response Procedure",
        category="Emergency",
        uploaded_date=date(2026, 5, 2),
        status="Approved",
        summary="Spill isolation, evacuation triggers, SDS review, cleanup roles, and emergency response activation.",
    ),
    SafetyDocument(
        id="DOC-9",
        title="Forklift Operation Safety Manual",
        category="Equipment",
        uploaded_date=date(2026, 5, 14),
        status="Approved",
        summary="Forklift inspection, traffic controls, pedestrian separation, load handling, and accident response requirements.",
    ),
]

notifications: list[Notification] = [
    Notification(
        id="NOT-1",
        title="Critical incident requires review",
        message="Chemical exposure at Plant A - Packaging is open.",
        severity=Severity.critical,
        created_at=now - timedelta(days=35),
        related_incident_id="INC-1004",
    ),
    Notification(
        id="NOT-2",
        title="Inspection follow-up due",
        message="Warehouse B conveyor guard repair requires closure evidence.",
        severity=Severity.medium,
        created_at=now - timedelta(days=2),
    ),
]


def next_incident_id() -> str:
    return f"INC-{1000 + len(incidents) + 1}"


def next_notification_id() -> str:
    return f"NOT-{uuid4().hex[:8].upper()}"
