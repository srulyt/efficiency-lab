# Project archival: plan

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-08.
Record: implemented-feature plan.

## Historical sequencing rationale

Boundary under coordination: `PATCH /api/projects/:id`.

## Topic-specific analysis

### Plan perspective 1
The synthetic delivery began by expressing archival through the existing project
PATCH contract. The first review question was whether the stored relationship
survived, not whether a button changed color or the project disappeared from one
selector.

### Plan perspective 2
After persistence meaning was established, each affected consumer was classified
as an active-choice view or a historical-reference view. This classification
prevented a single frontend filter from becoming an accidental definition of which
project records exist.

### Plan perspective 3
The modeled verification used a linked task before and after the lifecycle
transition. No destructive data cleanup was part of the sequence, and no new
project DELETE route was necessary to demonstrate the requested outcome.

## Historical risk inventory

- A frontend-only archive can reappear after reload.
- A dashboard join can accidentally exclude preserved tasks.
- Conflating a hidden project with a nonexistent project can corrupt edits.

## Package navigation

- [Specification](specification.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
