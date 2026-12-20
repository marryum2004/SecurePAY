# SecurePAY

### CY-351 Web Application Security Project — Digital Wallet & P2P Payment Platform

**Course:** CY-351 Web Application Security | Fall 2026 | NCSA
**Project Type:** Complex Computing Problem — Build → Exploit → Harden → Defend
**Team:** Marryum Afzaal (233100) · Hoor-ul-Ein Soomro (231315)
**Designated Lead:** Hoor-ul-Ein Soomro

---

This application is **deliberately insecure** for educational purposes.
It must **NEVER** be deployed to a public-facing server or used with real data.
Run only in isolated local/lab environments.

---

## Project Overview

SecurePAY is a digital wallet and peer-to-peer payment platform built as the
culminating complex computing problem for CY-351 (Web Application Security,
Fall 2026, National Cyber Security Academy).

The project demonstrates the full security lifecycle:
**Build → Exploit → Harden → Defend**

The repository separates the implementation into branches:
- **`vulnerable`** — an intentionally insecure application used to demonstrate the planned vulnerabilities.
- **`hardened`** — the remediation branch with parameterized queries and role, ownership, input, upload, CSRF, and audit-log controls.

---

## Domain & Architecture

**Domain:** Fintech / Digital Wallet & Peer-to-Peer Payment Service
**Roles:** Customer · Merchant · Auditor · Admin
**Modules:** Auth & Identity · Wallet · Transfer Workflow · Merchant Portal · Admin Console · Audit & Logging · File Upload (KYC)

---

## Technology Stack

| Layer | Technology |
|-------|------------|
| Backend | Node.js 20 + Express 4 |
| Frontend | React 18 (Vite) |
| Database | PostgreSQL 16 |
| Auth | JWT (access + refresh) + bcrypt |
| File Upload | multer |
| Containerization | Docker Compose |
| Version Control | Git + GitHub (private) |

---

## Branches

| Branch | Purpose | Status |
|--------|---------|--------|
| `main` | Scope Pack and project documentation | Active |
| `vulnerable` | Intentionally vulnerable implementation | Phase 2 |
| `hardened` | Security-remediated implementation | Phase 3 |

---

## Intentional Vulnerability Scope

| ID | Category | Planned weakness | Example location |
|----|----------|-----------------|------------------|
| V1 | Auth / session | Weak JWT handling, weak secret, or missing expiration validation | Auth module |
| V2 | Auth / session | Weak password policy and no login lockout | `POST /api/auth/login` |
| V3 | Broken access control (horizontal) | Account lookup without ownership verification | `GET /api/accounts/:id` |
| V4 | Broken access control (vertical) | Missing role/authorization check | `POST /api/admin/freeze` |
| V5 | Broken access control (context) | Initiator or other unapproved party settles a transfer out of state | Transfer approval workflow |
| V6 | Injection | SQL injection from concatenated transaction-search input | `GET /api/transactions` |
| V7 | XSS | Unsanitized transfer note or profile field rendered as raw HTML | Payment-note/profile views |
| V8 | CSRF | State-changing admin and transfer actions lack CSRF protection | Admin and transfer actions |
| V9 | CORS | Wildcard or reflected origin with credentials enabled | API CORS configuration |
| V10 | File upload | KYC upload accepts unsafe types, sizes, and filenames | `POST /api/kyc/upload` |
| V11 | Business logic | Negative amounts, insufficient-funds checks, or concurrent transfer abuse | Transfer workflow |
| V12 | API-specific | Mass assignment or missing rate limiting on sensitive endpoints | Profile update and auth/transfer APIs |

**Chained exploit:** V12 → V4 → V8. Mass assignment can elevate a role, a missing
function-level check permits admin access, and CSRF can force privileged actions
in an authenticated admin's browser.

## API Surface

| Method | Endpoint | Purpose |
|--------|----------|---------|
| `POST` | `/api/auth/register` | Create a user account |
| `POST` | `/api/auth/login` | Authenticate and issue a JWT |
| `GET` | `/api/accounts/:id` | Retrieve account details and balance |
| `POST` | `/api/transfers` | Initiate or settle a transfer |
| `POST` | `/api/transfers/:id/approve` | Approve a pending transfer |
| `GET` | `/api/transactions` | Search transaction history |
| `POST` | `/api/kyc/upload` | Upload a KYC document |
| `PUT` | `/api/users/:id` | Update profile information |
| `POST` | `/api/admin/freeze` | Freeze or unfreeze an account |
| `GET` | `/api/audit/logs` | Read audit log entries |

## Implementation Snapshot

- The `vulnerable` branch contains Node.js/Express and React/Vite applications,
  PostgreSQL configuration, KYC upload handling, and intentionally vulnerable
  routes.
- The `hardened` branch removes input-role assignment, uses parameterized SQL,
  verifies account ownership and admin roles, validates positive transfer
  amounts, restricts and renames KYC uploads, requires a CSRF token, and
  sanitizes audit-log actions.
- The PostgreSQL-backed implementations use Docker Compose on local lab
  infrastructure; they are not production-deployable applications.

---

## Phase Documents

- [Phase 0 — Scope Pack](./docs/phase0-scope-pack.pdf)

---

## Ethics & Originality

This project is the original work of the team. It is **not** based on DVWA,
OWASP Juice Shop, WebGoat, Mutillidae, bWAPP, or any similar public
intentionally-vulnerable application.

All testing is conducted **only against local instances**. No third-party
production systems are tested. All data is fictitious.

