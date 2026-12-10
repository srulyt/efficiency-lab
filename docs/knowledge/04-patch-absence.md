# Omitted patch fields are intentional absence

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2025-10-09.
Record: focused maintenance knowledge.

## Working distinction

The current editor submits a complete set of editable task
fields, but the public PATCH schema is partial. These statements
coexist: browser convenience does not narrow what other API
callers may omit.

## Source interpretation

A merge of stored data with a validated patch preserves
properties that are absent. An empty patch is nevertheless
invalid, so omission semantics do not imply that every empty
object is a meaningful update.

## Discriminating evidence

dueDate is nullable; owner is not. A generic clear-field helper
that serializes null for every blank input would violate the
owner schema while correctly clearing a date.

## Overgeneralization to avoid

A preservation test should populate the omitted field first.
Empty starting data can make replacement semantics appear
correct.

## Counterexample

Property presence is part of request meaning. Replacing
undefined values with defaults before validation can turn a
minimal patch into a complete replacement and erase data that no
control intended to change.

## Reproduction boundary

The full task editor is not the only legitimate caller. Inline
status changes demonstrate why the server's one-field update
support remains necessary even when the main form submits many
fields.

## Change implication

A nullable date needs an explicit null assertion after clearing.
Merely checking that formatted text disappeared cannot
distinguish correct persistence from a temporary input change
that never reached the backend.

## Trace capsule

- Entry: `src/frontend/forms.tsx`
- Boundary: `PATCH /api/tasks/:id`
- Inspection symbol: `updateTask`
- Source reconciliation: 2026-12-10
- Test execution: not inferred from reading

## Focused reader checklist

- Populate the omitted field first.
- Distinguish null date from owner omission.
- Reject an empty patch.

## Related canonical records

- [Decision rationale](../adr/006-partial-patches.md).
- [Acceptance ledger](../specifications/task-editing/acceptance.md).
- [Focused method](../../.github/skills/flowdesk-typescript/SKILL.md).

## Residual boundary

The preserved-field rule does not freeze mutation metadata.
updatedAt and activity can change after a valid patch while
omitted owner, project, date, and other domain values remain
intact.

## Modeled worked cases

### A null date beside an omitted owner

A fictional task begins with a named owner and a valid due date. A PATCH
contains only dueDate:null. The intended result removes the date and
preserves attribution. Adding owner:null because both controls can appear
empty would convert a valid partial request into an invalid one.

Presence is part of the operation. Omission delegates preservation to
updateTask's merge; explicit null is a permitted domain value only for the
date; an empty patch is rejected. JSON cannot carry undefined as an ordinary
property value in the same way a local object can, so caller construction
must be examined before inferring wire intent.

Inspect patchTaskSchema, the actual serialized body, and the merge with
getTask's current record. Use nondefault values so a defaulting bug is
visible. An unchanged default owner would not prove preservation, and a full
form submission cannot establish all partial-client behaviors.

The modeled handoff gives future tests a narrow contrast that separates
three meanings without creating a generic field-clearing protocol. It does
not broaden nullable unions for convenience or declare every accepted write
a complete replacement. Shared TypeScript types, runtime parsing, and
persisted outcomes support one another but remain separate kinds of
evidence.
