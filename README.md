# SecurePAY

![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
![GitHub issues](https://img.shields.io/github/issues/hurrainjhl/SecurePAY)

## CY-351 Web Application Security Project

SecurePAY is a digital wallet and peer-to-peer payment platform developed as a
complex computing project for **CY-351: Web Application Security** at the
National Cyber Security Academy (Fall 2026).

The project applies the complete application security lifecycle:

**Build → Exploit → Harden → Defend**

> [!WARNING]
> This application is intentionally insecure for controlled educational use.
> Do not deploy it to a public server or use real credentials or personal data.
> Run and test it only in an isolated local laboratory environment.

## Project Team

| Name | Registration |
|---|---:|
| Marryum Afzaal | 233100 |
| Hoor-ul-Ein Soomro | 231315 |

## Project Goals

- Model a realistic fintech application with common payment workflows.
- Demonstrate and document exploitable web application vulnerabilities.
- Apply industry-standard mitigations and verify that attacks are blocked.
- Demonstrate a complete attack chain and defensive remediation.
- Produce evidence-based security documentation for each project phase.

## System Overview

SecurePAY represents a peer-to-peer financial service with the following roles:

- **Customer:** Manages a wallet, initiates transfers, and submits KYC documents.
- **Merchant:** Creates payment requests and participates in payment workflows.
- **Auditor:** Reviews activity and security records.
- **Admin:** Manages users, accounts, freezes, and platform operations.

Core modules include authentication and identity, wallet management,
peer-to-peer transfers, merchant operations, administrative controls,
audit logging, and KYC file handling.

## Planned Architecture

| Component | Technology |
|---|---|
| Backend | Node.js 20 and Express 4 |
| Frontend | React 18 and Vite |
| Database | PostgreSQL 16 |
| Authentication | JWT access and refresh tokens with bcrypt |
| File uploads | Multer |
| Deployment | Docker Compose |
| Source control | Git and GitHub |

## Repository Status

The current `main` branch contains the project documentation and scope materials.
It does not yet contain the application source code.

| Branch | Intended purpose |
|---|---|
| `main` | Project documentation and README |
| `vulnerable` | Intentionally vulnerable implementation |
| `hardened` | Mitigated implementation |

The `vulnerable` and `hardened` implementations are planned project branches and
are not present in the repository at this stage.

## Security Exercise Scope

The project defines 12 deliberately introduced findings across authentication,
access control, injection, browser security, file handling, and business logic.

| ID | Category | Scenario |
|---|---|---|
| F1 | Authentication/session | Weak JWT secret and missing algorithm validation |
| F2 | Broken access control | Horizontal account access through an IDOR |
| F3 | Broken access control | Missing authorization on admin user operations |
| F4 | Broken access control | Transfer initiator can approve their own request |
| F5 | Injection | SQL injection in transaction filtering |
| F6 | Cross-site scripting | Stored XSS in merchant payment-request notes |
| F7 | Cross-site request forgery | Missing CSRF protection on administrative actions |
| F8 | CORS | Overly permissive origin policy with credentials |
| F9 | File upload | Unrestricted KYC upload and path traversal risk |
| F10 | Business logic | Negative transfers and double-approval races |
| F11 | API-specific vulnerability | Mass assignment of the `role` field |
| F12 | API-specific vulnerability | Missing authentication and transfer rate limiting |
| CHAIN | Multi-step attack | F11 → F3 → F7 demonstrating full system compromise |

## Project Documents

- [Phase 0 — Scope Pack](./docs/phase0-scope-pack.pdf)
- [Phase 1 Report](./docs/PHASE%201.pdf)
- [Phase 2 Report](./docs/PHASE2.pdf)
- [Phase 3 Report](./docs/Phase%203.pdf)

## Ethics and Originality

All testing is conducted exclusively against isolated local instances. The project
uses fictitious data and does not test third-party production systems.

SecurePAY is original work created for this course and is not based on DVWA,
OWASP Juice Shop, WebGoat, Mutillidae, bWAPP, or another public
intentionally vulnerable application.

## Community

- [Contributing guidelines](./CONTRIBUTING.md)
- [Contributors](./CONTRIBUTORS.md)
- [Code of conduct](./CODE_OF_CONDUCT.md)
- [Security policy](./SECURITY.md)
