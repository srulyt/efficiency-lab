---
name: flowdesk-json-validation
description: "Make accepted input explicit and reject invalid values before partial writes occur."
---

# Validate JSON at the write boundary

Synthetic history; past outcomes are modeled, not production
evidence.

## Selection

Create and patch payloads, enum values, optional strings, and
settings input.

Consult for the matching boundary; this prose has no executable
helper.

## Technical inspection

### Check 1
Zod strictObject rejects extra keys instead of silently
stripping them.

### Check 2
A nonempty patch refinement rejects an empty object.

### Check 3
Three numeric seed digits and prefixed UUID v4 identities are
valid identifier forms.

### Check 4
Date validation checks real calendar meaning after its shape
check.

### Check 5
Task query showCompleted parses only true or false text.

### Check 6
Do not confuse an omitted owner default during creation with a
nullable owner update.

## Additional contrasts

### Contrast 1
A numeric title should not be coerced into a meaningful string.

### Contrast 2
An invalid field must not leave the valid fields partially
committed.

## Boundary exercises

### Exercise 1
A string matching the date pattern may still describe an
impossible day. The validator's UTC round-trip is the relevant
second check; a shape-only assertion would miss calendar
invalidity.

### Exercise 2
A valid title paired with an extra unknown property should be
rejected as one request. Inspect stored state afterward so
strictness is demonstrated before mutation rather than inferred
from the response code.

## Focused reasoning steps

- Check status and priority against current domain values rather
  than truthiness.
- Keep omitted patch fields unchanged and handle explicit
  clearing according to the actual schema.

## Evidence contract

Negative integration tests assert both rejection and unchanged
persisted state.

## Scope boundary

Do not invent numeric limits or priority labels absent from the
source contract.

## Protocol owner

[Fourteen-stage guide](../../../AGENTS.md) defines role fallback and the shared repair ceiling.

## Modeled worked cases

### A valid companion field beside an unknown key

A request contains a new title and a misspelled priority key. A permissive
implementation could save the title while silently ignoring the typo,
leaving the caller convinced that both intentions were accepted. The strict
patch schema instead rejects the object before updateTask runs.

The useful distinction is atomic request acceptance, not merely whether an
error message exists. Checking only that a typo is absent from the returned
object would miss silent acceptance. Checking only status would miss a
validator placed after a partial database write. The populated original
title is the persistence contrast.

Inspect z.strictObject, the nonempty patch refinement, route parse order,
and the update method. Send the mixed request through the isolated API
harness and read the record again. The expected result is unchanged stored
data with a safe client error, not a successful subset update or a coercion
to default priority.

The modeled validation handoff connects the test to the accepted successor
of permissive input. It does not weaken strictness to accommodate an old
example. Any future extension field needs an explicit owner and rule;
arbitrary unknown properties are not an extensibility mechanism supplied by
the existing task API.

### A date that looks right but does not exist

A task request supplies a ten-character date matching YYYY-MM-DD, but the
calendar day is impossible. A regular expression alone would accept its
shape. The validator constructs a UTC candidate and compares its formatted
date back to the original, rejecting normalization into a different real
day.

This is separate from overdue meaning. A valid date can be old, future, or
absent through null; none of those states should be confused with calendar
invalidity. A browser date control is helpful but does not protect direct
JSON callers, so server validation remains authoritative.

Read the date schema and its use in both createTaskSchema and the partial
patch. Contrast impossible day, valid boundary day, explicit null, and
omitted patch field. For rejection, establish that a valid companion field
did not persist. Avoid tests tied to the machine's current date when the
behavior under examination is calendar validity.

The modeled handoff preserves the current representation instead of adding a
timestamp field or timezone library. It gives the date and test roles
distinct obligations: validate the calendar first, then evaluate overdue
with an explicit clock. A typecheck cannot substitute for either runtime
observation.
