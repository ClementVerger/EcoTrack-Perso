---
applyTo: "backend/**/*.{js,ts}"
---

# Backend API instructions

- Follow the existing Express route/controller/service structure.
- Keep controllers thin.
- Validate request body, params, and query before business logic.
- Use explicit HTTP status codes.
- Keep error payloads stable and machine-readable.
- Reuse existing auth and RBAC middlewares.
- For report-related endpoints, verify role constraints and business invariants.
- Add or update tests when endpoint behavior changes.