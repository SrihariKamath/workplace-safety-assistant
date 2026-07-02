# Databricks Implementation Notes

## Purpose

This proof-of-concept uses in-memory FastAPI data today. In a production version, Databricks would become the operational data, analytics, and retrieval platform while the React UI and API contracts stay mostly unchanged.

## Operational Data in Delta Tables

Databricks Tables / Delta Tables should store safety operations data with audit-friendly history and reliable SQL access.

- `incident_reports`: submitted incidents, status, severity, location, equipment, immediate action, and reporting timestamp.
- `document_metadata`: document inventory, category, approval status, upload date, source URI, and summary.
- `notifications`: generated alerts, read state, severity, and optional incident linkage.
- `chat_history`: assistant questions, answers, user role, source document IDs, and session IDs.
- `document_chunks`: chunked safety document text and metadata used by Vector Search.

The initial DDL is in `databricks/table_schemas.sql`. Seed data for demos is in `databricks/sample_data.sql`.

## RAG With Vector Search and Knowledge Assistant

Safety documents would be uploaded to cloud storage or DBFS, registered in `document_metadata`, parsed into chunks, and written to `document_chunks`. A Databricks Vector Search index would be built over the chunk text embeddings.

At chat time:

1. FastAPI receives `POST /api/chat`.
2. The backend embeds or forwards the user question.
3. Vector Search retrieves the most relevant `document_chunks`.
4. Knowledge Assistant or a model-serving endpoint generates an answer grounded in those chunks.
5. FastAPI returns the answer and source document cards to the React chat UI.
6. The interaction is written to `chat_history`.

This replaces the current mock keyword retrieval in `backend/app/services/document_service.py` and mock response in `backend/app/services/chat_service.py`.

## Genie Spaces for Incident Analytics

Genie Spaces can sit on top of `incident_reports`, `notifications`, and `safety_records` to let safety managers ask natural-language questions such as:

- "Show high severity incidents by location this quarter."
- "Which equipment appears most often in near misses?"
- "Trend open incidents by month and severity."

The dashboard can continue using structured API metrics, while Genie supports ad hoc executive and manager analysis during demos.

## Databricks Apps Deployment

Databricks Apps can host the web application once the backend uses Databricks-backed services. A practical deployment path is:

1. Build the React app with `npm run build`.
2. Serve the built frontend with the FastAPI app or a lightweight static server.
3. Configure environment variables for Databricks workspace host, SQL warehouse, table names, Vector Search endpoint, and serving endpoint.
4. Deploy the app to Databricks Apps with least-privilege access to required tables and endpoints.

## Backend Functions to Replace Later

Current mock service functions are intentionally isolated:

- `backend/app/services/incident_service.py`
  - Replace `list_incidents()` with a Delta Table query.
  - Replace `create_incident()` with an insert into `incident_reports`.
  - Keep notification creation logic, but persist to `notifications`.

- `backend/app/services/dashboard_service.py`
  - Replace `get_metrics()` with SQL aggregations over `incident_reports`.
  - Optionally add a Genie-powered endpoint for natural-language analytics.

- `backend/app/services/document_service.py`
  - Replace `list_documents()` with a query against `document_metadata`.
  - Replace `search_relevant_documents()` with Vector Search retrieval over `document_chunks`.

- `backend/app/services/chat_service.py`
  - Replace `answer_question()` with Knowledge Assistant or model-serving RAG.
  - Write each request and response to `chat_history`.

- `backend/app/services/notification_service.py`
  - Replace `list_notifications()` and `mark_read()` with Delta Table reads and updates.

## Interview Demo Talking Points

- The MVP proves the workflow before committing to platform integrations.
- The service layer keeps Databricks work isolated and easy to add.
- Delta Tables handle durable operational records.
- Vector Search and Knowledge Assistant power grounded safety Q&A.
- Genie Spaces adds natural-language analytics for safety managers.
- Databricks Apps provides a clean deployment target for the full stack.
