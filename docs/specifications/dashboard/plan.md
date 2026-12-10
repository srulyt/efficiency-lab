# Dashboard statistics: plan

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-08.
Record: implemented-feature plan.

## Historical sequencing rationale

Boundary under coordination: `GET /api/dashboard`.

## Topic-specific analysis

### Plan perspective 1
The modeled implementation reasoning first wrote a tiny fixture truth table for
each count. This was more discriminating than checking an all-zero object or
relying on a screenshot of cards.

### Plan perspective 2
Next, the route and caller agreed on the raw projection shape. Resource-envelope
consistency was explicitly treated as an exception rather than forcing the
dashboard through an incompatible wrapper.

### Plan perspective 3
Project grouping and recent activity were reviewed as separate projection fields.
Their presence did not justify adding charting, exports, analytics services, or a
new reporting domain.

## Historical risk inventory

- Several independent reads can disagree during a mutation.
- A stale task response can overwrite a newer count.
- A JOIN can multiply rows and inflate total.

## Package navigation

- [Specification](specification.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
