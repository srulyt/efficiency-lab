# Dashboard statistics: decisions

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-08.
Record: implemented-feature decisions.

## Selected feature tradeoffs

### FD-01
Keep aggregate meaning independent from whichever list filter happens to be active
unless explicitly specified.

### FD-02
Derive related counts from a coherent data snapshot.

### FD-03
Do not introduce charts, export, or reporting services.

## Topic-specific analysis

### Decisions perspective 1
The raw projection was retained because the caller consumes named summary facts,
not a single mutable dashboard resource. This is an explicit exception to
project/task envelope conventions.

### Decisions perspective 2
Count predicates were treated as domain interpretations that must agree with
status and due-date meaning. A component should not independently maintain a
second mutable definition of overdue.

### Decisions perspective 3
The workshop did not add an analytics platform to produce six fields. A new
performance concern would need measured evidence before justifying infrastructure
beyond native SQLite and the existing backend.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
