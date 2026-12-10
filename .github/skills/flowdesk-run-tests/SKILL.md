---
name: flowdesk-run-tests
description: "Produce trustworthy test evidence without endless retries or unauthorized fixture mutation."
---

# Run bounded verification checkpoints

Synthetic history; past outcomes are modeled, not production
evidence.

## Selection

Root npm test plus the repository's documented targeted selector
when one exists.

Consult for the matching boundary; this prose has no executable
helper.

## Technical inspection

### Check 1
npm test invokes vitest run, not watch mode.

### Check 2
A targeted selector must be recorded with its selected scope.

### Check 3
The three full-suite checkpoints have different evidence roles.

### Check 4
Classify baseline failure before attributing it to a new diff.

### Check 5
One repair round can address consolidated findings from several
perspectives.

### Check 6
Do not restart the shared two-round budget when another role
contributes a finding.

## Additional contrasts

### Contrast 1
An unavailable browser runner is not a passing browser test.

### Contrast 2
A runtime mismatch belongs in the receipt even when tests pass.

## Boundary exercises

### Exercise 1
A focused selector can establish the intended regression quickly
after an edit, but the integrated checkpoint still requires the
root suite. Record those executions separately rather than
letting a targeted green line stand for both.

### Exercise 2
When a repair changes a shared validator, revisit the related
rejected-request assertions as well as the new positive case.
The finite round budget limits repetition, not the relevance of
the chosen evidence.

## Focused reasoning steps

- Distinguish a hung process from a suite that completed with
  failures.
- Use no more than two remediation rounds and stop with
  unresolved evidence afterward.

## Evidence contract

A test receipt includes exact command, runtime, scope, exit
status, and unresolved limitations.

## Scope boundary

A test runner has no authority to alter credentials or bypass
permissions.

## Protocol owner

[Fourteen-stage guide](../../../AGENTS.md) defines role fallback and the shared repair ceiling.

## Modeled worked cases

### Targeted green is not the integrated checkpoint

A focused validator selector passes after a repair to unknown-field
handling. That is strong evidence for the selected contrast, but callers of
the same schema also include creation, full-form editing, and inline status
changes. The required integrated checkpoint still runs the root suite.

The distinction prevents a common reporting error: substituting one green
line for all verification. It also prevents the opposite mistake of
repeatedly rerunning the entire suite before any local hypothesis is
checked. Focused evidence and full-suite evidence have different roles at
meaningful stages.

Record the exact selector, selected scope, runtime, and exit result. After
the coherent change, run npm test once and classify any failures. Following
the final permitted repair, run the full suite, typecheck, and build. A
watch process that remains active is not a completed test receipt, and an
unavailable browser runner remains a separate limitation.

The modeled handoff keeps those receipts distinct and counts remediation
globally. If another perspective discovers a related issue, it joins
consolidated findings rather than starting two more rounds. The skill is
designed for finite confidence, not repeated unchanged executions until a
flaky success appears or resource limits are exhausted.

### Baseline failure before the first source edit

The first root test invocation fails during setup because the active runtime
or dependency installation is unsuitable. No source has changed yet. Calling
the result a regression would misattribute cause, while silently skipping it
would erase the baseline needed to interpret later evidence.

The next step is a bounded classification: identify the actual command,
prerequisite, and first meaningful failure. Do not repair unrelated source
just to make setup easier, and do not lower the engine declaration or reset
a personal database. Follow the task's existing authority for any
installation or environment change.

If a permitted alternative provides partial evidence, record exactly what it
covers and what remains blocked. A source-reading check or type-only command
does not become a full API suite. Keep the intended final checkpoints in the
ledger so later successful setup can be compared honestly rather than
treated as if the original command had passed.

The modeled handoff preserves the blocker and the smallest required next
decision. It does not claim that tests passed, fabricate a previous terminal
log, or abandon all useful reasoning. Finite execution and truthful scope
allow progress without turning an environment limitation into either a false
product defect or a false completion statement.
