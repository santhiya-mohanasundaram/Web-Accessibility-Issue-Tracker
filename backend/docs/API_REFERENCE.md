# REST API Reference (/api/v1)

## Authentication
- POST /auth/register — Register a new user
- POST /auth/login — Authenticate and obtain a JWT Bearer token
- POST /auth/logout — Client-side token discard response
- GET /auth/me — Fetch authenticated user profile
- PUT /auth/change-password — Update password for signed-in user
- POST /auth/forgot-password — Initiate password reset workflow
- POST /auth/reset-password — Complete password reset using token

## Core Modules
- /projects — CRUD & search for web projects
- /websites — Register, search, and filter websites by project/environment
- /audits — Manual accessibility audit lifecycle (start, complete)
- /checklists — Manual checklist evaluation results per audit
- /issues — Accessibility issue tracking with severity & status filters
- /assignments — Assign/reassign issues to developers
- /issues/{issueId}/comments & /comments/{id} — Issue discussion threads
- /verifications — Auditor/admin fix verification history
- /reports — Dashboard, severity, website, monthly audit, and manual score reports
- /notifications — User notification inbox and mark-as-read
- /rules — Read-only list of WCAG-aligned checklist rules
- /status — Lightweight API status check
