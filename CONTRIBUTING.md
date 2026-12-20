# Contributing to SecurePAY

Thank you for helping improve SecurePAY.

## Development environment

The repository currently contains project documentation and design materials.
When implementation branches are present, use Node.js 20, Docker Compose,
PostgreSQL 16, React 18, and Vite as described in the README.

Before contributing, create an issue or confirm that an existing issue covers
the proposed change. Keep changes focused and describe the testing performed.

## Working with security findings

The intentionally vulnerable implementation must remain isolated from public or
production systems. Never use real credentials or personal data in tests.

- Reproduce vulnerabilities only against local laboratory instances.
- Do not add real secrets, credentials, tokens, personal data, or database dumps.
- Keep remediation evidence and vulnerable examples in clearly labeled branches.
- Report security concerns privately through GitHub Security Advisories.

## Pull requests

1. Create a feature branch from `main`.
2. Make focused changes and keep PDF sources in their original format.
3. Update the README or relevant project document when behavior or scope changes.
4. Use a clear commit and PR title.
5. Complete the pull request checklist and request review.
