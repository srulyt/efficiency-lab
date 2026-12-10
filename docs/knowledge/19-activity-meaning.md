# Recent activity is feedback rather than an audit promise

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2026-09-10.
Record: focused maintenance knowledge.

## Working distinction

Task mutations write created, updated, or deleted entries within
their transaction. Project mutations do not currently create
activity entries, so a rename-only experiment is not an
appropriate activity acceptance check.

## Source interpretation

Each row retains a title snapshot. Later task editing creates a
new entry rather than changing the older title text.

## Discriminating evidence

Deletion sets the live reference to null while preserving title
and action. The exposed representation therefore remains
readable without a successful join to a current task.

## Overgeneralization to avoid

Recency uses timestamp and an internal sequence, limited to ten
rows. Neither sequence nor immutable audit guarantees are public
contract fields.

## Counterexample

Two task updates in the same timestamp window still have a
deterministic recency order through sequence. A test that
inspects only dates can miss an incorrect tie direction.

## Reproduction boundary

A title snapshot should not be joined back to the current title
for every display. Doing so would rewrite the meaning of older
entries after an unrelated task edit.

## Change implication

The latest-ten limit is part of current projection behavior, not
an archive service. Do not infer unlimited retention, export, or
authenticated actor attribution from a readable recent timeline.

## Additional compatibility qualification

Activity identifiers are independent of task identifiers.
Multiple entries can describe one task, and a retained entry can
outlive that task; neither case permits using taskId as the
timeline row key.

## Trace capsule

- Entry: `src/backend/database.ts`
- Boundary: `GET /api/dashboard`
- Inspection symbol: `recordActivity`
- Source reconciliation: 2026-12-10
- Test execution: not inferred from reading

## Focused reader checklist

- Use a task mutation.
- Compare snapshot and live title.
- Inspect the deletion-null reference.

## Related canonical records

- [Decision rationale](../adr/022-activity-not-audit.md).
- [Acceptance ledger](../specifications/recent-activity/acceptance.md).
- [Focused method](../../.github/skills/flowdesk-documentation-knowledge/SKILL.md).

## Residual boundary

Retained title snapshots improve readability after deletion but
do not establish immutable audit evidence. The note preserves
the narrower product meaning of recent activity.

## Modeled worked cases

### Equal timestamps still have a recent order

Two task mutations occur within the same timestamp resolution in a modeled
isolated scenario. recentActivity orders by createdAt descending and
sequence descending, so the later inserted event leads even if UUID lexical
order would suggest something else. An ID is identity, not a chronology
field.

The projection keeps at most ten events and carries title snapshots. A later
rename produces another snapshot rather than rewriting old text. Deleting
the task retains those readable entries with taskId null. None of these
fields identifies an authenticated actor or constitutes a full audit ledger.

Inspect recordActivity, the activity schema, and dashboard ordering. A
discriminating fixture controls the clock and creates enough distinct
mutations to show tie behavior or the limit, depending on the question. Do
not infer ordering merely from two different timestamps that would sort
correctly under several wrong expressions.

The modeled handoff names snapshot meaning, nullable reference, and
deterministic recency separately. It does not introduce notifications, event
delivery guarantees, or permanent retention policy. Actual rollback evidence
remains a transaction concern; a readable timeline after success cannot by
itself prove what would happen if the companion insert failed.
