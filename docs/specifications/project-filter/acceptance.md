# Task project filtering: acceptance

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-05.
Record: implemented-feature acceptance.

## Canonical scenario ledger

These examples define expected observations, not historical test passes.

### AC-01
Tasks for a different project are excluded.

### AC-02
Renaming project-001 does not clear the intended filter relationship.

### AC-03
Two projects with similar names do not merge their tasks.

### AC-04
Clearing the project filter retains the active status condition.

### AC-05
Archived-project treatment follows existing selector policy.

## Fixture discrimination

Public operation: `GET /api/tasks?projectId=...`.

## Topic-specific analysis

### Acceptance perspective 1
Select project-001 while a contrasting project has a similar name. Confirm
membership by task identity and relationship, not just by a repeated project label
in the row.

### Acceptance perspective 2
Rename the selected project and verify that the selection still represents the
same identifier. Include a task in the other project so accidental reset-to-all is
detectable.

### Acceptance perspective 3
Clear only the project selection under an active status condition. The restored
collection should broaden project membership while preserving the selected
progress subset.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
