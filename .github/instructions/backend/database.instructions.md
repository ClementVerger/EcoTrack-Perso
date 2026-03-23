---
applyTo: "**/*{migration,model,repository,sql}*.{js,ts,sql}"
---

# Database instructions

- Prefer migrations over direct schema changes.
- Review indexes and constraints for every schema change.
- Think about nullability, uniqueness, and foreign keys.
- Be careful with shared report model evolution.
- Avoid destructive schema changes unless explicitly requested.
- Consider anti-duplicate checks and query performance.