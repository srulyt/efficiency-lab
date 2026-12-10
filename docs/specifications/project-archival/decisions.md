# Project archival: decisions

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-08.
Record: implemented-feature decisions.

## Selected feature tradeoffs

### FD-01
Treat archival as a lifecycle flag, not data erasure.

### FD-02
Keep selector visibility distinct from persistence existence.

### FD-03
Do not add restoration, deletion, or bulk actions without a product requirement.

## Topic-specific analysis

### Decisions perspective 1
Keeping archival inside the project update contract avoided a second
removal-shaped endpoint with ambiguous consequences. It also kept preservation
explicit: the operation changes a project representation rather than destroying
it.

### Decisions perspective 2
Separating selector visibility from persistence allows current UI policy to evolve
without rewriting task relationships. The cost is that consumers must name which
kind of project collection they need instead of treating every absence as a
missing record.

### Decisions perspective 3
The team rejected automatic task deletion as a cleanup convenience in the modeled
deliberation. Such deletion would change user-visible data and recent-history
meaning far beyond the lifecycle flag described by the acceptance record.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
