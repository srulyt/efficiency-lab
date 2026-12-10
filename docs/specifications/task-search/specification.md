# Task search: specification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-04.
Record: implemented-feature specification.

## User outcome

Narrow the task collection using the existing text-search interpretation.

## Journey boundary

Enter a search phrase, inspect matching rows, combine it with an existing filter,
and clear it.

## Current compatibility, 2026-12-10

Tasks debounces input for 250 milliseconds and sends the trimmed search query.
listTasks matches title, description, or owner using SQLite LIKE with bound
parameters.

Backslash, percent, and underscore are escaped for literal search. Project,
status, priority, and visibility conditions join with AND.

Source anchor: `src/frontend/api.ts`; backend symbol `listTasks`.

## Topic-specific analysis

### Specification perspective 1
Search narrows the task view using the already implemented matching
interpretation. This record does not expand which fields are searchable or promise
fuzzy ranking, token syntax, or remote indexing.

### Specification perspective 2
Search text remains a view input, not a task edit. Clearing it restores the subset
allowed by the remaining controls rather than resetting every filter or rewriting
titles.

### Specification perspective 3
No matching rows is a successful query outcome and needs a recovery path such as
changing the search. It is not interchangeable with an unavailable request or a
database containing no tasks.


## Package navigation

- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
