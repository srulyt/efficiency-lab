# ADR 014: Keep owner editing within the task domain

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2026-02-05.
Record: architecture decision.

Status: accepted.

## Context

The workshop includes an owner field but no account or directory
service.

## Selected boundary

Preserve the existing owner representation without inventing
users or access rules.

## Alternatives not selected

### Alternative 1
Adding user tables would create unrequested identity behavior.

### Alternative 2
Treating owner text as markup would create avoidable risk.

## Consequences

- Omission and intentional clearing remain distinct.
- Synthetic examples do not identify real production users.

## Decision-specific qualification

A blank owner draft normalizes to Unassigned in TaskForm. The
stored field is still nonempty text, and direct empty or null
API values are invalid rather than alternate clearing
representations.


## Review dimensions

- Affected domain: Preserve form intent.
- Chronology position: decision 14 in the eighteen-month model.
- Evidence class: deliberation, not executed measurement.

## Revisit threshold

Revisit if authenticated ownership becomes an actual product
requirement. That introduces identity and relationship questions
absent from the current text field, so it cannot be inferred
from attribution display alone.

## Method and chronology

- [Domain review method](../../.github/skills/flowdesk-forms/SKILL.md).
- [Full status index](README.md).

## Compatibility record

Current source was read on 2026-12-10; no past command outcome
is asserted.
