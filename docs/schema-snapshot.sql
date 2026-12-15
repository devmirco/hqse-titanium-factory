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

CREATE TABLE hqse_drive_move_log (run_id TEXT NOT NULL,file_id TEXT NOT NULL,name TEXT NOT NULL,old_parent TEXT NOT NULL,new_parent TEXT NOT NULL,sha TEXT,size TEXT,reason TEXT NOT NULL,status TEXT NOT NULL,created TEXT DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(run_id,file_id));

CREATE TABLE hqse_factory_config(key TEXT PRIMARY KEY,value TEXT NOT NULL,updated TEXT DEFAULT CURRENT_TIMESTAMP);

CREATE TABLE hqse_factory_cron(scheduled_ms INTEGER NOT NULL,cron TEXT NOT NULL,source TEXT NOT NULL CHECK(source IN ('cron','probe')),created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,task_total INTEGER NOT NULL,verified INTEGER NOT NULL,blocked INTEGER NOT NULL,failed INTEGER NOT NULL,pending INTEGER NOT NULL,claimed INTEGER NOT NULL,missing_evidence INTEGER NOT NULL,invalid_deps INTEGER NOT NULL,stale_lock INTEGER NOT NULL,capacity INTEGER NOT NULL,enrollments INTEGER NOT NULL,cohort_active INTEGER NOT NULL,pending_email INTEGER NOT NULL,PRIMARY KEY(scheduled_ms,cron,source));

CREATE TABLE hqse_factory_repo_files(path TEXT PRIMARY KEY,content TEXT NOT NULL,sha TEXT NOT NULL,created TEXT DEFAULT CURRENT_TIMESTAMP);

CREATE TABLE hqse_factory_source_snapshots(sha TEXT PRIMARY KEY,source TEXT NOT NULL,version TEXT NOT NULL,created TEXT DEFAULT CURRENT_TIMESTAMP);

CREATE TABLE hqse_lab_payment_cases(session_id TEXT NOT NULL,contract_sha TEXT NOT NULL,reference TEXT NOT NULL UNIQUE,installments INTEGER NOT NULL CHECK(installments BETWEEN 1 AND 24),status TEXT NOT NULL DEFAULT 'created' CHECK(status IN ('created','receipt_received','simulated_confirmed')),created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,simulated TEXT,PRIMARY KEY(session_id,contract_sha),FOREIGN KEY(session_id,contract_sha) REFERENCES lab_contracts(session_id,sha) ON DELETE CASCADE);

CREATE TABLE hqse_lab_payment_events(session_id TEXT NOT NULL,contract_sha TEXT NOT NULL,kind TEXT NOT NULL CHECK(kind IN ('created','receipt_received','simulated_confirmed')),created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(session_id,contract_sha,kind),FOREIGN KEY(session_id,contract_sha) REFERENCES hqse_lab_payment_cases(session_id,contract_sha) ON DELETE CASCADE);

CREATE TABLE hqse_lab_payment_receipts(session_id TEXT NOT NULL,contract_sha TEXT NOT NULL,sha TEXT NOT NULL,bytes BLOB NOT NULL CHECK(length(bytes)<=8192),created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(session_id,contract_sha),FOREIGN KEY(session_id,contract_sha) REFERENCES hqse_lab_payment_cases(session_id,contract_sha) ON DELETE CASCADE);

CREATE TABLE hqse_swarm_mutex(name TEXT PRIMARY KEY,holder TEXT,acquired TEXT);

CREATE TABLE hqse_swarm_runs(run_id TEXT PRIMARY KEY,worker TEXT NOT NULL,started TEXT DEFAULT CURRENT_TIMESTAMP,finished TEXT,status TEXT NOT NULL,base_hash TEXT,result_hash TEXT,checkpoint TEXT);

CREATE TABLE hqse_swarm_tasks(id INTEGER PRIMARY KEY,phase TEXT NOT NULL,preferred_worker TEXT NOT NULL,task TEXT NOT NULL,deps TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','claimed','verified','blocked','failed')),holder TEXT,evidence TEXT,blocker TEXT,updated TEXT DEFAULT CURRENT_TIMESTAMP);

CREATE TABLE lab_acceptances(session_id TEXT NOT NULL,sha TEXT NOT NULL,accepted_at TEXT NOT NULL,identity TEXT NOT NULL,kind TEXT NOT NULL,PRIMARY KEY(session_id,sha),FOREIGN KEY(session_id,sha) REFERENCES lab_contracts(session_id,sha) ON DELETE CASCADE);

CREATE TABLE lab_contracts(session_id TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,sha TEXT NOT NULL,body TEXT NOT NULL,installments INTEGER NOT NULL CHECK(installments BETWEEN 1 AND 24),PRIMARY KEY(session_id,sha));

CREATE TABLE payment_receipts (session_id TEXT PRIMARY KEY REFERENCES payment_requests(session_id) ON DELETE CASCADE, mime TEXT NOT NULL, bytes BLOB NOT NULL, sha TEXT NOT NULL, uploaded TEXT DEFAULT CURRENT_TIMESTAMP);

CREATE TABLE payment_requests (session_id TEXT PRIMARY KEY REFERENCES sessions(id) ON DELETE CASCADE, installments INTEGER NOT NULL CHECK(installments BETWEEN 1 AND 36), total_cents INTEGER NOT NULL DEFAULT 499700 CHECK(total_cents=499700), deposit_cents INTEGER NOT NULL DEFAULT 49700 CHECK(deposit_cents=49700), status TEXT NOT NULL DEFAULT 'pending', created TEXT DEFAULT CURRENT_TIMESTAMP, verified TEXT);

CREATE TABLE sessions (id TEXT PRIMARY KEY, created TEXT DEFAULT CURRENT_TIMESTAMP, updated TEXT DEFAULT CURRENT_TIMESTAMP, answers TEXT NOT NULL DEFAULT '{}', stage TEXT DEFAULT 'discovery', source TEXT, test INTEGER DEFAULT 1);

CREATE TRIGGER capacity_guard BEFORE INSERT ON enrollments BEGIN SELECT CASE WHEN (SELECT active FROM cohorts WHERE id=1)!=1 OR (SELECT closes FROM cohorts WHERE id=1) IS NULL OR datetime((SELECT closes FROM cohorts WHERE id=1))<=datetime('now') OR (SELECT COUNT(*) FROM enrollments)>=(SELECT capacity FROM cohorts WHERE id=1) THEN RAISE(ABORT,'Cohort unavailable') END; END;

CREATE TRIGGER payment_plan_max24_insert BEFORE INSERT ON payment_requests WHEN NEW.installments NOT BETWEEN 1 AND 24 BEGIN SELECT RAISE(ABORT,'Maximum 24 months'); END;

CREATE TRIGGER payment_plan_max24_update BEFORE UPDATE OF installments ON payment_requests WHEN NEW.installments NOT BETWEEN 1 AND 24 BEGIN SELECT RAISE(ABORT,'Maximum 24 months'); END;
