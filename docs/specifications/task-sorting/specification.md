# Task sorting: specification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-07.
Record: implemented-feature specification.

## User outcome

Order the existing visible collection predictably using supported sort choices.

## Journey boundary

Choose an existing sort, compare tasks with distinct values, mutate a task, and
check its new position.

## Current compatibility, 2026-12-10

Sort keys are createdAt, updatedAt, title, dueDate, priority, status, owner. The
backend maps them to closed SQL expressions; order is asc or desc and id ASC
breaks ties.

Undated tasks sort last in either direction. Title and owner use NOCASE. An
omitted sort uses saved defaultSort; Tasks normally sends an explicit sort.

Source anchor: `src/backend/database.ts`; backend symbol `listTasks`.

## Topic-specific analysis

### Specification perspective 1
Sorting orders the already selected collection. It does not change task
membership, rewrite persisted values, or reassign stable identities to whichever
item occupies a position.

### Specification perspective 2
Supported choices and missing-value behavior come from the current contract. This
package does not invent a sort mode, guarantee undocumented ties, or assume
alphabetic labels encode priority rank.

### Specification perspective 3
A saved defaultSort is a preference with a different lifetime from an active
temporary selection. Their exact interaction should be preserved rather than
conflating initialization with forced replacement.


## Package navigation

- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
