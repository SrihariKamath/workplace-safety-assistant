# Genie Space Setup

This guide describes how to create a Databricks Genie Space for incident analytics in Workplace Safety Assistant.

The Genie Space is the production analytics layer for safety managers and operations leaders. It should sit on top of:

- `${catalog}.${schema}.incident_reports`
- `${catalog}.${schema}.notifications`
- `${catalog}.${schema}.safety_documents`

## Setup Steps

1. Create and seed the Unity Catalog tables.
2. In Databricks, create a Genie Space for the safety operations domain.
3. Add `incident_reports`, `notifications`, and `safety_documents` as trusted datasets.
4. Add table and column descriptions using the recommendations below.
5. Add sample questions and verified answers for common safety analytics workflows.
6. Grant access to safety managers, operations leaders, and authorized EHS analysts.

## Sample Business Questions

- How many open incidents are critical or high severity?
- Which locations have the most incidents this month?
- What incident types are increasing over time?
- Which equipment appears most often in near misses or high-severity incidents?
- Which critical notifications are still unread?
- What documents are approved for emergency response topics?
- Show chemical exposure incidents and their immediate actions.
- Summarize forklift-related incidents by location and severity.

## Recommended Table Descriptions

`incident_reports`: Operational safety incident reports submitted by employees and safety managers. Use this table to analyze incident counts, severity, location, equipment, response actions, status, and reporting trends.

`notifications`: Safety alerts generated from incidents or follow-up workflows. Use this table to identify unread, high-severity, and incident-linked notifications.

`safety_documents`: Governed metadata for safety policies, procedures, manuals, and checklists used by the knowledge base and assistant.

## Recommended Column Descriptions

`incident_reports.incident_id`: Unique incident identifier.

`incident_reports.location`: Site, plant, area, warehouse, or construction zone where the event occurred.

`incident_reports.incident_type`: Business category of the incident, such as Chemical Exposure, Forklift Accident, Near Miss, Equipment, Injury, Fire, or Gas Leak.

`incident_reports.severity`: Risk severity. Expected values are Low, Medium, High, and Critical.

`incident_reports.status`: Workflow status. Expected values include Open, Investigating, and Closed.

`incident_reports.equipment_involved`: Equipment, vehicle, tool, or process involved in the incident.

`incident_reports.immediate_action`: Initial safety response or control applied after the incident.

`incident_reports.reported_at`: Timestamp used for trend and period analysis.

`notifications.severity`: Notification urgency and risk level.

`notifications.read`: Whether the notification has been marked as read.

`notifications.related_incident_id`: Incident linked to the notification, when applicable.

`safety_documents.category`: Document category such as PPE, Emergency, Equipment, Compliance, or Incident Response.

`safety_documents.approval_status`: Review status indicating whether the document is approved for operational use.

## Example Questions and Expected Insights

Question: "Which locations have the most high-severity incidents?"

Expected insight: A grouped ranking of locations filtered to High and Critical severity, useful for prioritizing safety audits.

Question: "Show all open critical incidents and unread notifications."

Expected insight: A combined operational follow-up view showing urgent unresolved work.

Question: "What are the most common equipment types in incidents?"

Expected insight: Equipment mentioned most often in incident reports, highlighting candidates for inspection, training, or engineering controls.

Question: "Which safety documents support emergency response?"

Expected insight: Approved emergency-category documents such as evacuation, chemical spill, hazardous atmosphere, and incident reporting procedures.

Question: "Trend chemical exposure incidents by month."

Expected insight: Monthly counts for chemical exposure events, supporting prevention planning and training review.
