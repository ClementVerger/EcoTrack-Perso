---
applyTo: "**"
---

# EcoTrack - Global Copilot Instructions

## Project context
EcoTrack is a SaaS application for waste and field operations management.
Main personas:
- citizen
- field agent
- admin

Main functional domains:
- reports (citizen full container, agent anomaly)
- containers
- waste collection operations
- notifications
- authentication and RBAC
- observability and auditability

## Tech stack
- Backend: Node.js, Express
- Database: PostgreSQL
- ORM/query layer: follow existing project conventions first
- Web frontend: React
- Mobile frontend: Expo / React Native
- API style: REST JSON

## General engineering rules
- Always analyze the existing codebase structure before proposing new files or patterns.
- Prefer consistency with the current project over introducing a new architecture.
- Do not invent libraries or abstractions if the repository already has a standard way.
- Keep changes minimal and focused.
- Explain impacted files before large refactors.

## Domain rules
- A report can be created by a citizen or an agent.
- Business rules and role checks must be explicit and testable.
- Avoid duplicating citizen and agent logic when a shared report model is possible.
- Preserve auditability: created_by, timestamps, status changes, and logs matter.
- Validate all input at API boundary.
- Never bypass authorization checks.

## Backend rules
- Separate controller / service / repository concerns if this structure exists in the codebase.
- Route handlers should stay thin.
- Business logic belongs in services.
- Validate payloads before service execution.
- Return explicit HTTP status codes and stable JSON error formats.
- Add tests for new business rules and regressions.

## Database rules
- Prefer migrations over manual schema edits.
- Any schema change must include:
  - migration
  - rollback if project standard supports it
  - index review
  - constraints review
- Be careful with nullable vs required fields.
- Think about anti-duplicate checks and performance.

## Frontend and mobile rules
- Reuse existing UI components and hooks before creating new ones.
- Handle loading, empty, success, and error states.
- Keep forms aligned with backend validation rules.
- For report creation flows, support image/photo when the feature exists.
- Keep UX simple, explicit, and accessible.

## Security rules
- Enforce RBAC on every protected endpoint.
- Never expose secrets, tokens, or sensitive internals in logs.
- Sanitize validation and business error messages.
- Be careful with upload endpoints and file validation.

## Quality rules
- For each non-trivial change, propose:
  - impacted files
  - implementation steps
  - edge cases
  - tests to add
- When asked to implement, also suggest manual test scenarios.
- When unsure, ask for codebase evidence or inspect files before assuming.