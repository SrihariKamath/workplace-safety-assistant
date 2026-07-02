# Workplace Safety Assistant Demo Script

## 1. Project Overview

Workplace Safety Assistant is a full-stack proof of concept for industrial safety teams. It combines a React dashboard, incident reporting, a safety knowledge base, notifications, and an AI-style chat assistant that helps employees and safety managers find relevant procedures faster. The local demo uses mock responses and mock analytics, but the interface is designed to connect to Databricks Agent Bricks Knowledge Assistant and Genie Space in production.

## 2. Business Problem

Workplace safety information is often spread across PDFs, checklists, incident logs, and supervisor knowledge. In a time-sensitive situation, employees need quick, procedure-aligned guidance, while safety managers need visibility into incidents, trends, and follow-up actions.

This project demonstrates how a single application can centralize safety workflows and prepare the foundation for governed AI over operational safety data.

## 3. Target Users

- Employees who need fast guidance on PPE, emergency response, lockout/tagout, evacuation, and incident reporting.
- Safety managers who monitor incidents, review high-severity events, and maintain safety procedures.
- Operations leaders who need safety trends and risk visibility across locations.

## 4. Tech Stack

- Frontend: React, TypeScript, Vite, Tailwind CSS, lucide-react, Recharts.
- Backend: Python, FastAPI, Pydantic, in-memory mock services.
- Production data and AI platform: Databricks Tables / Delta Tables, Vector Search, Knowledge Assistant, Genie Spaces, and Databricks Apps.

## 5. App Modules

- Dashboard: Shows incident KPIs, severity breakdowns, location trends, monthly activity, and sample Genie Space analytics prompts.
- AI Safety Assistant: Accepts safety questions and returns mock grounded guidance with Knowledge Source cards designed for Databricks Knowledge Assistant citations.
- Incident Reporting: Lets users submit incidents and creates notifications for high-severity cases.
- Knowledge Base: Displays safety document metadata and approved procedures.
- Notifications: Tracks safety alerts and supports mark-as-read behavior.
- Role Selector: Switches between Employee and Safety Manager demo context.

## 6. Frontend and Backend Flow

The React frontend calls stable FastAPI endpoints under `/api/*`. Shared TypeScript types in the frontend mirror the Pydantic models in the backend.

FastAPI routers handle requests for health, dashboard metrics, incidents, documents, chat, and notifications. Each router delegates to a service module, which currently reads from in-memory data in `backend/app/data.py`. This keeps the API contract stable while making the mock services easy to replace with Databricks-backed implementations later.

## 7. Production Databricks Architecture

- Databricks Tables / Delta Tables: Store incidents, document metadata, notifications, chat history, safety records, and document chunks with durable, auditable history.
- Agent Bricks Knowledge Assistant / Vector Search: Retrieve relevant document chunks and generate grounded safety answers with source citations for the chat assistant.
- Genie Spaces: Enable safety managers to ask natural-language analytics questions over incident and safety tables, such as trends by location, severity, equipment, or time period.
- Databricks Apps: Host the production application with configured access to SQL warehouses, tables, Vector Search endpoints, and model or Knowledge Assistant endpoints.

In production, the React UI and FastAPI API shape can stay mostly unchanged while service-layer functions are replaced with Databricks SQL, Vector Search, Knowledge Assistant, and Genie integrations.

## 8. What Is Mocked in This Proof of Concept

- Incident, document, notification, and dashboard data are stored in Python lists.
- Chat answers use deterministic keyword logic instead of live Databricks Knowledge Assistant responses.
- Dashboard natural-language analytics prompts are static examples instead of live Genie Space calls.
- Source documents are selected from mock metadata instead of a Vector Search index.
- Authentication, authorization, file upload processing, audit logging, and persistent storage are intentionally deferred.
- Databricks integration files provide schemas, seed data, and implementation notes but are not connected to a live workspace.

## 9. Two-Minute Recruiter Demo Script

"This is Workplace Safety Assistant, a full-stack safety operations proof of concept built with React, TypeScript, FastAPI, and a planned Databricks production architecture.

The business problem is that safety information is usually fragmented across documents, incident logs, and team knowledge. In the application, employees can ask safety questions, review relevant procedure sources, report incidents, and see important notifications. Safety managers can use the dashboard to monitor incident volume, severity, locations, and trends.

I will start with the dashboard. It gives a quick operational view of open incidents, severity, near misses, and recent trends. Next, the incident form demonstrates a real workflow: when a high-severity incident is submitted, the backend creates a notification so safety managers can follow up.

The AI Safety Assistant is mocked for the proof of concept, but it shows the intended Databricks Knowledge Assistant experience. For example, if a user asks about a gas leak or chemical spill, the assistant gives emergency-oriented guidance, labels the cited cards as Knowledge Sources, and includes a clear disclaimer that official emergency procedures and emergency services take priority.

Architecturally, the React frontend calls FastAPI endpoints, and the backend service layer currently uses in-memory data. That service boundary is deliberate. In production, Databricks Tables would store incidents, documents, notifications, and chat history. Agent Bricks Knowledge Assistant would power grounded document Q&A. Genie Space would answer dashboard analytics prompts like high-severity incidents by location or recurring hazards, and Databricks Apps could host the deployed application.

The goal of this project is to show both product thinking and implementation discipline: prove the workflow locally, preserve clean API contracts, and design the backend so mocked services can evolve into governed Databricks-backed services."

## 10. Future Improvements

- Connect backend services to Databricks Tables / Delta Tables.
- Replace mock chat logic with Databricks Agent Bricks Knowledge Assistant.
- Connect dashboard analytics prompts to a Databricks Genie Space.
- Add document ingestion, chunking, embeddings, and citation-quality source tracking.
- Add authentication, role-based permissions, and audit logging.
- Persist chat history and incident status changes.
- Add Genie-powered analytics for safety managers.
- Improve incident workflow with assignments, due dates, corrective actions, and closure evidence.
- Deploy through Databricks Apps or another managed application environment.
