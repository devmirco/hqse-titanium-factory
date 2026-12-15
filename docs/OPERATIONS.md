# Authorized release and recovery

The canonical deployment is the existing Worker, D1 database and repository.
No new Worker, database, schedule, paid service or campaign is required.
`release.json` records the public source SHA-256, current private parent hash and
expected hydrated source hash. Actual hydration values, original documents,
database exports and authorization material are kept in private storage.

## Cumulative release

1. Recover the current task/evidence registry, exact main commit, deployed source,
   bindings, settings and Cron schedules. Preserve the 130 IDs and dependencies.
2. Prepare and test independent work outside the shared mutation mutex.
3. Claim only available tasks conditionally; acquire the existing D1 mutation
   mutex without stealing an occupied lock. Record the run and private checkpoint.
4. Create one atomic Git commit based on the verified main commit, update the ref
   with an expected-parent lease, then release the mutex.
5. Require a successful CI verification job for that exact commit. An unrelated
   run, old green commit or red verification job does not authorize deployment.
6. Reacquire the mutex. Recheck the live parent hash, exact GitHub head, settings,
   bindings, schedules and closed commercial gate. Preserve both source snapshots.
7. Apply only the reviewed additive migration and deploy the reviewed hydrated
   source through the authorized Cloudflare connection. Retain all bindings and
   secrets, compatibility settings, scheduled handler and existing Cron schedules.
8. Verify deployed source bytes/hash, active deployment, HTTPS health and exact
   release marker. Complete the existing CI live smoke gate and private positive
   administrative tests; revoke every temporary test grant immediately afterwards.
9. Record authentic evidence, close only criteria-complete tasks whose canonical
   dependencies are verified, recompute the cascade, and release owned claims and
   mutex. Gate 120 always requires the separate indispensable approvals.

## Backup, restore and rollback

Obtain a protected native D1 export using its consistent Time Travel bookmark.
Keep the SQL, source snapshots, manifest and checksums private. Import into an
isolated local SQLite database. Compare table counts and deterministic row
fingerprints, run integrity and foreign-key checks, and exercise the matching
Worker snapshot against the restored data. Test the previous compatible Worker
snapshot and then the current snapshot in that isolated environment. Never
restore or overwrite canonical D1 as a test.

For an actual authorized rollback, acquire the mutation mutex, verify the live
parent, select a hash-verified source snapshot compatible with the current
schema, preserve bindings/secrets/Cron and run the same CI and live checks.
Additive schema migration is not destructively reversed. Record the resulting
deployment and release the owned mutex. Do not equate an offline drill with a
performed production rollback.

## Private and commercial boundaries

Keep original files immutable; record SHA-256 before/after any copy. Never put
private configuration, legal/financial source documents, original dossier bytes
or credentials in GitHub or public workflow logs. Archive updates require
verified current parents, permissions and resumable pagination. Marketing
packages remain private and require separate authorization for manual publication.
The price, capacity and other commercial constants remain frozen; no real
enrollment, payment, contract signing or email delivery is enabled by release.
