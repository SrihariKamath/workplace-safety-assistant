# Workplace Safety Assistant

Full-stack proof-of-concept for an AI-powered workplace safety assistant for manufacturing, construction, and industrial teams.

The current local version uses mock data, mock assistant responses, and in-memory FastAPI services so the product workflow can run without external infrastructure. The UI makes the intended Databricks architecture visible: in production, Databricks Tables / Delta Tables store operational safety data, Databricks Agent Bricks Knowledge Assistant powers document Q&A, and a Databricks Genie Space supports natural-language incident analytics.

## Features

- Dashboard with incident KPIs, charts, and a Genie Space analytics prompt area
- AI Safety Assistant with mock RAG answers and Knowledge Source cards
- Incident reporting form with high-severity notification creation
- Searchable safety knowledge base with mock upload control
- Notification center with mark-as-read behavior
- Simple Employee / Safety Manager role selector

## Tech Stack

- Frontend: React, TypeScript, Vite, Tailwind CSS, lucide-react, Recharts
- Backend: Python, FastAPI, Pydantic, in-memory mock data
- Future data/AI platform: Databricks Tables, Delta Tables, Agent Bricks Knowledge Assistant, Vector Search, Genie Spaces, Databricks Apps

## Project Structure

```text
workplace-safety-assistant/
  frontend/
    src/
      App.tsx      Application shell and required pages
      api.ts       API client and shared TypeScript types
      components/  Local UI primitives
  backend/
    app/
      routers/     API route modules
      services/    Mock business logic and Databricks integration placeholders
      data.py      In-memory incidents, documents, and notifications
      models.py    Pydantic request/response models
      main.py      FastAPI application
  databricks/
    table_schemas.sql      Delta Table schema placeholders
    sample_data.sql        Seed data matching the local mock dataset
    architecture_notes.md  Databricks integration plan
    agent_bricks/          Agent Bricks Knowledge Assistant, Genie Space, and production integration package
  README.md
```

Backend detail:

```text
backend/
  app/
    routers/       API route modules
    services/      Mock business logic and Databricks integration placeholders
    data.py        In-memory incidents, documents, and notifications
    models.py      Pydantic request/response models
    main.py        FastAPI application
```

## Run Locally

Start the backend:

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Start the frontend in a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. In Vite development, `/api` requests proxy to `http://127.0.0.1:8000`. Override with `VITE_API_BASE_URL` if needed.

## Run as Single App

Build the Vite frontend, then run FastAPI as the single app process:

```bash
cd frontend
npm run build
cd ../backend
uvicorn app.main:app --host 127.0.0.1 --port 8080
```

Open `http://127.0.0.1:8080` to view the React app served by FastAPI. API routes remain under `/api/...`, and API docs remain available at `http://127.0.0.1:8080/docs`.

FastAPI serves the built frontend directly from `frontend/dist`, so this flow expects `npm run build` to be run before starting the backend. The frontend uses same-origin API calls by default for Databricks Apps deployment; set `VITE_API_BASE_URL` only when intentionally pointing the UI at a different API host.

## Databricks Apps Deployment

The repository includes `app.yaml` for Databricks Apps. It starts the single FastAPI process with:

```bash
uvicorn backend.app.main:app --host 0.0.0.0 --port 8000
```

Root-level `requirements.txt` contains only backend runtime dependencies needed by Databricks Apps. Frontend dependencies remain in `frontend/package.json` and should not be deployed as `node_modules`.

The React app is served from `frontend/dist`, but `frontend/dist` is ignored by git because it is a generated build artifact. Before deploying, run `cd frontend && npm run build` and make sure your Databricks Apps deployment source includes the generated `frontend/dist` files. Commit `frontend/dist` only if your chosen Databricks deployment flow cannot run or package the frontend build step before upload.

Configure these Databricks environment variables in `app.yaml` or override them per environment: `DATABRICKS_CATALOG`, `DATABRICKS_SCHEMA`, `DATABRICKS_WAREHOUSE_ID`, `DATABRICKS_KNOWLEDGE_ASSISTANT_ID`, `DATABRICKS_GENIE_SPACE_ID`, and `APP_MODE`. The default `APP_MODE` is `poc`.

## Useful Commands

```bash
cd frontend && npm run build
cd frontend && npm test
cd backend && uvicorn app.main:app --reload
cd backend && python -m pytest
```

## API Endpoints

- `GET /api/health`
- `GET /api/dashboard/metrics`
- `GET /api/incidents`
- `POST /api/incidents`
- `GET /api/documents`
- `POST /api/chat`
- `GET /api/notifications`
- `PATCH /api/notifications/{notification_id}/read`

## Notes

This is a proof-of-concept. Authentication, persistent storage, real document ingestion, and production Databricks integrations are intentionally deferred.

In production:

- Databricks Tables / Delta Tables store operational safety data such as incident reports, notifications, safety documents, document chunks, and chat history.
- Databricks Agent Bricks Knowledge Assistant replaces the local mock chat responses with governed document Q&A and citations.
- Databricks Genie Space replaces local sample analytics prompts with natural-language incident analytics for safety managers and operations leaders.
- Databricks Apps can host the web app with Unity Catalog-governed access to tables and AI endpoints.

See `databricks/architecture_notes.md` for the Databricks integration path, `databricks/table_schemas.sql` for proposed Delta Table schemas, and `databricks/agent_bricks/` for the Agent Bricks integration package.
