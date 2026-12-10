---
applyTo: "src/backend/**"
---

# Express routing and HTTP response contracts

Synthetic history; past outcomes are modeled, not production
evidence.

## Matching boundary

Applies to `src/backend/**`.

## Inspection 1

Unknown API paths are handled before the optional static
frontend fallback.

Method: [flowdesk-express-routes](../skills/flowdesk-express-routes/SKILL.md).

## Inspection 2

DELETE task has no decoded response object.

Method: [flowdesk-rest-endpoints](../skills/flowdesk-rest-endpoints/SKILL.md).

## Inspection 3

Error toasts persist until dismissed while success notices have
a timer.

Method: [flowdesk-error-handling](../skills/flowdesk-error-handling/SKILL.md).

## Source-reading questions

- Which method and status are public?
- Does this operation have a body?
- Which handler translates failure?

## Discriminating review example

A response can have a successful status and still violate its
caller's shape expectation. Distinguish item envelopes, raw
projections, and the bodyless delete at the actual route;
stylistic symmetry is not authority to change those established
differences.


## Shared protocol

Use [the root protocol](../../AGENTS.md) for the fourteen exits.
Do not restart orchestration inside a specialist pass.
Current requirements outrank historical preferences.
