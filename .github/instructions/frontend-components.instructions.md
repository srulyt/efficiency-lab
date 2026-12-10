---
applyTo: "src/frontend/**"
---

# React component rendering and interaction boundaries

Synthetic history; past outcomes are modeled, not production
evidence.

## Matching boundary

Applies to `src/frontend/**`.

## Inspection 1

TaskForm receives the record being edited; its draft does not
belong to a row index.

Method: [flowdesk-react-components](../skills/flowdesk-react-components/SKILL.md).

## Inspection 2

A busy fieldset prevents duplicate submit while the current save
is pending.

Method: [flowdesk-forms](../skills/flowdesk-forms/SKILL.md).

## Inspection 3

Decorative priority bars do not replace the visible priority
label.

Method: [flowdesk-accessibility-review](../skills/flowdesk-accessibility-review/SKILL.md).

## Source-reading questions

- Which component owns opening and closing?
- Does the action retain a meaningful name?
- Where does focus go after success?

## Discriminating review example

A task action extracted into a child still needs task identity,
readable naming, and the same pending behavior. If the
extraction changes which row owns the editor or where focus
returns, it is a behavior change and requires a discriminating
interaction check.


## Shared protocol

Use [the root protocol](../../AGENTS.md) for the fourteen exits.
Do not restart orchestration inside a specialist pass.
Current requirements outrank historical preferences.
