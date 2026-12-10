# Task sorting: plan

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-07.
Record: implemented-feature plan.

## Historical sequencing rationale

Boundary under coordination: `GET /api/tasks?sort=...&order=...`.

## Topic-specific analysis

### Plan perspective 1
The modeled delivery began with distinct values that make order observable,
including a missing due date where relevant. It then checked that the source
collection was not unintentionally mutated for another consumer.

### Plan perspective 2
A row action was exercised after changing order. This moved verification beyond
comparator output and exposed a stale index used by editing or deletion.

### Plan perspective 3
Only after those boundaries were clear did the historical work consider preference
initialization. No additional sorting library or persistence field on every task
was necessary.

## Historical risk inventory

- Sorting in place can change a dashboard consumer's data.
- An index key can move an open editor to another task.
- An untrusted sort string must not become raw SQL.

## Package navigation

- [Specification](specification.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
