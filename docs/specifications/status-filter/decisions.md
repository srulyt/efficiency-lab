# Task status filtering: decisions

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-04.
Record: implemented-feature decisions.

## Selected feature tradeoffs

### FD-01
Keep filter state separate from persisted task state.

### FD-02
Resolve completed-visibility precedence from current behavior and requirements.

### FD-03
Do not encode display labels as filter predicates.

## Topic-specific analysis

### Decisions perspective 1
Filter values reuse the domain enum instead of serializing display text. This
prevents a readable label change from becoming a data-selection regression.

### Decisions perspective 2
Status selection remains independent from task editing state. Reusing the same
state slot for both may be concise but couples a read control to a write proposal.

### Decisions perspective 3
Selective reset was preferred over clearing the entire filter object. The tradeoff
is slightly more deliberate state updates in exchange for preserving the user's
unrelated view intent.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
