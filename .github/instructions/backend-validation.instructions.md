---
applyTo: "src/backend/**"
---

# Runtime input validation and safe errors

Synthetic history; past outcomes are modeled, not production
evidence.

## Matching boundary

Applies to `src/backend/**`.

## Inspection 1

Three numeric seed digits and prefixed UUID v4 identities are
valid identifier forms.

Method: [flowdesk-json-validation](../skills/flowdesk-json-validation/SKILL.md).

## Inspection 2

Ordinary React text rendering is different from interpreting
task content as markup.

Method: [flowdesk-security-review](../skills/flowdesk-security-review/SKILL.md).

## Inspection 3

request<T> asserts the decoded type; it does not validate JSON
at runtime.

Method: [flowdesk-typescript](../skills/flowdesk-typescript/SKILL.md).

## Source-reading questions

- Are extra keys rejected?
- Is omission distinct from null?
- Does rejection precede mutation?

## Discriminating review example

Pair a valid editable field with an unknown key and inspect
persistence after rejection. This checks validation order, not
merely message text. Treat direct empty owner input differently
from the browser's explicit Unassigned normalization.


## Shared protocol

Use [the root protocol](../../AGENTS.md) for the fourteen exits.
Do not restart orchestration inside a specialist pass.
Current requirements outrank historical preferences.
