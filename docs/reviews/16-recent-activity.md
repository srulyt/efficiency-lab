# Review 16: Timeline interpretation without audit claims

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-09-24.
Record: tabletop review.

## Deliberation 1

The modeled documentation perspective objected to calling the timeline an audit
trail. The application offered recent feedback, but the record asserted neither
authenticated actors nor immutable retention. The terminology was narrowed rather
than inventing controls to justify the stronger phrase.

## Deliberation 2

A separate data discussion asked whether entries survive deletion through retained
content or live joins. The review preserved this as a source-backed policy
question and rejected blanket assumptions based on the recentActivity field name
alone.

## Evidence selected for a current rerun

- [Feature-specific contrasts](../specifications/recent-activity/acceptance.md).
- [Observation design](../specifications/recent-activity/verification.md).
- [Relevant inspection method](../../.github/skills/flowdesk-documentation-knowledge/SKILL.md).

## Perspective disposition

[Canonical independent-review obligations](../../AGENTS.md).

## Modeled worked cases

### Snapshots are not live task joins

A proposed dashboard simplification joins activity to tasks to retrieve
current titles. It would make old entries change after a rename and can
remove deleted-task history if an inner join is used. The existing title
snapshot and nullable taskId express a different, deliberate meaning.

Trace recordActivity inside each task mutation transaction, deletion's
reference behavior, and the latest-ten ordering by timestamp then sequence.
Project mutations do not insert task activity. No actor, tenant, delivery
status, or external event identifier is supplied by the accepted projection.

A useful fixture changes a task title and then deletes it, retaining another
task as context. Earlier snapshot content remains readable while its
relationship becomes null. A controlled equal-timestamp pair tests sequence
ordering; ordinary separated timestamps would not expose an incorrect UUID
tie-breaker.

The modeled finding rejects a live-join rewrite if it changes these
semantics. It does not imply a permanent audit guarantee or request an event
bus. Transaction failure behavior needs its own isolated evidence; a
successful visible timeline alone cannot prove rollback on an insert
failure.

The final receipt distinguishes source trace, proposed fixture, and actually
observed projection. It does not manufacture a real incident timeline or
historical execution log. The handoff preserves task-only snapshot history
with bounded meaning, leaving any broader audit or notification requirement
to an explicit future product decision.
