# Workflow 02: Bug fixing

Synthetic history; past outcomes are modeled, not production
evidence.

Natural-language procedure; not executable automation.

## Entry

Use for an observed mismatch in an already implemented journey.
Start with evidence of a symptom, not a presumed rewrite or an
invented production incident.

## Topic procedure

### Step 1
Describe expectation, observation, caller context, and a minimal
fixture contrast. Include filters, settings, and clock
assumptions when they can change what a missing row or count
means.

### Step 2
Reproduce through the narrowest existing harness that crosses
the suspected boundary. A status-code check cannot explain a
client parsing exception after successful deletion.

### Step 3
Classify baseline, environment, stale test, and behavior
regression separately. Read setup before replacing an expected
count or broadening accepted input.

### Step 4
Trace one causal path from the failure to its nearest owner. An
owner reset during title editing requires examining payload
presence and merge semantics, not adding account infrastructure.

### Step 5
Add or adjust one discriminating regression assertion, repair
the demonstrated cause, and rerun the affected selector before
the integrated full-suite checkpoint.

### Step 6
Review for neighboring consequences introduced by the repair.
Keep unrelated pre-existing defects in the handback instead of
turning a local correction into open-ended maintenance.

## Conditional handling

### Branch 1
If the issue is merely an active filter excluding the changed
task, explain the preserved state and membership result before
proposing source changes.

### Branch 2
If a second repair round still leaves the failure unresolved,
stop and retain the counterexample, current source scope, and
exact result rather than retrying unchanged commands.

## Role and methods

- [test-engineer](../../.github/agents/test-engineer.agent.md).
- [flowdesk-interpret-tests](../../.github/skills/flowdesk-interpret-tests/SKILL.md).
- [flowdesk-implementation-plan](../../.github/skills/flowdesk-implementation-plan/SKILL.md).

## Exit evidence

A demonstrated mismatch is repaired with relevant evidence, or
its unresolved cause and bounded next investigation are
preserved.

## Protocol reference

[Stage ownership and final verification](../../AGENTS.md).

## Modeled worked cases

### Literal punctuation produces surprising search results

A modeled bug report says that searching for an underscore matches unrelated
task titles. Establish the visible phrase, supported search fields, active
predicates, and expected literal meaning before changing SQL. A result list
with ordinary words alone cannot reveal whether wildcard interpretation
caused the complaint.

Build a compact isolated contrast: a task containing a literal underscore,
one with an ordinary character in that position, and another excluded by
project. Record IDs and expected membership. The baseline should reproduce
the behavior through the actual API or classify it as already corrected, not
rewrite the report to fit whichever result appears.

Trace debounced browser input, taskQuerySchema, listTasks's escaped LIKE
value, and bindings. Structural parameterization and literal matching are
different checks. If current source already escapes the character correctly,
investigate the caller or stale environment rather than removing binding or
broadening accepted search syntax.

The smallest repair follows the demonstrated cause. A new search service,
client-side copied collection, or repository-wide string utility is not a
default response. Add one focused regression that fails under the faulty
interpretation, then run the relevant selector and integrated suite before
independent review.

The modeled handback distinguishes reproduced defect, source-correct but
unobserved report, and environment mismatch. It preserves other predicates
and does not infer a production incident from synthetic text. Any late
finding joins the shared remediation budget; a reviewer cannot restart
unlimited bug-fixing rounds under a different label.

### A delete button reports failure after persistence succeeds

A second modeled bug begins with a confirmed task delete, an HTTP 204, and a
visible error. The task is absent from a later neutral collection read.
Those observations narrow the fault: the deletion itself may be correct
while the client mishandles the bodyless success or subsequent state
transition.

Inspect the actual helper used by this button rather than assume every
caller shares request. The accepted helper branches on 204 before JSON
decoding. A stale built bundle, alternate helper, or changed path could
explain disagreement, but each remains a hypothesis until evidence
distinguishes it.

Keep another task in the fixture and retain the deleted ID. This proves
correct targeting separately from response handling. Check deleteBusy
cleanup and success-only closing, because a secondary parsing error can
leave the confirmation visible even after persistence changed. Recovery must
not send an uncontrolled series of repeated deletes.

Do not repair the symptom by adding a JSON body to the server's 204
response. That would violate the established contract and hide the caller
defect. Once a bounded correction is made, rerun the discriminating client
observation and the integrated checks relevant to changed source.

The modeled closure explains which claim each receipt supports: request
status, later absence, client feedback, and focus. If a browser was
unavailable, only the first two may be observed. The final record carries
the unexecuted portion honestly, preserving product meaning and finite
investigation instead of turning incomplete evidence into a universal pass.
