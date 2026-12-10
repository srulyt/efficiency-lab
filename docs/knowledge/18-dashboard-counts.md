# Aggregate names need coherent predicates

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2026-08-13.
Record: focused maintenance knowledge.

## Working distinction

Counts are one aggregate query over all tasks. byProject is a
separate left join, allowing empty projects to appear without
adding phantom tasks to total.

## Source interpretation

Archived projects remain in grouping, and task-list search or
visibility does not scope the dashboard. Comparing a filtered
table count directly to total is therefore not a valid equality
assertion.

## Discriminating evidence

Overdue excludes completed tasks and compares calendar strings
against the backend UTC day. Null due dates do not satisfy the
less-than predicate.

## Overgeneralization to avoid

A zero-task dataset should still yield numeric zeros through
COALESCE. It must remain distinct from an unavailable dashboard
request.

## Counterexample

A left join can retain empty projects while an aggregate count
remains global. Verify each projection separately rather than
assume one query result can stand in for all dashboard fields.

## Reproduction boundary

Dashboard total can exceed the number of visible task rows under
a filter. That difference is evidence of different scopes, not
automatically a synchronization bug requiring another request or
mutable counter.

## Change implication

A fixed clock near the due-date boundary gives more
discriminating evidence than many old tasks. Include a completed
old task so exclusion of finished work is independently
observable.

## Additional compatibility qualification

Project cards show lifecycle state, but byProject is a count
projection. Removing an archived card from the active view
should not be reused as a filter on the aggregate query.

## Trace capsule

- Entry: `src/frontend/Dashboard.tsx`
- Boundary: `GET /api/dashboard`
- Inspection symbol: `dashboard`
- Source reconciliation: 2026-12-10
- Test execution: not inferred from reading

## Focused reader checklist

- Count joined task identities.
- Retain empty project groups.
- Separate failure from zero.

## Related canonical records

- [Decision rationale](../adr/021-raw-dashboard-contract.md).
- [Acceptance ledger](../specifications/dashboard/acceptance.md).
- [Focused method](../../.github/skills/flowdesk-sql-queries/SKILL.md).

## Residual boundary

The aggregate is a current projection, not a historical report
by date range. Nothing in these six fields implies exports,
analytics retention, or scoped reporting permissions.

## Modeled worked cases

### A count that must not follow the active toolbar

Tasks is filtered to one high-priority item, while dashboard total describes
all tasks across active and archived projects. A fictional report calls the
larger dashboard number inconsistent. Before changing either query, identify
the scope each number claims rather than assuming every count reflects the
current subset.

The dashboard route receives its own projection request, not the task
toolbar query. byProject retains empty groups through a left join and counts
task IDs. Overdue excludes completed tasks and compares valid due dates with
the backend day. These meanings can be checked with a small explicit
membership table.

Use an empty project, one unfinished task, one completed dated task, and an
archived group where appropriate. Explain each contributor to total,
inProgress, completed, overdue, and byProject instead of asserting an opaque
snapshot. A failed projection read must render unavailability rather than
fabricated zeros.

The modeled handoff preserves the raw dashboard response and global meaning.
It does not add filterable reporting, percentage metrics, or production
analytics. A focused aggregate assertion supports data semantics; it does
not claim that the cards, chart-like bars, or recent-activity list were
visually or accessibly reviewed.
