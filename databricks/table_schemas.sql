-- Databricks Delta Table schemas for the Workplace Safety Assistant MVP.
-- These are deployment placeholders; the local FastAPI app currently uses in-memory mock data.

CREATE TABLE IF NOT EXISTS incident_reports (
  incident_id STRING NOT NULL,
  location STRING NOT NULL,
  incident_type STRING NOT NULL,
  severity STRING NOT NULL,
  description STRING NOT NULL,
  equipment_involved STRING,
  immediate_action STRING NOT NULL,
  reported_by_role STRING NOT NULL,
  status STRING NOT NULL,
  reported_at TIMESTAMP NOT NULL
)
USING DELTA;

CREATE TABLE IF NOT EXISTS document_metadata (
  document_id STRING NOT NULL,
  title STRING NOT NULL,
  category STRING NOT NULL,
  uploaded_date DATE NOT NULL,
  status STRING NOT NULL,
  storage_uri STRING,
  source_system STRING,
  summary STRING,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)
USING DELTA;

CREATE TABLE IF NOT EXISTS notifications (
  notification_id STRING NOT NULL,
  title STRING NOT NULL,
  message STRING NOT NULL,
  severity STRING NOT NULL,
  created_at TIMESTAMP NOT NULL,
  is_read BOOLEAN NOT NULL,
  related_incident_id STRING
)
USING DELTA;

CREATE TABLE IF NOT EXISTS chat_history (
  chat_id STRING NOT NULL,
  session_id STRING NOT NULL,
  user_role STRING NOT NULL,
  question STRING NOT NULL,
  answer STRING NOT NULL,
  source_document_ids ARRAY<STRING>,
  created_at TIMESTAMP NOT NULL
)
USING DELTA;

CREATE TABLE IF NOT EXISTS document_chunks (
  chunk_id STRING NOT NULL,
  document_id STRING NOT NULL,
  chunk_index INT NOT NULL,
  chunk_text STRING NOT NULL,
  category STRING,
  title STRING,
  source_uri STRING,
  embedding_model STRING,
  created_at TIMESTAMP NOT NULL
)
USING DELTA;

CREATE TABLE IF NOT EXISTS safety_records (
  record_id STRING NOT NULL,
  record_type STRING NOT NULL,
  location STRING NOT NULL,
  owner_role STRING NOT NULL,
  status STRING NOT NULL,
  due_date DATE,
  completed_at TIMESTAMP,
  notes STRING
)
USING DELTA;
