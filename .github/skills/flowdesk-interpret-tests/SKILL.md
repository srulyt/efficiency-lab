---
name: flowdesk-interpret-tests
description: "Explain the smallest demonstrated mismatch between expected behavior and observed evidence."
---

# Interpret failures without losing meaning

Synthetic history; past outcomes are modeled, not production
evidence.

## Selection

Assertions, fixture setup, route contracts, clock assumptions,
and asynchronous UI tests.

Consult for the matching boundary; this prose has no executable
helper.

## Technical inspection

### Check 1
Read setup before deciding whether a failing count is a product
regression.

### Check 2
A numeric seed ID cannot predict a newly generated record's
identity.

### Check 3
A local date assertion and the backend UTC day can diverge near
midnight.

### Check 4
An empty search intersection differs from an unavailable
endpoint.

### Check 5
A status-only assertion can miss an envelope regression.

### Check 6
Changing an expected result needs product or contract evidence,
not merely the current implementation.

## Additional contrasts

### Contrast 1
A missing fixture record can invalidate several downstream
assertions.

### Contrast 2
A passing assertion on HTTP status alone may miss an incorrect
body.

## Boundary exercises

### Exercise 1
An aggregate count mismatch may come from an unexpected seed
record rather than a predicate regression. Read setup and
identify which rows should contribute before changing the
expected number or the query.

### Exercise 2
A browser failure after a successful DELETE can originate in
response parsing. Trace the failing client boundary instead of
altering the server to return an unsupported object merely to
satisfy the helper.

## Focused reasoning steps

- Check whether current product requirements support the
  assertion.
- Repair code or test only with a documented reason and rerun
  the relevant selector.

## Evidence contract

A failure note states expectation, observation, classification,
next bounded check, and final result.

## Scope boundary

Failure interpretation is not permission to repair unrelated
pre-existing defects.

## Protocol owner

[Fourteen-stage guide](../../../AGENTS.md) defines role fallback and the shared repair ceiling.

## Modeled worked cases

### A wrong total caused by the fixture, not the aggregate

A dashboard test expects one task, but its setup opens the ordinary seeded
database containing many synthetic tasks. The assertion fails with a larger
total. Editing COUNT or subtracting a constant would make the application
accommodate a mistaken test assumption.

Read setup before the stack trace's final number becomes a diagnosis.
Determine whether the database is fresh, whether seeding is disabled, and
which records contribute to total versus filtered rows. Required settings
initialization is not leaked workload, and dashboard ignores the task
screen's local filters.

Build a row-membership explanation for the expected value. If the test
intends one isolated task, use the existing injected database seam and
retain the returned identity. If it intentionally uses seed data, state that
dataset and its clock. A passing HTTP status says little about whether the
fixture supports the numerical assertion.

The modeled handoff classifies the failure as setup evidence until the
counterexample is sound. It does not weaken the assertion arbitrarily or
accuse the aggregate of duplication without a join contrast. After the
legitimate repair, rerun the same relevant selector and preserve the
original baseline classification in the receipt.

### A successful delete followed by a failing UI assertion

The API returns 204 and the task is absent from a later neutral read, yet
the browser reports an error. The failing assertion expects a success notice
and instead sees response parsing fail. Changing the server to return {task}
would make one test pass by violating the established contract.

Trace the actual client helper used by the row action. The current request
helper has a 204 branch before JSON decoding; a separate helper or
accidental regression may not. The server and persistence evidence narrow
the investigation, but they do not prove which client path executed.

Inspect the assertion's setup, request log where available, and component
callback. Distinguish body parsing, pending cleanup, and notice display
rather than treating them as one deletion failure. Keep another task in the
fixture so successful targeting is established independently from generic
collection emptiness.

The modeled handoff identifies the caller boundary as the next evidence
target and preserves server semantics. If browser instrumentation is
unavailable, state that limitation instead of inventing a trace. The
expected value changes only with product or contract authority, not because
the current implementation or helper happens to disagree.
