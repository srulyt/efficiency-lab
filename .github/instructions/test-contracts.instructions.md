---
applyTo: "tests/**"
---

# Integration contract and fixture evidence

Synthetic history; past outcomes are modeled, not production
evidence.

## Matching boundary

Applies to `tests/**`.

## Inspection 1

Close the connection even when a request assertion throws.

Method: [flowdesk-integration-tests](../skills/flowdesk-integration-tests/SKILL.md).

## Inspection 2

Date validation checks real calendar meaning after its shape
check.

Method: [flowdesk-json-validation](../skills/flowdesk-json-validation/SKILL.md).

## Inspection 3

An invalid identifier is a 400 boundary failure; a valid missing
identity is a 404 lookup result.

Method: [flowdesk-rest-endpoints](../skills/flowdesk-rest-endpoints/SKILL.md).

## Source-reading questions

- Which fixture differentiates the rule?
- Is the database isolated?
- What persisted state proves rejection?

## Discriminating review example

An isolated seed can use task-001, whereas a newly created task
receives a UUID-prefixed identity. Retain the returned ID and
assert the intended relationship; a test that predicts the next
numeric suffix is testing an unsupported generation scheme.


## Shared protocol

Use [the root protocol](../../AGENTS.md) for the fourteen exits.
Do not restart orchestration inside a specialist pass.
Current requirements outrank historical preferences.
