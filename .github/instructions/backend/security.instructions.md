---
applyTo: "backend/**/*.{js,ts}"
---

# Security instructions

- Do not bypass auth or RBAC checks.
- Never log tokens, passwords, secrets, or sensitive payloads.
- Validate and sanitize upload inputs.
- Prefer deny-by-default logic for protected routes.
- Consider abuse cases for public or citizen-facing endpoints.
- Mention rate limiting when relevant.