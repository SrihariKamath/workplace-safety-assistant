-- Unity Catalog table setup for the Workplace Safety Assistant production architecture.
-- Replace ${catalog} and ${schema} with the target Unity Catalog catalog and schema.

-- Stores approved safety document metadata. The document body can live in cloud storage,
-- a Unity Catalog volume, or another governed source, while this table tracks searchable metadata.
CREATE TABLE IF NOT EXISTS ${catalog}.${schema}.safety_documents (
  document_id STRING COMMENT 'Stable document identifier used by the app and assistant.',
  title STRING COMMENT 'Human-readable document title.',
  category STRING COMMENT 'Safety category such as PPE, Emergency, Equipment, or Compliance.',
  source_uri STRING COMMENT 'Governed URI for the original document, such as a UC volume path.',
  approval_status STRING COMMENT 'Document lifecycle status, for example Approved or Under Review.',
  owner_team STRING COMMENT 'Team responsible for document accuracy and review.',
  uploaded_at TIMESTAMP COMMENT 'Timestamp when the document was registered.',
  last_reviewed_at TIMESTAMP COMMENT 'Timestamp of the most recent document review.',
  summary STRING COMMENT 'Short summary displayed in the knowledge base and source cards.'
)
USING DELTA
COMMENT 'Metadata for workplace safety documents used by the frontend knowledge base and Knowledge Assistant.';

-- Stores parsed document chunks for retrieval, citations, and assistant grounding.
-- A production pipeline can populate this table before creating a Vector Search index or Knowledge Assistant source.
CREATE TABLE IF NOT EXISTS ${catalog}.${schema}.document_chunks (
  chunk_id STRING COMMENT 'Stable chunk identifier.',
  document_id STRING COMMENT 'Parent safety document identifier.',
  chunk_index INT COMMENT 'Chunk order within the source document.',
  section_title STRING COMMENT 'Source section heading, if available.',
  chunk_text STRING COMMENT 'Plain text chunk used for retrieval and grounded answers.',
  source_page INT COMMENT 'Source page number when available.',
  created_at TIMESTAMP COMMENT 'Timestamp when the chunk was created.'
)
USING DELTA
COMMENT 'Chunked safety document text prepared for retrieval, citations, and Knowledge Assistant ingestion.';

-- Stores operational incident reports submitted from the app.
CREATE TABLE IF NOT EXISTS ${catalog}.${schema}.incident_reports (
  incident_id STRING COMMENT 'Stable incident identifier.',
  location STRING COMMENT 'Site, plant, area, or project location.',
  incident_type STRING COMMENT 'Incident type such as Near Miss, Equipment, Chemical Exposure, or Injury.',
  severity STRING COMMENT 'Severity value such as Low, Medium, High, or Critical.',
  status STRING COMMENT 'Workflow status such as Open, Investigating, or Closed.',
  description STRING COMMENT 'Reported incident description.',
  equipment_involved STRING COMMENT 'Equipment, vehicle, tool, or process involved.',
  immediate_action STRING COMMENT 'Initial controls or response actions taken.',
  reported_by_role STRING COMMENT 'Reporter role such as Employee or Safety Manager.',
  reported_at TIMESTAMP COMMENT 'Timestamp when the incident was reported.',
  updated_at TIMESTAMP COMMENT 'Timestamp when the record was last updated.'
)
USING DELTA
COMMENT 'Operational incident reports used by the dashboard, Genie Space analytics, and notification workflow.';

-- Stores generated safety notifications and read state.
CREATE TABLE IF NOT EXISTS ${catalog}.${schema}.notifications (
  notification_id STRING COMMENT 'Stable notification identifier.',
  title STRING COMMENT 'Short notification title.',
  message STRING COMMENT 'Notification message displayed in the app.',
  severity STRING COMMENT 'Notification severity such as Medium, High, or Critical.',
  related_incident_id STRING COMMENT 'Optional incident identifier linked to the notification.',
  created_at TIMESTAMP COMMENT 'Timestamp when the notification was created.',
  read BOOLEAN COMMENT 'Whether the current recipient has marked the notification as read.'
)
USING DELTA
COMMENT 'Safety notifications generated from incident and workflow events.';

-- Stores chat interactions for auditability, quality review, and future assistant improvement.
CREATE TABLE IF NOT EXISTS ${catalog}.${schema}.chat_history (
  chat_id STRING COMMENT 'Stable chat interaction identifier.',
  session_id STRING COMMENT 'Frontend or user session identifier.',
  user_role STRING COMMENT 'Role selected in the app, such as Employee or Safety Manager.',
  question STRING COMMENT 'User question sent to the safety assistant.',
  answer STRING COMMENT 'Assistant answer returned to the user.',
  source_document_ids ARRAY<STRING> COMMENT 'Document identifiers cited or shown in the response.',
  assistant_endpoint STRING COMMENT 'Knowledge Assistant or serving endpoint used for the answer.',
  created_at TIMESTAMP COMMENT 'Timestamp when the interaction occurred.'
)
USING DELTA
COMMENT 'Audit trail of safety assistant conversations and source document references.';
