# Task project filtering: decisions

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-05.
Record: implemented-feature decisions.

## Selected feature tradeoffs

### FD-01
Store the selected project identifier rather than its label.

### FD-02
Separate unavailable selector options from deleted data assumptions.

### FD-03
Do not add cross-project transfer behavior while repairing a filter.

## Topic-specific analysis

### Decisions perspective 1
The selected value is the project identifier because names are editable. This
avoids having to migrate local filter state whenever a label changes.

### Decisions perspective 2
Task reassignment was excluded from filter controls even though both involve a
project selector. Shared visual primitives do not imply shared mutation semantics.

### Decisions perspective 3
A stale selected identifier is handled as a view-state question using current
product behavior, not automatically repaired by choosing the first available
project and silently changing the user's subset.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
