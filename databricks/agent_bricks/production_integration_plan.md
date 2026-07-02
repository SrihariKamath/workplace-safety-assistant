# Production Integration Plan

This plan describes how the local Workplace Safety Assistant proof of concept evolves into a Databricks-backed production application.

## What Is Mocked Today

- `backend/app/data.py` stores incidents, documents, notifications, and mock metadata in memory.
- `backend/app/services/chat_service.py` uses deterministic keyword logic instead of live Knowledge Assistant calls.
- `backend/app/services/document_service.py` searches local mock document summaries instead of governed documents or retrieval indexes.
- Dashboard metrics are calculated from local Python lists.
- Notifications are stored in memory and reset when the backend restarts.
- No authentication, authorization, audit log persistence, document ingestion, or production secrets are configured.

The React frontend and FastAPI API contracts should remain unchanged during the production migration.

## Backend Methods to Replace

Replace these service-layer functions with Databricks SDK, SQL Warehouse, or REST API calls.

`backend/app/services/document_service.py`

- Replace `list_documents()` with a query against `${catalog}.${schema}.safety_documents`.
- Replace `search_relevant_documents()` with Knowledge Assistant citations or retrieval from `${catalog}.${schema}.document_chunks`.

`backend/app/services/chat_service.py`

- Replace `answer_question()` internals with a call to the Agent Bricks Knowledge Assistant endpoint.
- Map the Knowledge Assistant response and citations back to the existing `ChatResponse` model.
- Insert each interaction into `${catalog}.${schema}.chat_history`.

`backend/app/services/incident_service.py`

- Replace `list_incidents()` with a SQL query against `${catalog}.${schema}.incident_reports`.
- Replace `create_incident()` with an insert into `${catalog}.${schema}.incident_reports`.
- Keep the high-severity notification rule, but persist generated notifications to `${catalog}.${schema}.notifications`.

`backend/app/services/notification_service.py`

- Replace `list_notifications()` with a query against `${catalog}.${schema}.notifications`.
- Replace `mark_read()` with an update or merge that sets `read = true`.

`backend/app/services/dashboard_service.py`

- Replace local aggregation with SQL queries over `${catalog}.${schema}.incident_reports`.
- Optionally add links from dashboard views to Genie Space questions for ad hoc analytics.

## Databricks Apps Deployment

A production deployment can use Databricks Apps as the hosting target:

1. Build the React frontend with `npm run build`.
2. Serve the built frontend alongside FastAPI or through the Databricks App web process.
3. Configure app environment variables for catalog, schema, SQL warehouse, Knowledge Assistant endpoint, and workspace host.
4. Add Unity Catalog table resources for operational tables.
5. Grant the app identity only the table and endpoint privileges it needs.
6. Deploy the app so users access one governed application experience.

The local development app remains unchanged: React still calls FastAPI under `/api/*`.

## Production Security Considerations

Use Unity Catalog as the control plane for production safety data.

- Grant the app service principal `USE CATALOG` on the target catalog and `USE SCHEMA` on the target schema.
- Grant `SELECT` on `safety_documents`, `document_chunks`, and analytics tables needed for read paths.
- Grant `MODIFY` only where writes are required, such as `incident_reports`, `notifications`, and `chat_history`.
- Separate employee and safety-manager permissions where production workflows expose different data.
- Avoid broad grants to all users; prefer groups such as `ehs_readers`, `ehs_managers`, and `safety_app_service_principal`.
- Store secrets in Databricks-backed secret management or environment variables, not in source code.
- Use table comments, column comments, tags, and ownership metadata to improve discoverability and governance.
- Preserve chat and incident audit trails for compliance review.
- Review Knowledge Assistant answers and citations with safety subject matter experts before production release.

## Migration Sequence

1. Create Unity Catalog tables with `setup_tables.sql`.
2. Load seed data with `seed_safety_data.sql`.
3. Upload and register safety documents.
4. Configure Knowledge Assistant and validate emergency-response answers.
5. Configure Genie Space and validate safety-manager analytics questions.
6. Replace backend service methods one module at a time.
7. Deploy with Databricks Apps and least-privilege Unity Catalog access.
