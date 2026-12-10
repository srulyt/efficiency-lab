# ADR 015: Make calendar-date interpretation explicit

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2026-03-05.
Record: architecture decision.

Status: accepted.

## Context

Due-date input and overdue counts can disagree when timezone
assumptions are implicit.

## Selected boundary

Preserve the existing due-date representation and test calendar
boundaries with an explicit clock.

## Alternatives not selected

### Alternative 1
Converting every display date through a local timestamp can
shift days.

### Alternative 2
Comparing formatted strings makes locale part of business logic.

## Consequences

- Completed work is excluded from unfinished overdue
  interpretation.
- Tests state date, clock, and timezone assumptions.

## Decision-specific qualification

The backend uses its UTC calendar day for overdue counts.
Browser row styling uses localToday, so a timezone-edge
discrepancy must be made explicit instead of hidden in a
formatting refactor.


## Review dimensions

- Affected domain: Write focused unit evidence.
- Chronology position: decision 15 in the eighteen-month model.
- Evidence class: deliberation, not executed measurement.

## Revisit threshold

Revisit if the product defines one authoritative timezone policy
across backend summary and browser styling. Keep calendar
storage and display formatting separate while assessing that
explicit behavioral change.

## Method and chronology

- [Domain review method](../../.github/skills/flowdesk-unit-tests/SKILL.md).
- [Full status index](README.md).

## Compatibility record

Current source was read on 2026-12-10; no past command outcome
is asserted.
