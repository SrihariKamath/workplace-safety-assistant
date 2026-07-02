from fastapi.testclient import TestClient

from backend.app.main import app


client = TestClient(app)


def test_health_endpoint():
    response = client.get("/api/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok", "service": "workplace-safety-assistant"}


def test_dashboard_metrics_endpoint():
    response = client.get("/api/dashboard/metrics")
    body = response.json()

    assert response.status_code == 200
    assert body["total_incidents"] >= 1
    assert body["open_incidents"] >= 1
    assert "incidents_by_type" in body
    assert "incidents_by_location" in body
    assert "monthly_trend" in body
    assert "severity_breakdown" in body


def test_get_incidents_endpoint():
    response = client.get("/api/incidents")
    incidents = response.json()

    assert response.status_code == 200
    assert isinstance(incidents, list)
    assert len(incidents) >= 1
    assert {"id", "location", "incident_type", "severity", "status"}.issubset(incidents[0])


def test_create_incident_endpoint():
    payload = {
        "location": "Plant Test - Assembly",
        "incident_type": "Near Miss",
        "severity": "Medium",
        "description": "A pallet was staged too close to a pedestrian walkway.",
        "equipment_involved": "Pallet jack",
        "immediate_action": "Moved pallet and reminded team about walkway clearance.",
        "reported_by_role": "Employee",
    }

    response = client.post("/api/incidents", json=payload)
    body = response.json()

    assert response.status_code == 201
    assert body["id"].startswith("INC-")
    assert body["status"] == "Open"
    assert body["location"] == payload["location"]
    assert body["severity"] == payload["severity"]


def test_high_severity_incident_creates_notification():
    notifications_before = client.get("/api/notifications").json()
    payload = {
        "location": "Construction Test Zone",
        "incident_type": "Equipment",
        "severity": "High",
        "description": "A crane hook latch failed inspection before a planned lift.",
        "equipment_involved": "Mobile crane",
        "immediate_action": "Lift was stopped and equipment was tagged out.",
        "reported_by_role": "Safety Manager",
    }

    incident_response = client.post("/api/incidents", json=payload)
    assert incident_response.status_code == 201
    incident = incident_response.json()

    notifications_after = client.get("/api/notifications").json()
    related = [item for item in notifications_after if item.get("related_incident_id") == incident["id"]]

    assert len(notifications_after) == len(notifications_before) + 1
    assert related
    assert related[0]["severity"] == "High"
    assert related[0]["read"] is False


def test_chat_endpoint_returns_answer_and_sources():
    response = client.post(
        "/api/chat",
        json={"question": "What PPE is required for solvent transfer?", "role": "Employee"},
    )
    body = response.json()
    source_titles = [source["title"] for source in body["sources"]]

    assert response.status_code == 200
    assert "review the SDS and site PPE matrix" in body["answer"]
    assert "chemical-resistant gloves" in body["answer"]
    assert "splash goggles or a face shield" in body["answer"]
    assert "respiratory protection" in body["answer"]
    assert "ventilation" in body["answer"]
    assert "site-specific SDS" in body["answer"]
    assert body["disclaimer"]
    assert isinstance(body["sources"], list)
    assert len(body["sources"]) >= 1
    assert {"title", "category", "excerpt"}.issubset(body["sources"][0])
    assert source_titles == [
        "PPE Selection Matrix",
        "Chemical Spill Response Procedure",
        "Incident Response Playbook",
    ]


def test_chat_gas_leak_returns_emergency_guidance_and_sources():
    response = client.post(
        "/api/chat",
        json={"question": "There is a gas leak near the loading dock. What should I do?", "role": "Employee"},
    )
    body = response.json()
    source_titles = [source["title"] for source in body["sources"]]

    assert response.status_code == 200
    assert "Stop work immediately" in body["answer"]
    assert "evacuate the affected area" in body["answer"]
    assert "Do not use electrical switches" in body["answer"]
    assert "sparks or ignition" in body["answer"]
    assert "open flames" in body["answer"]
    assert "supervisor and emergency response team" in body["answer"]
    assert "site emergency procedure" in body["answer"]
    assert "does not replace emergency services or official site procedures" in body["disclaimer"]
    assert source_titles == [
        "Emergency Evacuation Procedure",
        "Hazardous Atmosphere Response",
        "Incident Reporting Policy",
    ]


def test_chat_chemical_spill_returns_emergency_guidance_and_sources():
    response = client.post(
        "/api/chat",
        json={"question": "A chemical spill happened by the solvent transfer pump.", "role": "Employee"},
    )
    body = response.json()
    source_titles = [source["title"] for source in body["sources"]]

    assert response.status_code == 200
    assert "Stop work, isolate the area" in body["answer"]
    assert "avoid contact with the material" in body["answer"]
    assert "Use a spill kit only if you are trained" in body["answer"]
    assert "report any exposure" in body["answer"]
    assert "chemical SDS" in body["answer"]
    assert source_titles == [
        "Chemical Spill Response Procedure",
        "PPE Selection Matrix",
        "Incident Response Playbook",
    ]


def test_chat_lockout_tagout_returns_loto_source_without_ppe_source():
    response = client.post(
        "/api/chat",
        json={"question": "What are the lockout tagout steps before maintenance?", "role": "Employee"},
    )
    body = response.json()
    source_titles = [source["title"] for source in body["sources"]]

    assert response.status_code == 200
    assert "shut down the equipment" in body["answer"]
    assert "isolate all energy sources" in body["answer"]
    assert "apply authorized locks and tags" in body["answer"]
    assert "verify zero energy" in body["answer"]
    assert source_titles == ["Lockout Tagout Checklist"]
    assert "PPE Selection Matrix" not in source_titles


def test_notifications_endpoint():
    response = client.get("/api/notifications")
    notifications = response.json()

    assert response.status_code == 200
    assert isinstance(notifications, list)
    assert len(notifications) >= 1
    assert {"id", "title", "message", "severity", "read"}.issubset(notifications[0])


def test_mark_notification_as_read_endpoint():
    notifications = client.get("/api/notifications").json()
    unread = next((item for item in notifications if not item["read"]), notifications[0])

    response = client.patch(f"/api/notifications/{unread['id']}/read")
    body = response.json()

    assert response.status_code == 200
    assert body["id"] == unread["id"]
    assert body["read"] is True
