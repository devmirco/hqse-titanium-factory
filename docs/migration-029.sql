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
