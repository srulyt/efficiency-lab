# ADR 013: Treat priority order as domain meaning

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2026-01-15.
Record: architecture decision.

Status: accepted.

## Context

Alphabetic labels are not a reliable ordering for importance.

## Selected boundary

Use the actual shared priority values and established domain
rank.

## Alternatives not selected

### Alternative 1
Sorting badge labels alphabetically can reverse intended order.

### Alternative 2
Inventing numeric priorities would change the public contract.

## Consequences

- Filter predicates compare domain values.
- Tests use contrasting priorities taken from the current
  declaration.

## Decision-specific qualification

Priority rank and sort direction remain separate. Ascending
orders low first, while the current task screen initially
requests descending; neither changes the domain's three accepted
values.


## Review dimensions

- Affected domain: Keep task collections coherent.
- Chronology position: decision 13 in the eighteen-month model.
- Evidence class: deliberation, not executed measurement.

## Revisit threshold

Revisit if the accepted priority domain or rank changes. New
labels alone do not justify another storage interpretation, and
direction remains a separate caller choice from the meaning of
importance.

## Method and chronology

- [Domain review method](../../.github/skills/flowdesk-tables-lists/SKILL.md).
- [Full status index](README.md).

## Compatibility record

Current source was read on 2026-12-10; no past command outcome
is asserted.
