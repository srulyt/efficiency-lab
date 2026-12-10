# Error and recovery states: decisions

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-11.
Record: implemented-feature decisions.

## Selected feature tradeoffs

### FD-01
Use explicit failure presentation rather than success-shaped placeholder records.

### FD-02
Do not introduce background retries as an error-handling substitute.

### FD-03
Keep diagnostic detail in appropriate development evidence rather than public
copy.

## Topic-specific analysis

### Decisions perspective 1
Expected client errors are translated deliberately, while unexpected internals
remain out of public responses. The tradeoff preserves useful feedback without
making implementation detail part of the API.

### Decisions perspective 2
Recovery remains user-controlled and finite rather than hiding errors behind
unbounded retries. This is consistent with the task-level remediation cap but
addresses a separate product interaction concern.

### Decisions perspective 3
Hardcoded success-shaped records were rejected as a fallback. They would make an
unavailable response appear authoritative and could cause later edits to target
data that was never persisted.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
