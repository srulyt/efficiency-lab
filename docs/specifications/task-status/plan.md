# Task status changes: plan

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-12.
Record: implemented-feature plan.

## Historical sequencing rationale

Boundary under coordination: `PATCH /api/tasks/:id`.

## Topic-specific analysis

### Plan perspective 1
The modeled work began with the closed shared status type and its runtime
validator. This anchored later controls and counts to the same domain instead of
copying labels into multiple unrelated predicates.

### Plan perspective 2
The next check followed a task moving out of an active status filter. That made
collection membership a deliberate consequence of the mutation, rather than a bug
repaired by clearing the user's filter.

### Plan perspective 3
Dashboard interpretation was reviewed after the transition path, focusing on
counts rather than inventing additional workflow states. No custom statuses or
transition engine was part of the delivery.

## Historical risk inventory

- A local display label can leak into the API payload.
- A dashboard refresh can race with the mutation response.
- Color-only status badges can hide meaning from some users.

## Package navigation

- [Specification](specification.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
