-- Schema only for isolated SQLite tests. Do not apply to deployed D1.
CREATE TABLE applications (session_id TEXT PRIMARY KEY REFERENCES sessions(id) ON DELETE CASCADE, created TEXT DEFAULT CURRENT_TIMESTAMP, status TEXT DEFAULT 'pending');

CREATE TABLE candidate_contacts (session_id TEXT PRIMARY KEY REFERENCES sessions(id) ON DELETE CASCADE, name TEXT NOT NULL, email TEXT NOT NULL, notice_version TEXT NOT NULL, created TEXT DEFAULT CURRENT_TIMESTAMP);

CREATE TABLE "cohorts" (id INTEGER PRIMARY KEY, capacity INTEGER NOT NULL CHECK(capacity BETWEEN 1 AND 30), active INTEGER DEFAULT 0, closes TEXT);

CREATE TABLE contract_acceptances (id INTEGER PRIMARY KEY AUTOINCREMENT, session_id TEXT NOT NULL REFERENCES contract_drafts(session_id), version TEXT NOT NULL, document_hash TEXT NOT NULL, acceptance_type TEXT NOT NULL, accepted_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);

CREATE TABLE contract_drafts (session_id TEXT PRIMARY KEY REFERENCES sessions(id) ON DELETE CASCADE, version TEXT NOT NULL, personal_data TEXT NOT NULL, schedule TEXT NOT NULL, content_hash TEXT, status TEXT NOT NULL DEFAULT 'draft', created TEXT DEFAULT CURRENT_TIMESTAMP);

CREATE TABLE document_chunks (kind TEXT NOT NULL REFERENCES documents(kind) ON DELETE CASCADE, part INTEGER NOT NULL, bytes BLOB NOT NULL, PRIMARY KEY(kind,part));

CREATE TABLE document_review (session_id TEXT PRIMARY KEY REFERENCES sessions(id) ON DELETE CASCADE, dossier_served INTEGER NOT NULL DEFAULT 0, privacy_ack TEXT, privacy_version TEXT);

CREATE TABLE documents (kind TEXT PRIMARY KEY, sha TEXT NOT NULL, size INTEGER NOT NULL, uploaded TEXT DEFAULT CURRENT_TIMESTAMP);

