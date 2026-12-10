# ADR 021: Keep dashboard statistics as a raw object

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2026-08-06.
Record: architecture decision.

Status: accepted.

## Context

Dashboard callers consume a summary projection rather than a
single resource envelope.

## Selected boundary

Return total, inProgress, completed, overdue, byProject,
recentActivity directly.

## Alternatives not selected

### Alternative 1
Wrapping in {dashboard} breaks existing consumers.

### Alternative 2
Forcing every count into a task envelope obscures projection
meaning.

## Consequences

- Resource-envelope guidance has an explicit dashboard
  exception.
- Aggregates require coherent predicates and fixture-based
  reasoning.

## Decision-specific qualification

The aggregate ignores task-list filters, includes archived
projects in grouping, and keeps zero-task groups. Those facts
define projection meaning independently of the visible table's
current subset.


## Review dimensions

- Affected domain: Preserve HTTP endpoint contracts.
- Chronology position: decision 21 in the eighteen-month model.
- Evidence class: deliberation, not executed measurement.

## Revisit threshold

Revisit if dashboard scoping or representation becomes a product
change. Identify whether the new projection is global, filtered,
or historical before reusing a task-list predicate or adding a
wrapper.

## Method and chronology

- [Domain review method](../../.github/skills/flowdesk-rest-endpoints/SKILL.md).
- [Full status index](README.md).

## Compatibility record

Current source was read on 2026-12-10; no past command outcome
is asserted.
