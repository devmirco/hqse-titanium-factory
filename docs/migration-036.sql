CREATE TABLE IF NOT EXISTS hqse_intake_counts(day TEXT NOT NULL,kind TEXT NOT NULL CHECK(kind IN ('view','case','offer','start')),n INTEGER NOT NULL DEFAULT 1,PRIMARY KEY(day,kind));
