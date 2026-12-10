---
name: flowdesk-unit-tests
description: "Specify a small behavior without asserting framework internals or restating implementation."
---

# Write focused unit evidence

Synthetic history; past outcomes are modeled, not production
evidence.

## Selection

Pure mappings, validators, ordering helpers, and deterministic
frontend state logic.

Consult for the matching boundary; this prose has no executable
helper.

## Technical inspection

### Check 1
A date validator needs an impossible date, not just a badly
formatted string.

### Check 2
A priority-order test must distinguish rank from display
spelling.

### Check 3
A mapping test should exercise integer-to-boolean conversion
where relevant.

### Check 4
A preserved-field test starts with a nondefault value worth
preserving.

### Check 5
A generic fetch type assertion cannot be unit-tested into
runtime validation.

### Check 6
Prefer one discriminating counterexample over many identical
happy-path fixtures.

## Additional contrasts

### Contrast 1
A due-date test should not depend on the machine's current date.

### Contrast 2
A trivial accessor test adds less evidence than a boundary
transition.

## Boundary exercises

### Exercise 1
A test of owner preservation must start with attribution other
than the default. Preserving Unassigned alone cannot distinguish
correct omission from an implementation that resets every
untouched owner to its default.

### Exercise 2
A date predicate test should name the day supplied to the
function or clock seam. Calling a real current-time helper and
comparing with a static fixture date weakens the assertion every
day it is reused.

## Focused reasoning steps

- Assert the externally useful result rather than private helper
  call order.
- Cover an edge that changes the interpretation of the ordinary
  case.

## Evidence contract

A concise assertion name explains the regression and the
expected domain outcome.

## Scope boundary

Unit success does not replace API or browser evidence for
transport and interaction.

## Protocol owner

[Fourteen-stage guide](../../../AGENTS.md) defines role fallback and the shared repair ceiling.

## Modeled worked cases

### A preservation assertion that can really fail

A proposed unit-style validator test starts from a task whose owner is
Unassigned, priority medium, and due date null. It applies a title-only
update and asserts those same values. An implementation that wrongly
replaces omitted fields with defaults could pass every assertion.

The fixture must distinguish preservation from reset. Give the stored model
a fictional attribution, high priority, and valid date before testing the
merge or mapping seam that actually owns the behavior. Keep the case small;
adding twenty equivalent default tasks would not make the assertion more
discriminating.

Read the nearest existing test style and determine whether the seam is truly
pure or requires the API/database harness. Assert the resulting domain
values rather than private helper call order. If runtime validation and
persistence are involved, a unit pass supports only its own boundary and
must not be reported as integrated preservation evidence.

The modeled handoff provides one populated counterexample and names the
claim it can falsify. It avoids snapshotting a huge component tree or
testing trivial property access. The test engineer can then decide the
smallest correct layer for the regression while retaining focused scope and
the existing runner rather than adding new tooling.

### Calendar validity without today's clock

A date test is intended to reject an impossible calendar day, but it also
compares the result with Date.now and calls the example overdue. That mixes
two independent behaviors: whether the input represents a real date and
whether unfinished work is late relative to a chosen day.

Split the reasoning. The validator's UTC round-trip can be exercised with a
valid boundary date and an impossible date without any current clock. An
overdue predicate needs an explicit clock, completed-status contrast, and
absent-date case. Combining them makes a future failure difficult to
classify.

Inspect the actual function or schema under test, then choose assertions
that would fail if its relevant check were removed. Do not assert
JavaScript's own date formatting merely to increase case count. If the
behavior is only exposed through the route, retain that boundary rather than
inventing a public helper for test convenience.

The modeled handoff names validity as the unit concern and sends overdue
interpretation to its appropriate integrated evidence. It does not claim
that passing one date test certifies browser date input, timezone display,
or dashboard correctness. Clear scope is part of the evidence, not an
admission that every layer must be tested redundantly.
