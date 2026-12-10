# Task editing: decisions

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-10.
Record: implemented-feature decisions.

## Selected feature tradeoffs

### FD-01
Distinguish draft state from the last saved object.

### FD-02
Do not reconstruct a full task from incomplete editor controls.

### FD-03
Reconcile by identifier rather than row index.

## Topic-specific analysis

### Decisions perspective 1
Draft state was kept distinct from saved server state because each has a different
truth claim. A typed character is evidence of user intent, while a returned
persisted object is evidence of an accepted mutation.

### Decisions perspective 2
The decision to use partial PATCH semantics avoided requiring every editor to know
every field. The necessary cost is deliberate presence checking; a broad object
spread with empty defaults would undo that benefit.

### Decisions perspective 3
Identifier-based reconciliation was retained even when row order appeared stable
in the early fixture. Later sorting and filtering make index-based updates unsafe,
so the relationship was treated as a domain invariant rather than a UI
optimization.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
