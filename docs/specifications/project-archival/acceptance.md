# Project archival: acceptance

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-08.
Record: implemented-feature acceptance.

## Canonical scenario ledger

These examples define expected observations, not historical test passes.

### AC-01
Archiving project-001 does not delete task-001.

### AC-02
Existing task relationships remain readable.

### AC-03
The current selector policy determines whether archived projects appear; verify it
rather than inventing a rule.

### AC-04
An archival action survives a subsequent project rename.

### AC-05
A rejected archival patch leaves the saved project unchanged.

## Fixture discrimination

Public operation: `PATCH /api/projects/:id`.

## Topic-specific analysis

### Acceptance perspective 1
Place task-001 under project-001 and archive the project through its normal edit
path. A later task read must still carry the same project relationship. Absence
from a particular selector cannot substitute for this persistence assertion.

### Acceptance perspective 2
Observe an already displayed task after archival and after reloading the relevant
data. This contrast distinguishes a frontend-only hidden row from a persisted
lifecycle change without requiring a second implementation of project state.

### Acceptance perspective 3
Where selector policy is not stated by the current request, record the observed
implemented rule instead of choosing one during acceptance execution. The
invariant is preservation; whether an archived option remains selectable is a
separate policy question.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
