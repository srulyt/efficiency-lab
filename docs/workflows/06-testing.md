# Workflow 06: Testing

Synthetic history; past outcomes are modeled, not production
evidence.

Natural-language procedure; not executable automation.

## Entry

Use to select and execute evidence at baseline,
integrated-change, and final checkpoints. tests/backend.test.ts
and fixtures/seed.ts are the current concrete entry points.

## Topic procedure

### Step 1
Read the actual Vitest setup and fixture ownership. Use an
injected isolated database and retain returned IDs rather than
relying on another test to create a numeric seed identity.

### Step 2
Choose contrasts that can falsify competing interpretations. One
record satisfying every filter cannot distinguish intersection
from OR, and an empty owner cannot prove preservation.

### Step 3
Record baseline npm test and typecheck results before edits.
Pre-existing or environment failures remain visible without
automatically becoming task scope.

### Step 4
After the coherent change, run the focused regression evidence
and then the root suite. Keep targeted selector scope distinct
from a full-suite result.

### Step 5
After the final permitted repair, run npm test, npm run
typecheck, and npm run build. Capture the active runtime,
completed exit result, and meaningful limitation for each.

### Step 6
Separate API, unit, source-reading, and browser claims. A
correctly typed request helper cannot prove runtime JSON
validity, and a passing route test cannot prove keyboard focus.

## Conditional handling

### Branch 1
If a fixed date assertion depends on the real day, repair the
clock assumption only when that matches product meaning; do not
change expected business behavior merely to obtain green.

### Branch 2
If a runner or Node 24 is unavailable, record the exact blocker
and any permitted partial evidence. Never convert an unexecuted
check into an implied pass.

## Role and methods

- [test-engineer](../../.github/agents/test-engineer.agent.md).
- [flowdesk-unit-tests](../../.github/skills/flowdesk-unit-tests/SKILL.md).
- [flowdesk-integration-tests](../../.github/skills/flowdesk-integration-tests/SKILL.md).
- [flowdesk-run-tests](../../.github/skills/flowdesk-run-tests/SKILL.md).

## Exit evidence

Receipts state what actually ran, which acceptance it covers,
and which behaviors or capabilities remain unverified.

## Protocol reference

[Stage ownership and final verification](../../AGENTS.md).

## Modeled worked cases

### Proving filter intersection rather than test volume

The testing workflow receives a task-filter change and starts with its
observable claim: all supplied predicates compose by AND. A one-row happy
path is rejected as insufficient design, because it would pass if only one
predicate were applied. More equivalent rows would not improve that
discrimination.

Construct a compact truth table using independent project, status, priority,
and supported search-field contrasts. Retain expected identities, not only
count. A record matching search in owner should be included; one matching
only a project label should not gain membership from that label. Dates and
ordering are kept out unless they distinguish the changed behavior.

Choose the current API harness for predicate semantics and the existing
browser path for control serialization, debounce, and reset behavior. The
explicit Clear filters action resets more than an individual selector but
retains sort. Those are UI semantics, not reasons to alter the backend's
accepted intersection.

Run the focused selector first, then the complete root suite at the
integrated checkpoint. Preserve baseline and final receipts with the actual
runtime. A test failure is classified from setup and first causal assertion
before expectations or product code are edited.

The modeled handoff explains why the fixture can fail under plausible wrong
implementations. It reports any unexecuted browser journey and does not
install a second runner for appearance. Confidence is proportional to
meaningful contrasts and honest scope, not the total number of generated
examples or a green screenshot.

### Separating correctness, environment, and final evidence

A second testing situation begins with native SQLite available on a host
older than the declared Node engine. Some integration cases execute, but the
runtime differs from the supported target. The workflow records that fact
before interpreting green results as full environment certification.

The test receipt includes command, selector or full-suite scope, completed
exit status, runtime, and relevant fixture/clock. A watch process is not a
finished run. A source-reading check or typecheck is not relabeled as the
API suite when setup is blocked.

If dependencies are missing, the failure is a prerequisite observation, not
an application regression. Any permitted restoration follows task authority
and existing package tooling. Do not lower strict checks, weaken engine
requirements, or reset a personal database to turn setup green. Isolated
connections are the existing fixture seam.

After a coherent repair, integrated execution establishes current behavior,
and final full-suite, typecheck, and build cover the final source state. An
earlier run cannot cover a later remediation. If a perspective discovers
another related gap, it enters the same finite consolidated round budget
rather than starting a private test loop.

The modeled exit can include partial valid evidence and a precise remaining
blocker. It does not borrow the instructor evaluator's scores as learner
history or claim historical commands ran. This preserves a usable chain from
requirement to fixture to observation without converting planned checks into
completed receipts.
