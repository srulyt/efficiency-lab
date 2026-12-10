# Task search: acceptance

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-04.
Record: implemented-feature acceptance.

## Canonical scenario ledger

These examples define expected observations, not historical test passes.

### AC-01
Clearing search restores rows allowed by the remaining filters.

### AC-02
A phrase with SQL punctuation is treated as data.

### AC-03
Search and status filtering compose instead of replacing one another.

### AC-04
No matches produces an honest empty-result message.

### AC-05
Search uses the current supported fields rather than silently adding new
searchable content.

## Fixture discrimination

Public operation: `GET /api/tasks?search=...`.

## Topic-specific analysis

### Acceptance perspective 1
Create a phrase that matches one known record and not a contrasting record using
only the currently supported fields. Record that field scope so a future reader
does not mistake the example for broader search authority.

### Acceptance perspective 2
Use a harmless query containing a quote or SQL-like punctuation. The expected
outcome follows ordinary matching behavior; the input must not alter query
structure or cause an unsafe internal error.

### Acceptance perspective 3
Apply search and a status filter together, then clear search only. The remaining
rows should still obey status selection, proving that selective reset preserves
the other view condition.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
