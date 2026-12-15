# HQSE API — staging 0.29.0-hyperdrive

This reference describes the existing Worker. The commercial gate remains closed.
All prices are integer euro cents: total 499700, initial payment 49700, balance
450000, 1–24 installments. The cohort has capacity 30. Public training information
does not certify accreditation, admission, professional qualification or income.

## Request contract

All API responses use `Cache-Control: no-store`. API methods are allowlisted.
POST requests require the exact same `Origin`, a supported content type and a
bounded body. Cross-site requests, duplicate query keys and URL credentials are
rejected. JSON requests require an object with each route's allowed fields.
Errors use a JSON `error` field. Common statuses are 400, 401, 403, 404, 405, 409,
413, 415, 429 and 503. Rate-limited responses provide `Retry-After: 60`.

The anonymous session cookie is Secure, HttpOnly and SameSite=Strict. Session
records expire after seven days of inactivity. Public request bodies accept only
synthetic, allowlisted answers. Identity and email delivery are not activated.

## Public information and orientation

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/health` | Version, release marker, capacity and closed commercial gate |
| GET | `/api/availability` | Cohort availability without identifying records |
| GET | `/api/turbo/catalog` | Seven paths and 300 nominal hours with prerequisites |
| GET | `/api/turbo/faq` | Existing frequently asked questions |
| GET | `/api/turbo/pricing?n=N` | Exact installment arithmetic for N=1…24 |
| GET | `/api/turbo/schedule?n=N&firstMonth=YYYY-MM` | Installment dates on the fifth day |
| POST | `/api/start` | Start or resume a synthetic session; body `{}` |
| POST | `/api/answer` | Save an allowlisted `key` and `value` |
| GET | `/api/profile` | Completed orientation for the current session |
| GET | `/api/turbo/offer-preview` | Session-scoped informational web offer |
| POST | `/api/delete` | Delete the current synthetic session and its dependent records |

## Synthetic candidate and document workflows

| Prefix | GET operations | POST operations |
| --- | --- | --- |
| `/api/lab/application/` | `status` | `submit`, `withdraw` |
| `/api/lab/reservation/` | `status` | `hold`, `release` |
| `/api/lab/relationship/` | `status` | `request`, `verify`, `consent`, `cancel`, `refresh` |
| `/api/lab/masterclass/` | `status` | `register`, `cancel` |
| `/api/lab/case/` | `list`, `status` | `draft`, `accept`, `copy` |
| `/api/lab/payment/` | `status`, `fixture` | `create`, `receipt`, `simulate` |

The synthetic contract draft/accept routes `/api/lab/draft` and `/api/lab/accept`
remain available. `/api/lab/onboarding` and `/api/lab/progress` return only the
current session's state. No synthetic acceptance, receipt, reservation, email
preview or masterclass registration creates a real legal or commercial action.

`GET /api/reader/state?kind=demo`, `GET /api/reader/demo.pdf` and
`POST /api/reader/bookmark` support the 79-page generated reader fixture.
`GET /api/document/dossier` requires the existing original-document authorization.
`POST /api/document-upload/dossier` retains its existing restricted one-use grant
and integrity controls. Original documents and their hashes remain private.
No public route grants itself document authorization.

## Administration

`POST /api/admin/auth/login` takes exactly `role` and a temporary authorized
`token` in the JSON body. Tokens are never accepted in query strings.
`GET /api/admin/auth/status` reads the current session; `POST
/api/admin/auth/logout` accepts `{}` and revokes it. Login exchanges a private
limited grant for a `__Host-hqse_admin` cookie: Secure, HttpOnly, SameSite=Strict,
Path=/, no Domain. Sessions last at most 900 seconds and never outlive their
parent grant. Reauthentication revokes the prior cookie. Grant revocation
invalidates dependent sessions. Only hashes are persisted; audit events are
immutable. The UI clears the input key after login.

| Role | Authorized routes | Scope |
| --- | --- | --- |
| `viewer` | GET `/api/admin/summary` | Aggregate read-only dashboard |
| `reviewer` | GET `/api/admin/review/queue`; POST `/api/admin/review/transition` | Revision-checked synthetic candidate review |
| `case_auditor` | GET `/api/admin/archive/list`, `/case`, `/receipt` | Read-only synthetic case archive |

The three roles remain separate. Existing private Bearer grants are retained for
the corresponding protected API. Missing, invalid, expired or revoked grants
fail closed. No public endpoint issues an administrative grant. Permanent
operational identity and real-data approval remain external decisions.

## Validation and release

`node --test tests/*.test.mjs` exercises the Worker against the canonical SQLite
schema, including all 24 plans, authenticated roles, concurrency, immutable
records, retry and isolation. `python3 tests/schema_test.py` checks schema
constraints. `node tests/browser-runtime.mjs` uses an existing local Chrome or
Chromium installation and synthetic data; it installs no package. The existing
GitHub workflow runs these gates and verifies the exact deployed release marker
before its live smoke test. Production credentials never enter CI or this repo.
