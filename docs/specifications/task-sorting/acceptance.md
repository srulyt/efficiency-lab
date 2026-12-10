# Task sorting: acceptance

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-07.
Record: implemented-feature acceptance.

## Canonical scenario ledger

These examples define expected observations, not historical test passes.

### AC-01
Sorting preserves task identity and row actions.

### AC-02
The input array is not unexpectedly mutated for another view.

### AC-03
Missing due dates follow the implemented ordering policy.

### AC-04
A priority sort uses domain rank rather than alphabetic labels.

### AC-05
A saved task repositions according to the active sort.

## Fixture discrimination

Public operation: `GET /api/tasks?sort=...&order=...`.

## Topic-specific analysis

### Acceptance perspective 1
Choose records with a known ordering under one actual supported sort. Record the
discovered policy rather than writing expectations from a label alone.

### Acceptance perspective 2
Open or invoke an action on a task after changing order and assert the target
identifier. A row can look correct while its event closure still points to a
different position.

### Acceptance perspective 3
Compare another consumer's view of the same source array where such sharing
exists. Sorting in place may satisfy the current list while silently changing a
dashboard or subsequent default order.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
