# Knowledge Assistant Setup

This guide describes how Databricks Agent Bricks Knowledge Assistant fits into the production version of Workplace Safety Assistant.

Knowledge Assistant is the production replacement for the local mock chat logic in `backend/app/services/chat_service.py`. The local app currently uses deterministic keyword matching and in-memory source documents. In production, the FastAPI `/api/chat` endpoint should call a Knowledge Assistant endpoint that answers from governed safety documents and returns citations.

## Required Knowledge Sources

Create or register knowledge sources for these document sets:

- OSHA-style general workplace safety documents.
- PPE policy and PPE selection matrix.
- Chemical spill response procedure.
- Lockout/tagout procedure.
- Emergency evacuation procedure.
- Hazardous atmosphere and gas leak response procedure.
- Forklift operation safety manual.
- Incident reporting policy.

Recommended source storage:

- Store original files in a Unity Catalog volume or governed cloud storage location.
- Register metadata in `${catalog}.${schema}.safety_documents`.
- Store parsed text in `${catalog}.${schema}.document_chunks` if you want a reusable retrieval table.

## Setup Steps

1. Create the Unity Catalog tables from `setup_tables.sql`.
2. Upload approved safety documents to a governed location.
3. Register document metadata in `${catalog}.${schema}.safety_documents`.
4. Configure a Knowledge Assistant with the safety documents as knowledge sources.
5. Grant query access to the backend service principal or Databricks App identity.
6. Test questions for PPE, chemical spills, gas leaks, lockout/tagout, evacuation, confined space, forklift accidents, fire, electric shock, and injuries.
7. Review citations with safety subject matter experts before production use.

## Recommended Instructions

Use assistant instructions similar to:

```text
You are a workplace safety assistant for industrial employees and safety managers.
Answer only from the provided safety documents.
For emergencies such as gas leaks, fire, explosion, serious injury, or chemical spill, tell the user to stop work immediately, evacuate or isolate the area if safe, notify the supervisor or emergency response team, and follow the site-specific emergency procedure.
For gas leak or fire, warn against ignition sources, switches, and open flames.
Always include a disclaimer that the assistant does not replace emergency services or official site procedures.
Return concise answers with citations.
```

## Frontend Chat Mapping

The React chat UI should keep calling the existing FastAPI contract:

```http
POST /api/chat
```

Current response shape:

```json
{
  "answer": "string",
  "sources": [
    {
      "title": "string",
      "category": "string",
      "excerpt": "string"
    }
  ],
  "disclaimer": "string"
}
```

Production backend mapping:

- `question` and `role` from the frontend become the Knowledge Assistant user message and context.
- Knowledge Assistant answer becomes `answer`.
- Knowledge Assistant citations become `sources`.
- The backend preserves the existing disclaimer field.
- The backend writes the interaction to `${catalog}.${schema}.chat_history`.

This preserves the frontend and backend API contract while replacing the mock response implementation.
