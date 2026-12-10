---
name: flowdesk-forms
description: "Let users correct input without losing valid work or triggering duplicate mutations."
---

# Preserve form intent

Synthetic history; past outcomes are modeled, not production
evidence.

## Selection

Project and task create/edit forms, patch semantics, and inline
validation.

Consult for the matching boundary; this prose has no executable
helper.

## Technical inspection

### Check 1
TaskForm trims title and description before sending a complete
editable payload.

### Check 2
Blank owner input becomes Unassigned; blank date input becomes
null.

### Check 3
ProjectForm sends name and description without changing
archived.

### Check 4
A busy fieldset prevents duplicate submit while the current save
is pending.

### Check 5
Submission failure preserves component draft state and exposes
an alert.

### Check 6
Check actual control limits separately from the API's broader
validation limits.

## Additional contrasts

### Contrast 1
Submitting with Enter should match the primary button action.

### Contrast 2
A blank optional owner is not a request to create a fictional
user record.

## Boundary exercises

### Exercise 1
A browser can submit every editable task field and still rely on
a partial API for other callers. Testing only the full form
payload must not be used as evidence that omission semantics can
be removed.

### Exercise 2
An empty date and empty owner look similar in inputs but
serialize differently: null for dueDate and Unassigned for
owner. A generic blank-to-null helper would introduce an invalid
owner request.

## Focused reasoning steps

- Distinguish deliberate field clearing from untouched input.
- Prevent duplicate submission while keeping cancellation
  behavior understandable.

## Evidence contract

A form exercise covers keyboard submit, invalid input, failure
recovery, and a successful correction.

## Scope boundary

Do not add account selection, invitations, or assignment
permissions.

## Protocol owner

[Fourteen-stage guide](../../../AGENTS.md) defines role fallback and the shared repair ceiling.

## Modeled worked cases

### Blank inputs with different wire meanings

A shared clear-field handler is proposed for TaskForm. Both owner and due
date can look blank in the editor, so the handler would serialize null for
either. That is correct for dueDate but invalid for owner, whose blank draft
is normalized to Unassigned before submission.

The form must preserve user-friendly input without flattening domain
meaning. A blank date means no date. A blank owner gesture means the
established attribution fallback. An untouched owner in a one-field API
patch means preserve the stored value. These are three distinct operations
even if two controls share visual styling.

Inspect each state's initialization, submit normalization, validator, and
shared field type. Start with an attributed dated task, clear both controls,
and compare the outgoing payload with accepted persistence. Separately send
a title-only patch and a direct null owner patch. The form exercise cannot
establish all API behaviors through one full-payload submission.

The modeled handoff rejects the generic null serializer and retains
field-specific normalization. Error placement, draft preservation, and Enter
submission remain part of the interaction review. It does not make the owner
field nullable, introduce a user picker, or require another form library
simply to express two different existing semantics.

### A failed project save with useful work preserved

A project form contains a revised name and a long description when its
request is rejected. Closing the modal on any completed fetch would discard
both inputs and imply success even though the saved project remains
unchanged. Clearing only the name would also leave the user unable to
reconstruct the intended correction.

The form's local draft should survive failure, busy should end, and the safe
message should remain associated with the attempted action. The prior saved
label can still appear elsewhere. That temporary difference is honest draft
versus persistence, not a reason to overwrite the draft from refreshed
project props.

Read ProjectForm's catch path and its parent's onSaved behavior. Distinguish
client-side whitespace correction, a server validation rejection, and
unavailable transport where the existing harness supports each. Observe
keyboard submission and cancellation separately; a disabled fieldset during
pending work must not remain disabled after rejection.

The modeled form handoff identifies success as the only close-and-refresh
boundary. It asks for one corrected resubmission through the ordinary
controls, not automatic retry. Any control-length discrepancy is recorded
against the current source rather than silently broadening API limits or
turning the feedback task into a validation redesign.
