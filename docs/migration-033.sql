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
