---
name: flowdesk-integration-tests
description: "Verify that route handling, validation, and SQLite behavior agree on the public contract."
---

# Exercise real API and persistence boundaries

Synthetic history; past outcomes are modeled, not production
evidence.

## Selection

tests/backend.test.ts, isolated databases, app construction, and
shared fixture records.

Consult for the matching boundary; this prose has no executable
helper.

## Technical inspection

### Check 1
Inject createApp's database dependency instead of binding a
public port.

### Check 2
Use :memory: where the current harness supports it.

### Check 3
Close the connection even when a request assertion throws.

### Check 4
Retain the returned UUID-prefixed identifier from a create
response.

### Check 5
Compare persisted state after a rejected multi-field patch.

### Check 6
Exercise the actual route response envelope rather than reading
a private helper alone.

## Additional contrasts

### Contrast 1
Two tests must not depend on whichever one creates task-001
first.

### Contrast 2
A failed patch must preserve a previously stored owner.

## Boundary exercises

### Exercise 1
Create a task through the route and retain its returned
identifier for a subsequent partial patch. Assuming task-041
would confuse the deterministic seed scheme with UUID generation
and make the test target nonexistent data.

### Exercise 2
For deletion, assert the bodyless status and then collection
absence, while retaining another task as a contrast. That
distinguishes successful targeting from accidentally clearing
the entire isolated dataset.

## Focused reasoning steps

- Assert status and payload plus a persisted result for writes.
- Use a rejected request to prove invalid input cannot partially
  mutate data.

## Evidence contract

The evidence names command, working directory, runtime, result,
and the isolated fixture scope.

## Scope boundary

Integration tests do not establish keyboard usability or
narrow-screen layout.

## Protocol owner

[Fourteen-stage guide](../../../AGENTS.md) defines role fallback and the shared repair ceiling.

## Modeled worked cases

### Generated identity through a complete API sequence

An isolated test creates a project and task, then updates the task's status
and deletes it. The seed contains numeric-looking identifiers, but created
records use prefixed UUID v4 values. Predicting task-041 would make the
later calls target unsupported data even if creation worked perfectly.

Retain each returned identifier and use the actual resource envelopes.
Creation returns {task}; listing returns {tasks}; deletion is bodyless. The
sequence should preserve the selected project relationship and a contrasting
task so that a broad accidental delete cannot appear successful merely
because the target vanished.

Inspect the current createApp injection seam and fixture setup before
choosing a database location. Use the existing isolated harness and close
resources after failures. Assert status, shape, and persisted effect for
each meaningful write, including the absence observation after 204. Do not
reset the personal application database to restore expected numeric IDs.

The modeled handoff offers an end-to-end contract sequence without requiring
a public listener. It distinguishes current execution receipts from this
designed scenario and keeps keyboard or layout claims outside its scope. A
successful integration chain would not, by itself, prove that the browser's
real request helper handles every transition.

### Rejected patch leaves both record and history coherent

A task has a known title and owner, then receives a patch containing a valid
replacement title and an invalid status. The route should reject the request
before updateTask, so neither the task nor a new updated activity should
reflect the rejected intent.

Checking only the 400 status would not expose a mutation performed before
validation. Checking only the title could miss a spurious activity insertion
if history were recorded outside the accepted operation. The useful contrast
is the before/after domain state under the same isolated connection, not a
global count influenced by another test.

Read patchTaskSchema, route parse order, transaction boundaries, and the
existing assertion style. Include the safe error envelope without asserting
unstable stack content or internal paths. If setup is unseeded, remember
that required settings still initialize; their presence is not proof that
the database was shared accidentally.

The modeled handoff classifies this as boundary and atomicity evidence. It
does not require a new mocking library or failure-injection service. If the
current harness cannot inspect activity directly, use the public dashboard
projection where it provides the relevant observation and state any
limitation rather than claiming unobserved table behavior.
