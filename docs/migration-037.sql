ALTER TABLE hqse_intake ADD COLUMN plan_supplied INTEGER NOT NULL DEFAULT 1 CHECK(plan_supplied IN (0,1));
