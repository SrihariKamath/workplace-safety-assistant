# Databricks Architecture Notes

This folder describes how the local MVP can move from in-memory mock data to Databricks-backed operational data, RAG, analytics, and deployment.

## Files

- `table_schemas.sql`: Delta Table schemas for incidents, documents, notifications, chat history, document chunks, and safety records.
- `sample_data.sql`: Seed data aligned to the local demo.
- `implementation_notes.md`: Practical integration plan and backend service replacement map.

## Architecture Summary

React calls the FastAPI backend through stable `/api/*` endpoints. FastAPI currently reads mock data from `backend/app/data.py`. In production, the FastAPI service layer would call Databricks SQL, Delta Tables, Vector Search, Knowledge Assistant or model serving, and Genie Spaces.

## Data Layer

Databricks Tables / Delta Tables store durable safety operations records:

- Incident reports and status changes.
- Safety document metadata.
- Notifications and read state.
- Chat history for auditability and product improvement.
- Document chunks for retrieval.

## AI and Analytics Layer

Vector Search retrieves relevant safety document chunks. Knowledge Assistant or model serving generates grounded answers with source citations. Genie Spaces supports natural-language analytics over incident and safety records for safety managers.

## Deployment Layer

Databricks Apps can host the demo once the backend is configured with environment variables for table names, SQL warehouse, Vector Search endpoint, and model endpoint. The frontend can remain a Vite-built React app served alongside FastAPI.

For implementation details, use `implementation_notes.md`.
