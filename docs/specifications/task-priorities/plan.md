# Task priority editing: plan

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-01.
Record: implemented-feature plan.

## Historical sequencing rationale

Boundary under coordination: `PATCH /api/tasks/:id`.

## Topic-specific analysis

### Plan perspective 1
The modeled work identified the real priority values before building selection
options. It then followed one accepted value from editor through validation to
stored task and back to the badge.

### Plan perspective 2
A contrast between two different ranks was introduced before sorting was
considered. This prevented a lexicographic implementation from appearing correct
in a fixture where only one priority existed.

### Plan perspective 3
The review kept prioritization distinct from project grouping and scheduling. It
did not add project priorities, calculated urgency, or automatic due-date changes.

## Historical risk inventory

- Lexicographic order can disagree with the product's priority order.
- A missing select value can silently choose a different option.
- A badge color alone is not a complete priority label.

## Package navigation

- [Specification](specification.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
