# Task deletion: plan

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-11.
Record: implemented-feature plan.

## Historical sequencing rationale

Boundary under coordination: `DELETE /api/tasks/:id`.

## Topic-specific analysis

### Plan perspective 1
The delivery reasoning first paired DELETE with a later collection read,
establishing actual absence. It then updated the request helper's success handling
so that a bodyless result did not become a frontend parse failure.

### Plan perspective 2
A row-targeting contrast used a reordered list before removal. This caught a
stale-index mutation that a default-order single-task fixture would not reveal.

### Plan perspective 3
Failure feedback was kept local to the attempted deletion. The plan did not reset
the collection, delete the project, or erase unrelated draft state merely because
one request failed.

## Historical risk inventory

- An unconditional JSON parser can turn successful deletion into an apparent
  failure.
- An array splice by stale index can remove the wrong row.
- A dangling focused button can leave keyboard navigation confusing.

## Package navigation

- [Specification](specification.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
