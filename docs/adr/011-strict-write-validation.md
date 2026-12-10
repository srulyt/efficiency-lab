# ADR 011: Reject unknown and invalid write fields

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2025-12-04.
Record: architecture decision.

Status: accepted.

## Context

Silently ignored typos made an apparent saved change differ from
user intent.

## Selected boundary

Validate accepted keys and values before mutation, rejecting
unknown write fields.

Supersedes [permissive-input](005-permissive-input.md).

## Alternatives not selected

### Alternative 1
Continued permissiveness preserves stale callers at the cost of
hidden mistakes.

### Alternative 2
Coercing arbitrary values makes boundary rules unpredictable.

## Consequences

- Supersedes permissive-input while retaining partial PATCH
  semantics.
- A rejected request must leave persistence unchanged.

## Decision-specific qualification

Strict validation applies to the whole request before the
database method runs. A valid companion field must not persist
when an unknown or invalid field rejects the same patch.


## Review dimensions

- Affected domain: Validate JSON at the write boundary.
- Chronology position: decision 11 in the eighteen-month model.
- Evidence class: deliberation, not executed measurement.

## Revisit threshold

Revisit if a specified extensibility boundary requires unknown
fields. State which layer owns and validates that extension
instead of making every write permissive to conceal a typo or
stale example.

## Method and chronology

- [Domain review method](../../.github/skills/flowdesk-json-validation/SKILL.md).
- [Full status index](README.md).

## Compatibility record

Current source was read on 2026-12-10; no past command outcome
is asserted.
