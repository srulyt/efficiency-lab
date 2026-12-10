---
name: flowdesk-rest-endpoints
description: "Keep methods, response shapes, and failure semantics consistent with existing clients."
---

# Preserve HTTP endpoint contracts

Synthetic history; past outcomes are modeled, not production
evidence.

## Selection

Project, task, dashboard, and settings requests under /api.

Consult for the matching boundary; this prose has no executable
helper.

## Technical inspection

### Check 1
Project and task POST responses use 201; PATCH responses return
the accepted item.

### Check 2
Settings GET and PATCH return raw Settings objects.

### Check 3
The health route returns status ok and does not establish
business-path correctness.

### Check 4
DELETE task has no decoded response object.

### Check 5
An invalid identifier is a 400 boundary failure; a valid missing
identity is a 404 lookup result.

### Check 6
Keep these distinctions explicit instead of normalizing all
methods into one imagined response shape.

## Additional contrasts

### Contrast 1
DELETE /api/tasks/task-001 does not return {task}.

### Contrast 2
A missing item must not be reported as a successful no-op unless
the current contract says so.

## Boundary exercises

### Exercise 1
A successful settings patch returns defaultSort and
showCompleted directly. Adding a settings wrapper for symmetry
would change a working caller contract even though the same data
remains somewhere in the response.

### Exercise 2
A syntactically valid but nonexistent task identity reaches
lookup and yields not found. A malformed identity fails
validation earlier; combining those cases into one test can hide
which boundary actually rejected the request.

## Focused reasoning steps

- Treat PATCH as partial input rather than replacement of
  omitted fields.
- Keep a 204 deletion response bodyless and avoid unconditional
  JSON parsing.

## Evidence contract

An integration assertion checks status, headers where relevant,
and the exact public shape.

## Scope boundary

Do not create a project DELETE route for archival.

## Protocol owner

[Fourteen-stage guide](../../../AGENTS.md) defines role fallback and the shared repair ceiling.

## Modeled worked cases

### Three successful operations, three representations

A client utility is tested against task creation, settings save, and task
deletion. All are successful writes, but their responses differ: creation
returns 201 with {task}, settings returns its raw accepted object, and
deletion returns 204 with no representation. A universal unwrap-and-parse
path cannot describe them correctly.

The design choice is explicit contracts at call sites rather than a
fictitious common payload. Returning an empty object for deletion would mask
a helper problem by changing the API. Adding a settings envelope would break
a consumer that already reads defaultSort directly. Success status is
necessary evidence but insufficient shape evidence.

Inspect the three routes and the actual request helper branch before writing
expectations. For creation, retain the returned identifier. For settings,
compare the raw fields. For deletion, avoid JSON decoding and establish
later absence in the task collection. These observations can share a harness
without sharing an invented response schema.

The modeled transport handoff keeps method, status, and representation
together in the contract ledger. It does not add resource-version
negotiation or a new API client dependency. The reviewer receives concrete
contrasts that would fail if stylistic consistency were allowed to replace
the application's deliberate public differences.

### Malformed identity versus a missing record

A direct caller patches a task with an identifier that does not fit the
accepted prefix-plus-numeric-or-UUID syntax. Another request uses a
syntactically valid task identity that is not stored. Both fail, but the
first is invalid input and the second is a missing resource.

Collapsing the cases into one generic not-found test would obscure
validation order. Conversely, treating every string as a valid identifier
would broaden the boundary and might expose persistence assumptions. The
current route parses params before calling getTask through updateTask, so
the distinction is observable without a new endpoint.

Read taskIdSchema, the PATCH route, notFound, and createApp's error mapping.
Assert safe error shape and status for each case using isolated data. Do not
invent a numeric next-ID generator; a newly created task supplies a
UUID-prefixed identity that callers should retain from its response.

The modeled handoff records two separate negative scenarios and unchanged
persistence. It avoids claiming that syntax checks provide authorization or
existence. This narrow explanation makes error semantics reviewable while
preserving the local workshop's actual threat and product scope rather than
importing an enterprise identity model.
