-- Sample seed data matching the local FastAPI mock dataset.

INSERT INTO incident_reports VALUES
  (
    'INC-1001',
    'Plant A - Assembly',
    'Near Miss',
    'Medium',
    'Forklift passed within restricted pedestrian zone during shift change.',
    'Forklift FL-22',
    'Supervisor paused traffic and reinforced pedestrian walkway controls.',
    'Safety Manager',
    'Open',
    TIMESTAMP '2026-05-22 09:30:00'
  ),
  (
    'INC-1002',
    'Construction Site 3',
    'Slip / Trip',
    'High',
    'Worker slipped near temporary stair access after rainfall.',
    'Temporary stairs',
    'Area barricaded and anti-slip mats installed.',
    'Employee',
    'Investigating',
    TIMESTAMP '2026-05-14 14:20:00'
  ),
  (
    'INC-1003',
    'Warehouse B',
    'Equipment',
    'Low',
    'Damaged machine guard identified during pre-use inspection.',
    'Conveyor CV-8',
    'Equipment locked out pending maintenance review.',
    'Employee',
    'Closed',
    TIMESTAMP '2026-04-29 11:10:00'
  ),
  (
    'INC-1004',
    'Plant A - Packaging',
    'Chemical Exposure',
    'Critical',
    'Small chemical splash occurred while transferring cleaning solvent.',
    'Solvent transfer pump',
    'Eyewash used, medical evaluation started, spill kit deployed.',
    'Safety Manager',
    'Open',
    TIMESTAMP '2026-04-21 08:05:00'
  );

INSERT INTO notifications VALUES
  (
    'NOT-1',
    'Critical incident requires review',
    'Chemical exposure at Plant A - Packaging is open.',
    'Critical',
    TIMESTAMP '2026-04-21 08:08:00',
    false,
    'INC-1004'
  ),
  (
    'NOT-2',
    'Inspection follow-up due',
    'Warehouse B conveyor guard repair requires closure evidence.',
    'Medium',
    TIMESTAMP '2026-05-24 10:00:00',
    false,
    NULL
  );

INSERT INTO document_metadata VALUES
  ('DOC-1', 'PPE Selection Matrix', 'PPE', DATE '2026-01-15', 'Approved', 'dbfs:/safety/docs/ppe-selection-matrix.pdf', 'SharePoint', 'Required eye, hand, hearing, and respiratory protection by work activity.', TIMESTAMP '2026-01-15 09:00:00', TIMESTAMP '2026-01-15 09:00:00'),
  ('DOC-2', 'Emergency Evacuation Procedure', 'Emergency', DATE '2026-02-03', 'Approved', 'dbfs:/safety/docs/emergency-evacuation.pdf', 'SharePoint', 'Alarm response, muster points, accountability, and emergency contacts.', TIMESTAMP '2026-02-03 09:00:00', TIMESTAMP '2026-02-03 09:00:00'),
  ('DOC-3', 'Lockout Tagout Checklist', 'Equipment', DATE '2026-02-26', 'Under Review', 'dbfs:/safety/docs/loto-checklist.pdf', 'Manual Upload', 'Energy isolation verification steps for maintenance activities.', TIMESTAMP '2026-02-26 09:00:00', TIMESTAMP '2026-02-26 09:00:00'),
  ('DOC-4', 'OSHA Recordkeeping Guide', 'Compliance', DATE '2026-03-09', 'Approved', 'dbfs:/safety/docs/osha-recordkeeping.pdf', 'Regulatory Library', 'Recordable incident definitions and reporting timelines.', TIMESTAMP '2026-03-09 09:00:00', TIMESTAMP '2026-03-09 09:00:00'),
  ('DOC-5', 'Incident Response Playbook', 'Incident Response', DATE '2026-04-01', 'Approved', 'dbfs:/safety/docs/incident-response-playbook.pdf', 'SharePoint', 'Initial response, escalation, investigation, and corrective action workflow.', TIMESTAMP '2026-04-01 09:00:00', TIMESTAMP '2026-04-01 09:00:00');

INSERT INTO document_chunks VALUES
  ('CHUNK-1', 'DOC-1', 1, 'Select PPE based on task hazard, chemical exposure, impact risk, and required respiratory protection.', 'PPE', 'PPE Selection Matrix', 'dbfs:/safety/docs/ppe-selection-matrix.pdf', 'databricks-gte-large-en', TIMESTAMP '2026-01-15 09:10:00'),
  ('CHUNK-2', 'DOC-2', 1, 'Employees must evacuate on alarm, report to assigned muster points, and wait for accountability confirmation.', 'Emergency', 'Emergency Evacuation Procedure', 'dbfs:/safety/docs/emergency-evacuation.pdf', 'databricks-gte-large-en', TIMESTAMP '2026-02-03 09:10:00'),
  ('CHUNK-3', 'DOC-5', 1, 'Incident response begins with stopping work, securing the area, providing aid, notifying supervision, and preserving evidence.', 'Incident Response', 'Incident Response Playbook', 'dbfs:/safety/docs/incident-response-playbook.pdf', 'databricks-gte-large-en', TIMESTAMP '2026-04-01 09:10:00');

INSERT INTO chat_history VALUES
  (
    'CHAT-1',
    'SESSION-DEMO-1',
    'Employee',
    'What PPE is required for solvent transfer?',
    'Stop work if conditions are unsafe, review the PPE matrix, and use required eye, hand, and respiratory protection for the solvent.',
    array('DOC-1'),
    TIMESTAMP '2026-05-25 13:30:00'
  );
