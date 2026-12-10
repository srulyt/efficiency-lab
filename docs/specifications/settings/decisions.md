# Workspace settings: decisions

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-10.
Record: implemented-feature decisions.

## Selected feature tradeoffs

### FD-01
Centralize persisted preferences, not all React state.

### FD-02
Supersede the early global-state recommendation with the accepted
preference-boundary decision.

### FD-03
Do not add theme, notification, account, or synchronization settings.

## Topic-specific analysis

### Decisions perspective 1
Persisted preferences have one coherent owner, while component-local drafts remain
local. This supersedes the older global-state preference without discarding the
useful concern about conflicting default initialization.

### Decisions perspective 2
Saving did not become an implicit task mutation. showCompleted affects visibility
interpretation, and defaultSort affects ordering preference; neither rewrites
statuses or task fields.

### Decisions perspective 3
The feedback boundary was made explicit because a responsive control can still
fail to persist. Truthful pending and rejected states were preferred over always
showing success after a local change.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
