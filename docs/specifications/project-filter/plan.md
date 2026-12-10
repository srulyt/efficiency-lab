# Task project filtering: plan

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-05.
Record: implemented-feature plan.

## Historical sequencing rationale

Boundary under coordination: `GET /api/tasks?projectId=...`.

## Topic-specific analysis

### Plan perspective 1
The modeled fixture included two similarly named projects with different
identifiers and tasks. This made label-based selection errors visible without
relying on unusually large data.

### Plan perspective 2
A rename was then applied while the first project remained selected. The intended
subset stayed tied to identity while its visible label changed through the project
source.

### Plan perspective 3
The plan treated archival interaction as a consumer-policy check rather than a
reason to add new lifecycle endpoints. That kept filtering within its read-only
responsibility.

## Historical risk inventory

- A selector keyed by label can break after a rename.
- A stale selected identifier can produce a confusing empty state.
- An inner join can hide tasks for archived but preserved projects.

## Package navigation

- [Specification](specification.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
