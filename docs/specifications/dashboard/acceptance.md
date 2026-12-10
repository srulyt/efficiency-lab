# Dashboard statistics: acceptance

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-08.
Record: implemented-feature acceptance.

## Canonical scenario ledger

These examples define expected observations, not historical test passes.

### AC-01
The response is not wrapped in a dashboard envelope.

### AC-02
Completed tasks are represented in completed rather than inProgress.

### AC-03
Overdue interpretation excludes completed work under the established rule.

### AC-04
byProject uses stable relationships and current labels.

### AC-05
A dashboard request failure differs from zero recorded tasks.

## Fixture discrimination

Public operation: `GET /api/dashboard`.

## Topic-specific analysis

### Acceptance perspective 1
Use tasks spanning todo, in_progress, completed, old dates, and absent dates with
an explicit clock. State which records contribute to each count before comparing
the response.

### Acceptance perspective 2
Include more than one project and inspect grouping by stable relationship. A query
that multiplies rows through a join can inflate total while some individual labels
still look plausible.

### Acceptance perspective 3
Cause a controlled summary failure through the existing harness and distinguish
its feedback from a successful empty dataset. Do not simulate success with a
hardcoded statistics object.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
