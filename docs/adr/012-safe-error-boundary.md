# ADR 012: Translate errors at the HTTP boundary

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2025-12-18.
Record: architecture decision.

Status: accepted.

## Context

Database and parsing failures require different public feedback
from ordinary success.

## Selected boundary

Map expected client errors deliberately and keep unexpected
internal details out of responses.

## Alternatives not selected

### Alternative 1
Returning raw exceptions leaks local implementation details.

### Alternative 2
Always returning 200 with an error string confuses callers.

## Consequences

- Frontend failure presentation retains useful input.
- Logs and receipts are evidence, not public response fields.

## Decision-specific qualification

The public message is intentionally less detailed than the
diagnostic context accepted by onError. Safe translation should
not be mistaken for a requirement to discard all development
evidence.


## Review dimensions

- Affected domain: Expose recoverable errors honestly.
- Chronology position: decision 12 in the eighteen-month model.
- Evidence class: deliberation, not executed measurement.

## Revisit threshold

Revisit if the public error vocabulary changes for an accepted
client need. Preserve the distinction between safe actionable
messages and diagnostic internals rather than treating raw
exceptions as convenient response content.

## Method and chronology

- [Domain review method](../../.github/skills/flowdesk-error-handling/SKILL.md).
- [Full status index](README.md).

## Compatibility record

Current source was read on 2026-12-10; no past command outcome
is asserted.
