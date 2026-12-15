# HQSE API — staging 0.29.0-cascade

This reference describes the existing Worker. The commercial gate remains closed.
All prices are integer euro cents: total 499700, initial payment 49700, balance
450000, 1–24 installments. The cohort has capacity 30. Public training information
does not certify accreditation, admission, professional qualification or income.

## Request contract

All API responses use `Cache-Control: no-store`. API methods are allowlisted.
POST requests require the exact same `Origin`, a supported content type and a
bounded body. Limits are enforced on the byte stream, independently of
`Content-Length`. Cross-site requests, duplicate query keys, malformed JSON and
URL credentials are rejected. JSON requests require an object and undergo
route-specific field validation. Errors use a JSON `error` field. Rate-limited
responses provide `Retry-After: 60`. The authoritative route/method allowlist is
`CASCADE_API_METHODS` in `src/worker.mjs`; legacy strings in older implementation
layers do not by themselves make a route publicly available.

The anonymous session cookie is Secure, HttpOnly and SameSite=Strict. Session
records expire after seven days of inactivity. Public request bodies accept only
synthetic, allowlisted answers. Identity and email delivery are not activated.

## Public information and orientation

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/health` | Version, release marker, capacity and closed commercial gate |
| GET | `/api/availability` | Cohort availability without identifying records |
| GET | `/api/turbo/catalog` | Seven paths and 300 nominal hours with prerequisites |
| GET | `/api/turbo/faq` | 100 existing frequently asked questions |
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
remain available. Compatibility endpoints `POST /api/complete` and
`POST /api/contract-preview` retain their existing session and workflow gates.
`/api/lab/onboarding` and `/api/lab/progress` are GET endpoints that return only the
current session's state. No synthetic acceptance, receipt, reservation, email
preview or masterclass registration creates a real legal or commercial action.
Reservation holds are atomic, limited to 30 and expire after 15 minutes. Contract
cases preserve an individual version/hash and separate acknowledgments.
Relationship preferences separate the orientation request from voluntary
opt-in/revocation; previews are not email deliveries. Masterclass materials and
synthetic registration do not establish an actual event or replay.

`GET /api/reader/state?kind=demo`, `GET /api/reader/demo.pdf` and
`POST /api/reader/bookmark` support the 79-page generated reader fixture.
`GET /api/document-status`, `GET /api/document/dossier` and `POST /api/review`
retain their individual original-document authorization and workflow controls.
The acknowledgement route does not authorize access by itself.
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
immutable. The UI clears the input key after login. Tokens and keys are never
returned in JSON or placed in query strings, browser storage, logs or artifacts.

| Method and path | Request body | Response |
| --- | --- | --- |
| POST `/api/admin/auth/login` | Exactly `role` and `token` | Role, scope and expiry; the cookie is returned only through `Set-Cookie` |
| GET `/api/admin/auth/status` | None | 200 with role/expiry, or 401 without a valid session |
| POST `/api/admin/auth/logout` | `{}` | Server-side revocation and cookie expiry; safe to repeat |

Logout must be confirmed by the server. If the connection fails, retry logout;
closing the tab alone does not revoke the server session.

| Role | Authorized routes | Scope |
| --- | --- | --- |
| `viewer` | GET `/api/admin/summary` | Aggregate read-only dashboard |
| `reviewer` | GET `/api/admin/review/queue`; POST `/api/admin/review/transition` | Revision-checked synthetic candidate review |
| `case_auditor` | GET `/api/admin/archive/list`, `/case`, `/receipt` | Read-only synthetic case archive |

The three roles remain separate. Existing private Bearer grants are retained for
the corresponding protected API. Missing, invalid, expired or revoked grants
fail closed. No public endpoint issues an administrative grant. Permanent
operational identity and real-data approval remain external decisions. The
summary separates retained test and commercial counts; it is not accounting for
revenue, costs or margins. The admin pages are `/admin`, `/admin/candidature` and
`/admin/fascicoli`, respectively.

## Response statuses

| Status | Meaning |
| --- | --- |
| 200 | Operation completed |
| 400 | Invalid body, query or fields |
| 401 | Missing, invalid, expired or revoked session/authorization |
| 403 | Forbidden origin or operation |
| 404 | Unknown route or unavailable resource |
| 405 | Method not permitted |
| 409 | State or revision conflict |
| 413 | Body exceeds the permitted byte limit |
| 414 | Query exceeds the permitted URL limit |
| 415 | Unsupported content type |
| 429 | Request budget exhausted; respect `Retry-After` |
| 431 | Cookie header exceeds the permitted limit |
| 503 | Dependency temporarily unavailable; no success is claimed |

## Informational audience landing pages

`GET /per/{slug}` reuses the existing landing and orientation client with the
approved audience introduction. The compact native selector is available on the
general landing and on each variant. The eight allowed slugs are:

- `diplomati-tecnici`
- `neolaureati-e-laureati`
- `dipendenti-e-stagionali`
- `consulenti-e-professionisti`
- `operatori-hse`
- `formatori`
- `imprenditori`
- `persone-in-transizione`

These pages do not access private storage, create a session on navigation, or
collect identity. The existing programme, price, prerequisites and closed
commercial gate apply to every audience. Unknown slugs return 404; methods other
than GET return 405. Standard `utm_source`, `utm_medium`, `utm_campaign`,
`utm_content` and `utm_term` tags are accepted with bounded values, without
reflection or persistence. Duplicate or unrecognized parameters return 400.

## Validation and release

`node --test tests/*.test.mjs` exercises the Worker against the canonical SQLite
schema, including all 24 plans, authenticated roles, concurrency, immutable
records, retry and isolation. `python3 tests/schema_test.py` checks schema
constraints. `tests/integration-runtime.test.mjs` runs the Worker against the
canonical SQL; `tests/admin-session-runtime.test.mjs` specifically covers scoped
cookies, expiry, rotation, revocation and authorization failures.

The existing GitHub workflow prepares its pinned Playwright/axe test dependencies
and uses its local Chrome installation for `tests/browser-integration.mjs`,
`tests/browser-journeys.mjs` and `tests/browser-accessibility.mjs`. These browser
checks use synthetic data. The live gate waits for the exact deployed release
marker before running `tests/live-smoke.mjs`. Production credentials never enter
CI or this repo. Passing these tests does not certify external providers,
accreditation, contract legality or actual training delivery.

Release and recovery procedures are documented in [OPERATIONS.md](OPERATIONS.md).
Candidate and administrator instructions are in
[user-admin-guide.md](user-admin-guide.md).

