---
applyTo: "tests/**"
---

# Test scope, clocks, and honest verification

Synthetic history; past outcomes are modeled, not production
evidence.

## Matching boundary

Applies to `tests/**`.

## Inspection 1

A mapping test should exercise integer-to-boolean conversion
where relevant.

Method: [flowdesk-unit-tests](../skills/flowdesk-unit-tests/SKILL.md).

## Inspection 2

Classify baseline failure before attributing it to a new diff.

Method: [flowdesk-run-tests](../skills/flowdesk-run-tests/SKILL.md).

## Inspection 3

A status-only assertion can miss an envelope regression.

Method: [flowdesk-interpret-tests](../skills/flowdesk-interpret-tests/SKILL.md).

## Source-reading questions

- Was the clock explicit?
- Was the selector targeted or full?
- Is a source reading being called execution?

## Discriminating review example

A static due date paired with the machine's real day can make a
passing assertion expire over time. Freeze the relevant clock,
state its timezone assumptions, and keep source-reading
confidence separate from evidence that the actual runtime check
completed.


## Shared protocol

Use [the root protocol](../../AGENTS.md) for the fourteen exits.
Do not restart orchestration inside a specialist pass.
Current requirements outrank historical preferences.