CREATE TABLE email_outbox (id INTEGER PRIMARY KEY AUTOINCREMENT, session_id TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE, kind TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending', created TEXT DEFAULT CURRENT_TIMESTAMP, UNIQUE(session_id,kind));

CREATE TABLE enrollments (session_id TEXT PRIMARY KEY REFERENCES applications(session_id), confirmed TEXT DEFAULT CURRENT_TIMESTAMP);

CREATE TABLE events (id INTEGER PRIMARY KEY AUTOINCREMENT, session_id TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE, kind TEXT NOT NULL, created TEXT DEFAULT CURRENT_TIMESTAMP);

CREATE TABLE hqse_admin_view_audit (
id INTEGER PRIMARY KEY AUTOINCREMENT,grant_id TEXT NOT NULL REFERENCES hqse_admin_view_grants(id),
kind TEXT NOT NULL CHECK(kind='summary_viewed'),created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);

CREATE TABLE hqse_admin_view_grants (
id TEXT PRIMARY KEY, token_hash TEXT NOT NULL UNIQUE CHECK(length(token_hash)=64),
role TEXT NOT NULL DEFAULT 'viewer' CHECK(role='viewer'),
created INTEGER NOT NULL DEFAULT (unixepoch()), expires_at INTEGER NOT NULL,
revoked_at INTEGER, CHECK(expires_at>created));

CREATE TABLE hqse_dossier_install_grants(id TEXT PRIMARY KEY,token_hash TEXT NOT NULL UNIQUE CHECK(length(token_hash)=64),created INTEGER NOT NULL DEFAULT (unixepoch()),expires_at INTEGER NOT NULL,used_at INTEGER,revoked_at INTEGER,CHECK(expires_at>created));

CREATE TABLE hqse_dossier_integrity(kind TEXT PRIMARY KEY REFERENCES documents(kind) ON DELETE CASCADE CHECK(kind='dossier'),sha TEXT NOT NULL CHECK(length(sha)=64),size INTEGER NOT NULL CHECK(size>0),parts INTEGER NOT NULL CHECK(parts>0),verified TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,grant_id TEXT NOT NULL REFERENCES hqse_dossier_install_grants(id));

CREATE TABLE hqse_drive_move_log (run_id TEXT NOT NULL,file_id TEXT NOT NULL,name TEXT NOT NULL,old_parent TEXT NOT NULL,new_parent TEXT NOT NULL,sha TEXT,size TEXT,reason TEXT NOT NULL,status TEXT NOT NULL,created TEXT DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(run_id,file_id));

CREATE TABLE hqse_factory_config(key TEXT PRIMARY KEY,value TEXT NOT NULL,updated TEXT DEFAULT CURRENT_TIMESTAMP);

CREATE TABLE hqse_factory_cron(scheduled_ms INTEGER NOT NULL,cron TEXT NOT NULL,source TEXT NOT NULL CHECK(source IN ('cron','probe')),created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,task_total INTEGER NOT NULL,verified INTEGER NOT NULL,blocked INTEGER NOT NULL,failed INTEGER NOT NULL,pending INTEGER NOT NULL,claimed INTEGER NOT NULL,missing_evidence INTEGER NOT NULL,invalid_deps INTEGER NOT NULL,stale_lock INTEGER NOT NULL,capacity INTEGER NOT NULL,enrollments INTEGER NOT NULL,cohort_active INTEGER NOT NULL,pending_email INTEGER NOT NULL,PRIMARY KEY(scheduled_ms,cron,source));

CREATE TABLE hqse_factory_repo_files(path TEXT PRIMARY KEY,content TEXT NOT NULL,sha TEXT NOT NULL,created TEXT DEFAULT CURRENT_TIMESTAMP);

CREATE TABLE hqse_factory_source_snapshots(sha TEXT PRIMARY KEY,source TEXT NOT NULL,version TEXT NOT NULL,created TEXT DEFAULT CURRENT_TIMESTAMP);

CREATE TABLE hqse_funnel_touchpoints(
session_id TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
kind TEXT NOT NULL CHECK(kind IN ('profile_generated','offer_preview_generated')),
created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
PRIMARY KEY(session_id,kind));

CREATE TABLE hqse_lab_applications(
session_id TEXT PRIMARY KEY REFERENCES sessions(id) ON DELETE CASCADE,
reference TEXT NOT NULL UNIQUE CHECK(length(reference)=34 AND substr(reference,1,10)='HQSE-TEST-'),
request_kind TEXT NOT NULL CHECK(request_kind IN ('orientation','future_application')),
availability TEXT NOT NULL CHECK(availability IN ('under5','5to10','over10','undecided')),
requirements TEXT NOT NULL CHECK(requirements IN ('to_verify','documents_available','needs_guidance')),
contact_preference TEXT NOT NULL CHECK(contact_preference IN ('written','call','undecided')),
status TEXT NOT NULL DEFAULT 'submitted_test' CHECK(status IN ('submitted_test','withdrawn_test')),
created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
withdrawn TEXT,
CHECK((status='submitted_test' AND withdrawn IS NULL) OR (status='withdrawn_test' AND withdrawn IS NOT NULL)));

CREATE TABLE hqse_lab_candidate_reviews(
session_id TEXT PRIMARY KEY REFERENCES hqse_lab_applications(session_id) ON DELETE CASCADE,
state TEXT NOT NULL CHECK(state IN ('reviewed','needs_information','closed')),
revision INTEGER NOT NULL CHECK(revision>=1),grant_id TEXT NOT NULL REFERENCES hqse_lab_review_grants(id),
updated TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);

CREATE TABLE hqse_lab_message_intents(session_id TEXT NOT NULL REFERENCES hqse_lab_applications(session_id) ON DELETE CASCADE,kind TEXT NOT NULL CHECK(kind IN ('application_received','withdrawal_received')),event_key TEXT NOT NULL CHECK(event_key=kind),status TEXT NOT NULL DEFAULT 'simulation_only' CHECK(status='simulation_only'),created_at INTEGER NOT NULL DEFAULT (unixepoch()),PRIMARY KEY(session_id,event_key));

CREATE TABLE hqse_lab_payment_cases(session_id TEXT NOT NULL,contract_sha TEXT NOT NULL,reference TEXT NOT NULL UNIQUE,installments INTEGER NOT NULL CHECK(installments BETWEEN 1 AND 24),status TEXT NOT NULL DEFAULT 'created' CHECK(status IN ('created','receipt_received','simulated_confirmed')),created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,simulated TEXT,PRIMARY KEY(session_id,contract_sha),FOREIGN KEY(session_id,contract_sha) REFERENCES lab_contracts(session_id,sha) ON DELETE CASCADE);

CREATE TABLE hqse_lab_payment_events(session_id TEXT NOT NULL,contract_sha TEXT NOT NULL,kind TEXT NOT NULL CHECK(kind IN ('created','receipt_received','simulated_confirmed')),created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(session_id,contract_sha,kind),FOREIGN KEY(session_id,contract_sha) REFERENCES hqse_lab_payment_cases(session_id,contract_sha) ON DELETE CASCADE);

CREATE TABLE hqse_lab_payment_receipts(session_id TEXT NOT NULL,contract_sha TEXT NOT NULL,sha TEXT NOT NULL,bytes BLOB NOT NULL CHECK(length(bytes)<=8192),created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(session_id,contract_sha),FOREIGN KEY(session_id,contract_sha) REFERENCES hqse_lab_payment_cases(session_id,contract_sha) ON DELETE CASCADE);

CREATE TABLE hqse_lab_reservations(session_id TEXT PRIMARY KEY REFERENCES hqse_lab_applications(session_id) ON DELETE CASCADE,reference TEXT NOT NULL UNIQUE CHECK(length(reference)=34 AND substr(reference,1,10)='HQSE-HOLD-'),created_at INTEGER NOT NULL DEFAULT (unixepoch()),expires_at INTEGER NOT NULL,state TEXT NOT NULL DEFAULT 'held' CHECK(state IN ('held','released')),released_at INTEGER,CHECK(expires_at=created_at+900),CHECK((state='held' AND released_at IS NULL) OR (state='released' AND released_at IS NOT NULL AND released_at>=created_at)));

CREATE TABLE hqse_lab_review_events(session_id TEXT NOT NULL REFERENCES hqse_lab_applications(session_id) ON DELETE CASCADE,revision INTEGER NOT NULL,state TEXT NOT NULL CHECK(state IN ('reviewed','needs_information','closed')),grant_id TEXT NOT NULL REFERENCES hqse_lab_review_grants(id),created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(session_id,revision));

CREATE TABLE hqse_lab_review_grants(id TEXT PRIMARY KEY,token_hash TEXT NOT NULL UNIQUE CHECK(length(token_hash)=64),created INTEGER NOT NULL DEFAULT (unixepoch()),expires_at INTEGER NOT NULL,revoked_at INTEGER,CHECK(expires_at>created));

CREATE TABLE hqse_lab_review_reads(id INTEGER PRIMARY KEY AUTOINCREMENT,grant_id TEXT NOT NULL REFERENCES hqse_lab_review_grants(id),created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);

CREATE TABLE hqse_swarm_mutex(name TEXT PRIMARY KEY,holder TEXT,acquired TEXT);

CREATE TABLE hqse_swarm_runs(run_id TEXT PRIMARY KEY,worker TEXT NOT NULL,started TEXT DEFAULT CURRENT_TIMESTAMP,finished TEXT,status TEXT NOT NULL,base_hash TEXT,result_hash TEXT,checkpoint TEXT);

CREATE TABLE hqse_swarm_tasks(id INTEGER PRIMARY KEY,phase TEXT NOT NULL,preferred_worker TEXT NOT NULL,task TEXT NOT NULL,deps TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','claimed','verified','blocked','failed')),holder TEXT,evidence TEXT,blocker TEXT,updated TEXT DEFAULT CURRENT_TIMESTAMP);

CREATE TABLE lab_acceptances(session_id TEXT NOT NULL,sha TEXT NOT NULL,accepted_at TEXT NOT NULL,identity TEXT NOT NULL,kind TEXT NOT NULL,PRIMARY KEY(session_id,sha),FOREIGN KEY(session_id,sha) REFERENCES lab_contracts(session_id,sha) ON DELETE CASCADE);

CREATE TABLE lab_contracts(session_id TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,sha TEXT NOT NULL,body TEXT NOT NULL,installments INTEGER NOT NULL CHECK(installments BETWEEN 1 AND 24),PRIMARY KEY(session_id,sha));

CREATE TABLE payment_receipts (session_id TEXT PRIMARY KEY REFERENCES payment_requests(session_id) ON DELETE CASCADE, mime TEXT NOT NULL, bytes BLOB NOT NULL, sha TEXT NOT NULL, uploaded TEXT DEFAULT CURRENT_TIMESTAMP);

CREATE TABLE payment_requests (session_id TEXT PRIMARY KEY REFERENCES sessions(id) ON DELETE CASCADE, installments INTEGER NOT NULL CHECK(installments BETWEEN 1 AND 36), total_cents INTEGER NOT NULL DEFAULT 499700 CHECK(total_cents=499700), deposit_cents INTEGER NOT NULL DEFAULT 49700 CHECK(deposit_cents=49700), status TEXT NOT NULL DEFAULT 'pending', created TEXT DEFAULT CURRENT_TIMESTAMP, verified TEXT);

CREATE TABLE sessions (id TEXT PRIMARY KEY, created TEXT DEFAULT CURRENT_TIMESTAMP, updated TEXT DEFAULT CURRENT_TIMESTAMP, answers TEXT NOT NULL DEFAULT '{}', stage TEXT DEFAULT 'discovery', source TEXT, test INTEGER DEFAULT 1);

CREATE INDEX hqse_admin_view_audit_grant ON hqse_admin_view_audit(grant_id,created);

CREATE INDEX hqse_lab_reservation_active_idx ON hqse_lab_reservations(state,expires_at);

CREATE TRIGGER capacity_guard BEFORE INSERT ON enrollments BEGIN SELECT CASE WHEN (SELECT active FROM cohorts WHERE id=1)!=1 OR (SELECT closes FROM cohorts WHERE id=1) IS NULL OR datetime((SELECT closes FROM cohorts WHERE id=1))<=datetime('now') OR (SELECT COUNT(*) FROM enrollments)>=(SELECT capacity FROM cohorts WHERE id=1) THEN RAISE(ABORT,'Cohort unavailable') END; END;

CREATE TRIGGER hqse_lab_application_no_reopen BEFORE UPDATE ON hqse_lab_applications WHEN NEW.session_id<>OLD.session_id OR NEW.reference<>OLD.reference OR NEW.request_kind<>OLD.request_kind OR NEW.availability<>OLD.availability OR NEW.requirements<>OLD.requirements OR NEW.contact_preference<>OLD.contact_preference OR NEW.created<>OLD.created OR OLD.status<>'submitted_test' OR NEW.status<>'withdrawn_test' OR NEW.withdrawn IS NULL BEGIN SELECT RAISE(ABORT,'Invalid synthetic application transition'); END;

CREATE TRIGGER hqse_lab_application_session_mode BEFORE UPDATE OF test ON sessions WHEN NEW.test IS NOT 1 AND EXISTS(SELECT 1 FROM hqse_lab_applications WHERE session_id=OLD.id) BEGIN SELECT RAISE(ABORT,'Synthetic application cannot become commercial'); END;

CREATE TRIGGER hqse_lab_application_submit_intent AFTER INSERT ON hqse_lab_applications WHEN NEW.status='submitted_test' BEGIN INSERT INTO hqse_lab_message_intents(session_id,kind,event_key) VALUES(NEW.session_id,'application_received','application_received') ON CONFLICT(session_id,event_key) DO NOTHING; END;

CREATE TRIGGER hqse_lab_application_test_only BEFORE INSERT ON hqse_lab_applications WHEN NOT EXISTS(SELECT 1 FROM sessions WHERE id=NEW.session_id AND test=1) BEGIN SELECT RAISE(ABORT,'Synthetic session required'); END;

CREATE TRIGGER hqse_lab_application_withdraw_actions AFTER UPDATE OF status ON hqse_lab_applications WHEN OLD.status='submitted_test' AND NEW.status='withdrawn_test' BEGIN UPDATE hqse_lab_reservations SET state='released',released_at=unixepoch() WHERE session_id=NEW.session_id AND state='held'; INSERT INTO hqse_lab_message_intents(session_id,kind,event_key) VALUES(NEW.session_id,'withdrawal_received','withdrawal_received') ON CONFLICT(session_id,event_key) DO NOTHING; END;

CREATE TRIGGER hqse_lab_message_intent_insert_guard BEFORE INSERT ON hqse_lab_message_intents WHEN NOT EXISTS(SELECT 1 FROM hqse_lab_applications a JOIN sessions s ON s.id=a.session_id WHERE a.session_id=NEW.session_id AND s.test=1 AND ((NEW.kind='application_received' AND a.status='submitted_test') OR (NEW.kind='withdrawal_received' AND a.status='withdrawn_test'))) BEGIN SELECT RAISE(ABORT,'Synthetic event required'); END;

CREATE TRIGGER hqse_lab_message_intent_no_update BEFORE UPDATE ON hqse_lab_message_intents BEGIN SELECT RAISE(ABORT,'Immutable synthetic communication intent'); END;

CREATE TRIGGER hqse_lab_reservation_insert_guard BEFORE INSERT ON hqse_lab_reservations WHEN NEW.state<>'held' OR NEW.created_at<unixepoch()-5 OR NEW.created_at>unixepoch() OR NOT EXISTS(SELECT 1 FROM hqse_lab_applications a JOIN sessions s ON s.id=a.session_id WHERE a.session_id=NEW.session_id AND s.test=1 AND a.status='submitted_test' AND s.updated>=datetime('now','-7 days')) OR (SELECT COUNT(*) FROM hqse_lab_reservations WHERE state='held' AND expires_at>unixepoch())>=30 BEGIN SELECT RAISE(ABORT,'Synthetic reservation not allowed or capacity reached'); END;

CREATE TRIGGER hqse_lab_reservation_update_guard BEFORE UPDATE ON hqse_lab_reservations WHEN OLD.state<>'held' OR NEW.state<>'released' OR NEW.session_id<>OLD.session_id OR NEW.reference<>OLD.reference OR NEW.created_at<>OLD.created_at OR NEW.expires_at<>OLD.expires_at OR NEW.released_at IS NULL OR NEW.released_at>unixepoch() BEGIN SELECT RAISE(ABORT,'Invalid reservation transition'); END;

CREATE TRIGGER hqse_lab_review_insert_event AFTER INSERT ON hqse_lab_candidate_reviews BEGIN INSERT INTO hqse_lab_review_events(session_id,revision,state,grant_id) VALUES(NEW.session_id,NEW.revision,NEW.state,NEW.grant_id); END;

CREATE TRIGGER hqse_lab_review_insert_guard BEFORE INSERT ON hqse_lab_candidate_reviews WHEN NEW.revision<>1 OR NOT EXISTS(SELECT 1 FROM hqse_lab_applications a JOIN sessions s ON s.id=a.session_id WHERE a.session_id=NEW.session_id AND a.status='submitted_test' AND s.test=1) OR NOT EXISTS(SELECT 1 FROM hqse_lab_review_grants g WHERE g.id=NEW.grant_id AND g.revoked_at IS NULL AND g.expires_at>unixepoch()) BEGIN SELECT RAISE(ABORT,'Invalid review grant or candidate'); END;

CREATE TRIGGER hqse_lab_review_update_event AFTER UPDATE ON hqse_lab_candidate_reviews BEGIN INSERT INTO hqse_lab_review_events(session_id,revision,state,grant_id) VALUES(NEW.session_id,NEW.revision,NEW.state,NEW.grant_id); END;

CREATE TRIGGER hqse_lab_review_update_guard BEFORE UPDATE ON hqse_lab_candidate_reviews WHEN NEW.session_id<>OLD.session_id OR NEW.revision<>OLD.revision+1 OR OLD.state='closed' OR NEW.state=OLD.state OR NOT EXISTS(SELECT 1 FROM hqse_lab_applications a JOIN sessions s ON s.id=a.session_id WHERE a.session_id=NEW.session_id AND a.status='submitted_test' AND s.test=1) OR NOT EXISTS(SELECT 1 FROM hqse_lab_review_grants g WHERE g.id=NEW.grant_id AND g.revoked_at IS NULL AND g.expires_at>unixepoch()) BEGIN SELECT RAISE(ABORT,'Invalid review transition'); END;

CREATE TRIGGER payment_plan_max24_insert BEFORE INSERT ON payment_requests WHEN NEW.installments NOT BETWEEN 1 AND 24 BEGIN SELECT RAISE(ABORT,'Maximum 24 months'); END;

CREATE TRIGGER payment_plan_max24_update BEFORE UPDATE OF installments ON payment_requests WHEN NEW.installments NOT BETWEEN 1 AND 24 BEGIN SELECT RAISE(ABORT,'Maximum 24 months'); END;

CREATE VIEW hqse_funnel_current_metrics AS
WITH cohorts(mode,test) AS (VALUES('test',1),('commercial',0)),
totals AS (SELECT m.mode,COUNT(f.session_id) AS sessions,
COALESCE(SUM(f.answered_any),0) AS answered_any,COALESCE(SUM(f.answered_all),0) AS answered_all,
COALESCE(SUM(f.profile_generated),0) AS profile_generated,COALESCE(SUM(f.dossier_served),0) AS dossier_served,
COALESCE(SUM(f.dossier_acknowledged),0) AS dossier_acknowledged,COALESCE(SUM(f.offer_preview_generated),0) AS offer_preview_generated,
COALESCE(SUM(f.contact_recorded),0) AS contact_recorded,COALESCE(SUM(f.application_recorded),0) AS application_recorded,
COALESCE(SUM(f.payment_verification_recorded),0) AS payment_verification_recorded,COALESCE(SUM(f.enrollment_recorded),0) AS enrollment_recorded,
COALESCE(SUM(CASE WHEN m.test=1 THEN f.lab_draft ELSE 0 END),0) AS lab_draft,
COALESCE(SUM(CASE WHEN m.test=1 THEN f.lab_accepted ELSE 0 END),0) AS lab_accepted,
COALESCE(SUM(CASE WHEN m.test=1 THEN f.lab_payment_case ELSE 0 END),0) AS lab_payment_case,
COALESCE(SUM(CASE WHEN m.test=1 THEN f.lab_receipt ELSE 0 END),0) AS lab_receipt,
COALESCE(SUM(CASE WHEN m.test=1 THEN f.lab_simulated_confirmed ELSE 0 END),0) AS lab_simulated_confirmed
FROM cohorts m LEFT JOIN hqse_funnel_session_flags f ON f.test=m.test GROUP BY m.mode)
SELECT * FROM totals;

CREATE VIEW hqse_funnel_session_flags AS
SELECT s.id AS session_id, s.test AS test,
EXISTS(SELECT 1 FROM json_each(CASE WHEN json_valid(s.answers) THEN s.answers ELSE '{}' END) j WHERE j.key IN ('emotion_before','emotion_after','thought_before','goal','words_before','words_after','resources','people_after','hours','action_after') AND j.type='text' AND length(j.value)>0) AS answered_any,
((SELECT COUNT(DISTINCT j.key) FROM json_each(CASE WHEN json_valid(s.answers) THEN s.answers ELSE '{}' END) j WHERE j.key IN ('emotion_before','emotion_after','thought_before','goal','words_before','words_after','resources','people_after','hours','action_after') AND j.type='text' AND length(j.value)>0)=10) AS answered_all,
EXISTS(SELECT 1 FROM hqse_funnel_touchpoints x WHERE x.session_id=s.id AND x.kind='profile_generated') AS profile_generated,
EXISTS(SELECT 1 FROM document_review d WHERE d.session_id=s.id AND d.dossier_served=1) AS dossier_served,
EXISTS(SELECT 1 FROM document_review d WHERE d.session_id=s.id AND d.dossier_served=1 AND d.privacy_ack IS NOT NULL) AS dossier_acknowledged,
EXISTS(SELECT 1 FROM hqse_funnel_touchpoints x WHERE x.session_id=s.id AND x.kind='offer_preview_generated') AS offer_preview_generated,
EXISTS(SELECT 1 FROM candidate_contacts c WHERE c.session_id=s.id) AS contact_recorded,
EXISTS(SELECT 1 FROM applications a WHERE a.session_id=s.id) AS application_recorded,
EXISTS(SELECT 1 FROM lab_contracts c WHERE c.session_id=s.id) AS lab_draft,
EXISTS(SELECT 1 FROM lab_acceptances c WHERE c.session_id=s.id AND c.kind='TEST_ONLY') AS lab_accepted,
EXISTS(SELECT 1 FROM hqse_lab_payment_cases c WHERE c.session_id=s.id) AS lab_payment_case,
EXISTS(SELECT 1 FROM hqse_lab_payment_receipts c WHERE c.session_id=s.id) AS lab_receipt,
EXISTS(SELECT 1 FROM hqse_lab_payment_cases c WHERE c.session_id=s.id AND c.status='simulated_confirmed') AS lab_simulated_confirmed,
EXISTS(SELECT 1 FROM payment_requests p WHERE p.session_id=s.id AND p.verified IS NOT NULL) AS payment_verification_recorded,
EXISTS(SELECT 1 FROM enrollments c WHERE c.session_id=s.id) AS enrollment_recorded
FROM sessions s WHERE s.test IN (0,1);
CREATE TABLE IF NOT EXISTS hqse_request_budget(scope TEXT NOT NULL CHECK(length(scope) BETWEEN 1 AND 80),bucket INTEGER NOT NULL CHECK(bucket>=0),hits INTEGER NOT NULL CHECK(hits BETWEEN 1 AND 120),PRIMARY KEY(scope,bucket)) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS hqse_lab_individual_cases(session_id TEXT NOT NULL,sha TEXT NOT NULL,version TEXT NOT NULL CHECK(version='LAB-2'),party TEXT NOT NULL CHECK(party IN ('consumer','professional')),first_month TEXT NOT NULL CHECK(length(first_month)=7),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(session_id,sha),FOREIGN KEY(session_id,sha) REFERENCES lab_contracts(session_id,sha) ON DELETE CASCADE);
CREATE TABLE IF NOT EXISTS hqse_lab_case_declarations(session_id TEXT NOT NULL,sha TEXT NOT NULL,simulation_ack INTEGER NOT NULL CHECK(simulation_ack=1),terms_ack INTEGER NOT NULL CHECK(terms_ack=1),privacy_ack INTEGER NOT NULL CHECK(privacy_ack=1),created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(session_id,sha),FOREIGN KEY(session_id,sha) REFERENCES hqse_lab_individual_cases(session_id,sha) ON DELETE CASCADE);
CREATE TRIGGER IF NOT EXISTS hqse_individual_case_test_only BEFORE INSERT ON hqse_lab_individual_cases WHEN NOT EXISTS(SELECT 1 FROM sessions s WHERE s.id=NEW.session_id AND s.test=1) BEGIN SELECT RAISE(ABORT,'Synthetic session required'); END;
CREATE TRIGGER IF NOT EXISTS hqse_individual_case_immutable BEFORE UPDATE ON hqse_lab_individual_cases BEGIN SELECT RAISE(ABORT,'Immutable test snapshot'); END;
CREATE TRIGGER IF NOT EXISTS hqse_case_declarations_immutable BEFORE UPDATE ON hqse_lab_case_declarations BEGIN SELECT RAISE(ABORT,'Immutable test declarations'); END;
CREATE TRIGGER IF NOT EXISTS hqse_individual_accept_guard BEFORE INSERT ON lab_acceptances WHEN EXISTS(SELECT 1 FROM hqse_lab_individual_cases c WHERE c.session_id=NEW.session_id AND c.sha=NEW.sha) AND (NEW.kind<>'TEST_ONLY' OR NOT EXISTS(SELECT 1 FROM hqse_lab_case_declarations d WHERE d.session_id=NEW.session_id AND d.sha=NEW.sha)) BEGIN SELECT RAISE(ABORT,'Separate test declarations required'); END;
CREATE TABLE IF NOT EXISTS hqse_lab_relationship(session_id TEXT PRIMARY KEY REFERENCES sessions(id) ON DELETE CASCADE,channel TEXT NOT NULL CHECK(channel IN ('written','call')),notice_version TEXT NOT NULL CHECK(notice_version='DEMO-1'),requested_at INTEGER NOT NULL DEFAULT (unixepoch()),verified_demo_at INTEGER,cancelled_at INTEGER,revision INTEGER NOT NULL DEFAULT 1 CHECK(revision>=1),marketing_revision INTEGER NOT NULL DEFAULT 0 CHECK(marketing_revision>=0 AND marketing_revision<=revision),marketing_at INTEGER,CHECK((marketing_revision=0 AND marketing_at IS NULL) OR (marketing_revision>0 AND marketing_at IS NOT NULL AND verified_demo_at IS NOT NULL AND cancelled_at IS NULL)),CHECK(verified_demo_at IS NULL OR verified_demo_at>=requested_at),CHECK(cancelled_at IS NULL OR cancelled_at>=requested_at));
CREATE TABLE IF NOT EXISTS hqse_lab_relationship_events(session_id TEXT NOT NULL REFERENCES hqse_lab_relationship(session_id) ON DELETE CASCADE,revision INTEGER NOT NULL,event TEXT NOT NULL CHECK(event IN ('requested','demo_verified','marketing_opt_in','marketing_revoked','cancelled','withdrawn')),created_at INTEGER NOT NULL DEFAULT (unixepoch()),PRIMARY KEY(session_id,revision));
CREATE TABLE IF NOT EXISTS hqse_lab_preview_outbox(session_id TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,event_key TEXT NOT NULL CHECK(length(event_key) BETWEEN 1 AND 160),kind TEXT NOT NULL CHECK(kind IN ('contact_verify','orientation_requested','contact_demo_verified','application_received','withdrawal_received','requirements_followup','contract_copy','payment_simulated','onboarding_preview','welcome','roles','program','time','questions','choice')),purpose TEXT NOT NULL CHECK(purpose IN ('transactional','voluntary')),consent_revision INTEGER NOT NULL DEFAULT 0 CHECK(consent_revision>=0),available_at INTEGER NOT NULL,created_at INTEGER NOT NULL DEFAULT (unixepoch()),status TEXT NOT NULL DEFAULT 'preview_only' CHECK(status='preview_only'),PRIMARY KEY(session_id,event_key),CHECK((purpose='transactional' AND consent_revision=0 AND kind NOT IN ('welcome','roles','program','time','questions','choice')) OR (purpose='voluntary' AND consent_revision>0 AND kind IN ('welcome','roles','program','time','questions','choice'))));
CREATE INDEX IF NOT EXISTS hqse_lab_preview_outbox_due ON hqse_lab_preview_outbox(session_id,available_at,event_key);
CREATE TRIGGER IF NOT EXISTS hqse_relationship_insert_guard BEFORE INSERT ON hqse_lab_relationship WHEN NEW.revision<>1 OR NEW.verified_demo_at IS NOT NULL OR NEW.cancelled_at IS NOT NULL OR NEW.marketing_revision<>0 OR NOT EXISTS(SELECT 1 FROM sessions s WHERE s.id=NEW.session_id AND s.test=1 AND s.updated>=datetime('now','-7 days')) OR EXISTS(SELECT 1 FROM hqse_lab_applications a WHERE a.session_id=NEW.session_id AND a.status='withdrawn_test') BEGIN SELECT RAISE(ABORT,'Active synthetic session required'); END;
CREATE TRIGGER IF NOT EXISTS hqse_relationship_insert_event AFTER INSERT ON hqse_lab_relationship BEGIN INSERT INTO hqse_lab_relationship_events(session_id,revision,event) VALUES(NEW.session_id,1,'requested'); END;
CREATE TRIGGER IF NOT EXISTS hqse_relationship_update_guard BEFORE UPDATE ON hqse_lab_relationship WHEN NEW.session_id<>OLD.session_id OR NEW.channel<>OLD.channel OR NEW.notice_version<>OLD.notice_version OR NEW.requested_at<>OLD.requested_at OR NEW.revision<>OLD.revision+1 OR OLD.cancelled_at IS NOT NULL OR NOT EXISTS(SELECT 1 FROM sessions s WHERE s.id=NEW.session_id AND s.test=1) OR (OLD.verified_demo_at IS NOT NULL AND NEW.verified_demo_at IS NOT OLD.verified_demo_at) OR (NEW.marketing_revision>0 AND (NEW.marketing_revision<>NEW.revision OR OLD.marketing_revision<>0 OR NEW.verified_demo_at IS NULL OR NEW.cancelled_at IS NOT NULL OR EXISTS(SELECT 1 FROM hqse_lab_applications a WHERE a.session_id=NEW.session_id AND a.status='withdrawn_test'))) OR NOT ((OLD.verified_demo_at IS NULL AND NEW.verified_demo_at IS NOT NULL AND NEW.marketing_revision=0 AND NEW.cancelled_at IS NULL) OR (NEW.verified_demo_at IS OLD.verified_demo_at AND OLD.marketing_revision=0 AND NEW.marketing_revision>0 AND NEW.cancelled_at IS NULL) OR (NEW.verified_demo_at IS OLD.verified_demo_at AND OLD.marketing_revision>0 AND NEW.marketing_revision=0 AND NEW.cancelled_at IS NULL) OR (NEW.verified_demo_at IS OLD.verified_demo_at AND NEW.cancelled_at IS NOT NULL AND NEW.marketing_revision=0)) BEGIN SELECT RAISE(ABORT,'Invalid consent transition'); END;
CREATE TRIGGER IF NOT EXISTS hqse_relationship_update_event AFTER UPDATE ON hqse_lab_relationship BEGIN INSERT INTO hqse_lab_relationship_events(session_id,revision,event) VALUES(NEW.session_id,NEW.revision,CASE WHEN NEW.cancelled_at IS NOT NULL AND EXISTS(SELECT 1 FROM hqse_lab_applications a WHERE a.session_id=NEW.session_id AND a.status='withdrawn_test') THEN 'withdrawn' WHEN NEW.cancelled_at IS NOT NULL THEN 'cancelled' WHEN NEW.verified_demo_at IS NOT OLD.verified_demo_at THEN 'demo_verified' WHEN NEW.marketing_revision>0 THEN 'marketing_opt_in' ELSE 'marketing_revoked' END); END;
CREATE TRIGGER IF NOT EXISTS hqse_relationship_withdraw AFTER UPDATE OF status ON hqse_lab_applications WHEN OLD.status='submitted_test' AND NEW.status='withdrawn_test' BEGIN UPDATE hqse_lab_relationship SET cancelled_at=unixepoch(),marketing_revision=0,marketing_at=NULL,revision=revision+1 WHERE session_id=NEW.session_id AND cancelled_at IS NULL; END;
CREATE TRIGGER IF NOT EXISTS hqse_relationship_event_immutable BEFORE UPDATE ON hqse_lab_relationship_events BEGIN SELECT RAISE(ABORT,'Immutable synthetic event'); END;
CREATE TRIGGER IF NOT EXISTS hqse_preview_insert_guard BEFORE INSERT ON hqse_lab_preview_outbox WHEN NOT EXISTS(SELECT 1 FROM sessions s WHERE s.id=NEW.session_id AND s.test=1 AND s.updated>=datetime('now','-7 days')) OR (NEW.purpose='voluntary' AND NOT EXISTS(SELECT 1 FROM hqse_lab_relationship c WHERE c.session_id=NEW.session_id AND c.marketing_revision=NEW.consent_revision AND c.verified_demo_at IS NOT NULL AND c.cancelled_at IS NULL AND NOT EXISTS(SELECT 1 FROM hqse_lab_applications a WHERE a.session_id=c.session_id AND a.status='withdrawn_test'))) BEGIN SELECT RAISE(ABORT,'No eligible synthetic preview'); END;
CREATE TRIGGER IF NOT EXISTS hqse_preview_immutable BEFORE UPDATE ON hqse_lab_preview_outbox BEGIN SELECT RAISE(ABORT,'Preview cannot be delivered or modified'); END;
CREATE TABLE IF NOT EXISTS hqse_lab_archive_grants(id TEXT PRIMARY KEY,token_hash TEXT NOT NULL UNIQUE CHECK(length(token_hash)=64),role TEXT NOT NULL DEFAULT 'case_auditor' CHECK(role='case_auditor'),created INTEGER NOT NULL DEFAULT (unixepoch()),expires_at INTEGER NOT NULL,revoked_at INTEGER,CHECK(expires_at>created));
CREATE TABLE IF NOT EXISTS hqse_lab_archive_audit(id INTEGER PRIMARY KEY AUTOINCREMENT,grant_id TEXT NOT NULL REFERENCES hqse_lab_archive_grants(id),kind TEXT NOT NULL CHECK(kind IN ('list','case','receipt')),reference TEXT,created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,CHECK((kind='list' AND reference IS NULL) OR (kind IN ('case','receipt') AND reference IS NOT NULL AND length(reference)=34 AND substr(reference,1,10)='HQSE-TEST-')));
CREATE TRIGGER IF NOT EXISTS hqse_archive_audit_immutable_update BEFORE UPDATE ON hqse_lab_archive_audit BEGIN SELECT RAISE(ABORT,'Immutable access audit'); END;
CREATE TRIGGER IF NOT EXISTS hqse_archive_audit_immutable_delete BEFORE DELETE ON hqse_lab_archive_audit BEGIN SELECT RAISE(ABORT,'Immutable access audit'); END;
CREATE INDEX IF NOT EXISTS hqse_archive_audit_grant ON hqse_lab_archive_audit(grant_id,created);
CREATE TABLE IF NOT EXISTS hqse_reader_grants(session_id TEXT PRIMARY KEY REFERENCES sessions(id) ON DELETE CASCADE,document_sha TEXT NOT NULL CHECK(length(document_sha)=64),approval_ref TEXT NOT NULL CHECK(length(approval_ref) BETWEEN 8 AND 120),created_at INTEGER NOT NULL DEFAULT (unixepoch()),expires_at INTEGER NOT NULL,revoked_at INTEGER,CHECK(expires_at>created_at));
CREATE TABLE IF NOT EXISTS hqse_reader_bookmarks(session_id TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,kind TEXT NOT NULL CHECK(kind IN ('demo','original')),document_sha TEXT NOT NULL CHECK(length(document_sha)=64),page INTEGER NOT NULL CHECK(page BETWEEN 1 AND 79),zoom INTEGER NOT NULL CHECK(zoom IN (75,100,125,150,200)),updated_at INTEGER NOT NULL DEFAULT (unixepoch()),PRIMARY KEY(session_id,kind));
CREATE TRIGGER IF NOT EXISTS hqse_reader_grant_test_only BEFORE INSERT ON hqse_reader_grants WHEN NOT EXISTS(SELECT 1 FROM sessions WHERE id=NEW.session_id AND test=1) BEGIN SELECT RAISE(ABORT,'Synthetic session required'); END;
CREATE TRIGGER IF NOT EXISTS hqse_reader_bookmark_test_only BEFORE INSERT ON hqse_reader_bookmarks WHEN NOT EXISTS(SELECT 1 FROM sessions WHERE id=NEW.session_id AND test=1) BEGIN SELECT RAISE(ABORT,'Synthetic session required'); END;
CREATE TABLE IF NOT EXISTS hqse_lab_masterclass_registration(session_id TEXT PRIMARY KEY REFERENCES sessions(id) ON DELETE CASCADE,state TEXT NOT NULL CHECK(state IN ('registered','cancelled')),revision INTEGER NOT NULL DEFAULT 1 CHECK(revision>=1),registered_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,cancelled_at TEXT,CHECK((state='registered' AND cancelled_at IS NULL) OR (state='cancelled' AND cancelled_at IS NOT NULL)));
CREATE TRIGGER IF NOT EXISTS hqse_masterclass_registration_test_only BEFORE INSERT ON hqse_lab_masterclass_registration WHEN NOT EXISTS(SELECT 1 FROM sessions WHERE id=NEW.session_id AND test=1) BEGIN SELECT RAISE(ABORT,'Synthetic session required'); END;


CREATE TABLE IF NOT EXISTS hqse_admin_sessions(
token_hash TEXT PRIMARY KEY CHECK(length(token_hash)=64 AND token_hash NOT GLOB '*[^a-f0-9]*'),
grant_id TEXT NOT NULL,role TEXT NOT NULL CHECK(role IN ('viewer','reviewer','case_auditor')),
created INTEGER NOT NULL DEFAULT (unixepoch()),expires_at INTEGER NOT NULL,revoked_at INTEGER,
CHECK(expires_at>created AND expires_at<=created+900),CHECK(revoked_at IS NULL OR revoked_at>=created));
CREATE INDEX IF NOT EXISTS hqse_admin_sessions_expiry ON hqse_admin_sessions(expires_at);
CREATE INDEX IF NOT EXISTS hqse_admin_sessions_grant ON hqse_admin_sessions(role,grant_id);
CREATE TABLE IF NOT EXISTS hqse_admin_session_events(
id INTEGER PRIMARY KEY AUTOINCREMENT,session_hash TEXT NOT NULL CHECK(length(session_hash)=64),
grant_id TEXT NOT NULL,role TEXT NOT NULL CHECK(role IN ('viewer','reviewer','case_auditor')),
kind TEXT NOT NULL CHECK(kind IN ('login','logout')),created INTEGER NOT NULL DEFAULT (unixepoch()));
CREATE TRIGGER IF NOT EXISTS hqse_admin_session_insert_guard BEFORE INSERT ON hqse_admin_sessions
WHEN NEW.created<>unixepoch() OR NEW.revoked_at IS NOT NULL OR NOT (
(NEW.role='viewer' AND EXISTS(SELECT 1 FROM hqse_admin_view_grants g WHERE g.id=NEW.grant_id AND g.role='viewer' AND g.revoked_at IS NULL AND g.expires_at>unixepoch() AND NEW.expires_at<=g.expires_at)) OR
(NEW.role='reviewer' AND EXISTS(SELECT 1 FROM hqse_lab_review_grants g WHERE g.id=NEW.grant_id AND g.revoked_at IS NULL AND g.expires_at>unixepoch() AND NEW.expires_at<=g.expires_at)) OR
(NEW.role='case_auditor' AND EXISTS(SELECT 1 FROM hqse_lab_archive_grants g WHERE g.id=NEW.grant_id AND g.role='case_auditor' AND g.revoked_at IS NULL AND g.expires_at>unixepoch() AND NEW.expires_at<=g.expires_at)))
BEGIN SELECT RAISE(ABORT,'Active role grant required'); END;
CREATE TRIGGER IF NOT EXISTS hqse_admin_session_update_guard BEFORE UPDATE ON hqse_admin_sessions
WHEN NEW.token_hash<>OLD.token_hash OR NEW.grant_id<>OLD.grant_id OR NEW.role<>OLD.role OR NEW.created<>OLD.created OR NEW.expires_at<>OLD.expires_at OR OLD.revoked_at IS NOT NULL OR NEW.revoked_at IS NULL OR NEW.revoked_at>unixepoch()
BEGIN SELECT RAISE(ABORT,'Only session revocation is permitted'); END;
CREATE TRIGGER IF NOT EXISTS hqse_admin_session_login_event AFTER INSERT ON hqse_admin_sessions
BEGIN INSERT INTO hqse_admin_session_events(session_hash,grant_id,role,kind) VALUES(NEW.token_hash,NEW.grant_id,NEW.role,'login'); END;
CREATE TRIGGER IF NOT EXISTS hqse_admin_session_logout_event AFTER UPDATE OF revoked_at ON hqse_admin_sessions
WHEN OLD.revoked_at IS NULL AND NEW.revoked_at IS NOT NULL
BEGIN INSERT INTO hqse_admin_session_events(session_hash,grant_id,role,kind) VALUES(NEW.token_hash,NEW.grant_id,NEW.role,'logout'); END;
CREATE TRIGGER IF NOT EXISTS hqse_admin_session_event_immutable_update BEFORE UPDATE ON hqse_admin_session_events
BEGIN SELECT RAISE(ABORT,'Immutable authentication audit'); END;
CREATE TRIGGER IF NOT EXISTS hqse_admin_session_event_immutable_delete BEFORE DELETE ON hqse_admin_session_events
BEGIN SELECT RAISE(ABORT,'Immutable authentication audit'); END;
CREATE TRIGGER IF NOT EXISTS hqse_lab_contract_immutable_update BEFORE UPDATE ON lab_contracts
BEGIN SELECT RAISE(ABORT,'Immutable synthetic contract'); END;
CREATE TRIGGER IF NOT EXISTS hqse_lab_acceptance_immutable_update BEFORE UPDATE ON lab_acceptances
BEGIN SELECT RAISE(ABORT,'Immutable synthetic acceptance'); END;
CREATE TRIGGER IF NOT EXISTS hqse_lab_receipt_immutable_update BEFORE UPDATE ON hqse_lab_payment_receipts
BEGIN SELECT RAISE(ABORT,'Immutable synthetic receipt'); END;
CREATE TABLE IF NOT EXISTS hqse_intake_devices (
 fingerprint TEXT PRIMARY KEY NOT NULL CHECK(length(fingerprint)=64),
 expires INTEGER NOT NULL, revoked INTEGER,
 enabled INTEGER NOT NULL DEFAULT 0 CHECK(enabled IN (0,1)), notice TEXT, approved INTEGER
);
CREATE TABLE IF NOT EXISTS hqse_intake (
 reference TEXT PRIMARY KEY NOT NULL, email TEXT NOT NULL, name TEXT NOT NULL,
 goal INTEGER NOT NULL CHECK(goal BETWEEN 0 AND 4), terms INTEGER NOT NULL CHECK(terms BETWEEN 1 AND 24),
 availability TEXT NOT NULL, education TEXT NOT NULL, channel TEXT NOT NULL, phone TEXT NOT NULL,
 notice TEXT NOT NULL, created INTEGER NOT NULL DEFAULT (unixepoch()), updated INTEGER NOT NULL DEFAULT (unixepoch()),
 stage INTEGER NOT NULL DEFAULT 0 CHECK(stage BETWEEN 0 AND 5), revision INTEGER NOT NULL DEFAULT 1,
 history TEXT NOT NULL DEFAULT '[]'
);
CREATE INDEX IF NOT EXISTS hqse_intake_expiry ON hqse_intake(created);
CREATE TABLE IF NOT EXISTS hqse_intake_counts(day TEXT NOT NULL,kind TEXT NOT NULL CHECK(kind IN ('view','case','offer','start')),n INTEGER NOT NULL DEFAULT 1,PRIMARY KEY(day,kind));
ALTER TABLE hqse_intake ADD COLUMN plan_supplied INTEGER NOT NULL DEFAULT 1 CHECK(plan_supplied IN (0,1));
