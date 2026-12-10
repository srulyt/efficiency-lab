# Task deletion: decisions

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-11.
Record: implemented-feature decisions.

## Selected feature tradeoffs

### FD-01
Do not make project deletion an accidental companion operation.

### FD-02
Treat 204 as transport success without a response object.

### FD-03
Keep failure rollback local to the selected task.

## Topic-specific analysis

### Decisions perspective 1
Returning the old task was rejected because callers did not need a replacement
representation. Keeping 204 explicit makes the helper responsible for method-aware
response parsing.

### Decisions perspective 2
Deletion targeting uses a stable identifier even when a row component has access
to its array index. The index describes a view position and therefore cannot be
the persistence address.

### Decisions perspective 3
Project lifecycle was kept separate from task removal. Removing the last task in a
project does not imply that the grouping should be archived or deleted, because
that would add an unrequested side effect.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
