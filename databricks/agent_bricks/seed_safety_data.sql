-- Sample seed data for the Workplace Safety Assistant Agent Bricks package.
-- Replace ${catalog} and ${schema} with the target Unity Catalog catalog and schema.

INSERT INTO ${catalog}.${schema}.safety_documents (
  document_id,
  title,
  category,
  source_uri,
  approval_status,
  owner_team,
  uploaded_at,
  last_reviewed_at,
  summary
)
VALUES
  (
    'DOC-001',
    'PPE Selection Matrix',
    'PPE',
    '/Volumes/${catalog}/${schema}/safety_docs/ppe_selection_matrix.pdf',
    'Approved',
    'EHS',
    current_timestamp(),
    current_timestamp(),
    'Required eye, hand, hearing, foot, and respiratory protection by work activity and exposure.'
  ),
  (
    'DOC-002',
    'Chemical Spill Response Procedure',
    'Emergency',
    '/Volumes/${catalog}/${schema}/safety_docs/chemical_spill_response.pdf',
    'Approved',
    'EHS',
    current_timestamp(),
    current_timestamp(),
    'Spill isolation, evacuation triggers, SDS review, PPE, cleanup roles, and emergency escalation.'
  ),
  (
    'DOC-003',
    'Lockout Tagout Checklist',
    'Equipment',
    '/Volumes/${catalog}/${schema}/safety_docs/lockout_tagout_checklist.pdf',
    'Approved',
    'Maintenance Safety',
    current_timestamp(),
    current_timestamp(),
    'Energy isolation, verification steps, lock placement, tag requirements, and restart controls.'
  ),
  (
    'DOC-004',
    'Emergency Evacuation Procedure',
    'Emergency',
    '/Volumes/${catalog}/${schema}/safety_docs/emergency_evacuation_procedure.pdf',
    'Approved',
    'Site Safety',
    current_timestamp(),
    current_timestamp(),
    'Alarm response, evacuation routes, muster points, accountability, and emergency contacts.'
  ),
  (
    'DOC-005',
    'Hazardous Atmosphere Response',
    'Emergency',
    '/Volumes/${catalog}/${schema}/safety_docs/hazardous_atmosphere_response.pdf',
    'Approved',
    'Industrial Hygiene',
    current_timestamp(),
    current_timestamp(),
    'Gas leak, vapor release, oxygen deficiency, atmospheric testing, ventilation, and ignition source controls.'
  ),
  (
    'DOC-006',
    'Forklift Operation Safety Manual',
    'Equipment',
    '/Volumes/${catalog}/${schema}/safety_docs/forklift_operation_safety_manual.pdf',
    'Approved',
    'Warehouse Safety',
    current_timestamp(),
    current_timestamp(),
    'Forklift inspection, pedestrian separation, speed controls, load handling, and accident reporting.'
  ),
  (
    'DOC-007',
    'Incident Reporting Policy',
    'Incident Response',
    '/Volumes/${catalog}/${schema}/safety_docs/incident_reporting_policy.pdf',
    'Approved',
    'EHS',
    current_timestamp(),
    current_timestamp(),
    'Supervisor notification, emergency escalation, evidence capture, corrective actions, and reporting timelines.'
  );

INSERT INTO ${catalog}.${schema}.incident_reports (
  incident_id,
  location,
  incident_type,
  severity,
  status,
  description,
  equipment_involved,
  immediate_action,
  reported_by_role,
  reported_at,
  updated_at
)
VALUES
  (
    'INC-2001',
    'Plant A - Packaging',
    'Chemical Exposure',
    'Critical',
    'Open',
    'Cleaning solvent splashed during transfer and a small spill reached the secondary containment tray.',
    'Solvent transfer pump',
    'Stopped transfer, used eyewash, isolated spill area, and activated spill response team.',
    'Employee',
    current_timestamp() - INTERVAL 8 HOURS,
    current_timestamp() - INTERVAL 8 HOURS
  ),
  (
    'INC-2002',
    'Warehouse B',
    'Forklift Accident',
    'High',
    'Investigating',
    'Forklift contacted a pallet rack end guard while turning near a pedestrian walkway.',
    'Forklift FL-18',
    'Paused traffic, inspected rack, separated pedestrian route, and notified supervisor.',
    'Safety Manager',
    current_timestamp() - INTERVAL 2 DAYS,
    current_timestamp() - INTERVAL 1 DAYS
  ),
  (
    'INC-2003',
    'Construction Site 3',
    'Near Miss',
    'Medium',
    'Open',
    'Worker entered a marked exclusion zone during a crane lift setup.',
    'Mobile crane',
    'Stopped lift planning, cleared area, and reviewed exclusion zone controls.',
    'Employee',
    current_timestamp() - INTERVAL 5 DAYS,
    current_timestamp() - INTERVAL 5 DAYS
  ),
  (
    'INC-2004',
    'Plant C - Utilities',
    'Gas Leak',
    'Critical',
    'Investigating',
    'Odor reported near gas-fired heater piping during startup checks.',
    'Gas-fired heater',
    'Stopped work, evacuated adjacent area, avoided ignition sources, and notified emergency response.',
    'Employee',
    current_timestamp() - INTERVAL 10 DAYS,
    current_timestamp() - INTERVAL 9 DAYS
  );

INSERT INTO ${catalog}.${schema}.notifications (
  notification_id,
  title,
  message,
  severity,
  related_incident_id,
  created_at,
  read
)
VALUES
  (
    'NOT-2001',
    'Critical chemical exposure requires review',
    'Plant A - Packaging chemical spill is open and requires EHS follow-up.',
    'Critical',
    'INC-2001',
    current_timestamp() - INTERVAL 8 HOURS,
    false
  ),
  (
    'NOT-2002',
    'Forklift accident investigation due',
    'Warehouse B forklift accident needs corrective action assignment.',
    'High',
    'INC-2002',
    current_timestamp() - INTERVAL 1 DAYS,
    false
  ),
  (
    'NOT-2003',
    'Gas leak response review',
    'Plant C gas leak response should be reviewed for evacuation and ignition-source controls.',
    'Critical',
    'INC-2004',
    current_timestamp() - INTERVAL 9 DAYS,
    true
  );
