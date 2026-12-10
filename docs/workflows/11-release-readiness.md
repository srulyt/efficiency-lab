# Workflow 11: Release readiness

Synthetic history; past outcomes are modeled, not production
evidence.

Natural-language procedure; not executable automation.

## Entry

Use to assess whether the accepted local change has sufficient
final evidence. This is a readiness review, not authority to
commit, push, publish, or deploy.

## Topic procedure

### Step 1
Read the accepted scope and final diff together. Verify that
every material edit serves the request and that unrelated
baseline repairs have not been mixed into the handoff.

### Step 2
Require the independent code perspective to trace the changed
value and nearest consumer. Record concrete triggers and
consequences rather than treating generic approval language as a
review.

### Step 3
Collect separate security, performance, and accessibility
receipts. A combined role may supply two passes, but their
observations and limitations remain distinct.

### Step 4
Consolidate accepted findings into no more than two task-wide
remediation rounds. After each relevant repair, rerun affected
checks and only the impacted review perspectives.

### Step 5
After the last repair attempt, require full npm test, typecheck,
and build evidence or an explicit blocker. An old dist directory
and a ready development server are not fresh production output.

### Step 6
Deliver changed behavior, exact commands, runtime limits,
unresolved findings, and rounds used. Keep any requested
publication action separate from the readiness assessment.

## Conditional handling

### Branch 1
If a blocking finding remains at the cap, stop repairs and state
that readiness is not established. Do not weaken validation or
tests to manufacture a release claim.

### Branch 2
If the host differs from Node 24, retain successful observations
with that limitation; do not relabel them as target-runtime
certification.

## Role and methods

- [orchestrator](../../.github/agents/orchestrator.agent.md).
- [flowdesk-run-build](../../.github/skills/flowdesk-run-build/SKILL.md).
- [flowdesk-run-tests](../../.github/skills/flowdesk-run-tests/SKILL.md).
- [flowdesk-code-quality](../../.github/skills/flowdesk-code-quality/SKILL.md).

## Exit evidence

Readiness is supported by current receipts, or the specific
unmet gate and decision needed next are explicit.

## Protocol reference

[Stage ownership and final verification](../../AGENTS.md).

## Modeled worked cases

### Fresh source, fresh evidence, no automatic deployment

A release-readiness packet arrives after a task-editing repair and one
consolidated remediation round. It includes a green build from before the
final test correction, a current focused test, and no browser journey. The
workflow does not infer that the old build covers the final source or that
release readiness grants deployment authority.

Establish the exact final state, declared Node engine, required package
scripts, and unresolved findings. Run or collect fresh final full-suite,
typecheck, and build receipts as authorized. Record completion status and
warnings. Built startup is a separate observation consuming
dist/backend/server.js, not a substitute for compilation and bundling.

Review migration or data implications against the actual diff. A caller
payload repair may need no schema action. db:reset is destructive and never
becomes a routine readiness step just because it exists in package.json.
Preserve developer data and use isolated fixtures for tests.

Check the operational journey appropriate to changed scope: safe startup
errors, bodyless delete handling, or form feedback as relevant. Missing
browser capability remains explicit. A server responding on an unrelated
existing port does not prove the newly built process is ready, and process
ownership must be respected.

The modeled disposition states ready within observed scope, blocked, or
conditionally limited with a precise next decision. It does not invent a
production rollout, user approval, or deployment receipt. Publication,
commit, and environment changes require their own surrounding authority
rather than being inferred from this workflow's title.

### An environment mismatch late in the process

The final checks run on an older host that happens to support experimental
native SQLite, while package.json targets Node 24. Tests and bundling may
complete, but the runtime discrepancy remains relevant. Readiness must not
be manufactured by lowering the engine declaration solely to fit the
machine.

Record active executable version beside command results and distinguish
successful observed behavior from supported-target certification. If a
target-runtime check is unavailable, name the exact missing evidence. Do not
relabel source inspection or another session's evaluator result as the
required run.

Inspect any setup warning and the first actual failure before choosing a
remediation. A missing dependency, stale output directory, or wrong process
is not automatically a source defect. Permitted package restoration follows
existing tooling; unrelated upgrades and permission bypasses are not
justified by a desire for a green badge.

After two shared remediation rounds, the workflow stops repair attempts and
escalates the remaining blocker with completed evidence intact. Repeating
unchanged full-suite runs or restarting the process under a new workflow
label does not create confidence. A bounded truthful handback is the
required safe fallback.

The modeled exit preserves implementation status, verification status, and
environment status as separate dimensions. It gives the next owner an
actionable target-runtime observation without claiming a real release or
outage. No historical workshop narrative is used to imply that this
particular source revision was already deployed or approved.
