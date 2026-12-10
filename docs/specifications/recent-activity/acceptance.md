# Recent activity: acceptance

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-09.
Record: implemented-feature acceptance.

## Canonical scenario ledger

These examples define expected observations, not historical test passes.

### AC-01
Displayed entries follow the implemented chronological policy.

### AC-02
Task title snapshots render as text rather than markup.

### AC-03
A repeated render does not create a new persisted activity entry.

### AC-04
Deleted task presentation follows the current retained-information policy.

### AC-05
An empty timeline is distinct from a failed dashboard request.

## Fixture discrimination

Public operation: `GET /api/dashboard`.

## Topic-specific analysis

### Acceptance perspective 1
Perform one supported mutation and inspect the resulting timeline through the
established dashboard field. Record the discovered entry shape instead of
asserting an imagined event schema.

### Acceptance perspective 2
Render or revisit the activity view without changing data. It should not create a
second persisted event merely because a component mounted.

### Acceptance perspective 3
Inspect an entry related to a renamed project or deleted task using current
policy. The evidence should explain retained meaning rather than assuming every
entry can join to a live record forever.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
