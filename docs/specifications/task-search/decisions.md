# Task search: decisions

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-04.
Record: implemented-feature decisions.

## Selected feature tradeoffs

### FD-01
Discover whether matching occurs on the server or in the browser before editing
it.

### FD-02
Keep a search query distinct from an editable task title.

### FD-03
Do not add relevance ranking or remote indexing.

## Topic-specific analysis

### Decisions perspective 1
The actual matching owner was kept authoritative rather than duplicating filtering
on both sides for convenience. Duplicate normalization rules can make the same
query produce different results depending on how data arrived.

### Decisions perspective 2
Search remained composable with other filters because each answers a different
membership question. A combined predicate must preserve the current logical
relationship instead of using the most recently changed control as a replacement.

### Decisions perspective 3
No external indexing dependency was justified by the workshop collection. A
demonstrated local performance issue would require measurement before changing
that architectural tradeoff.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
