# Workflow 07: Security review

Synthetic history; past outcomes are modeled, not production
evidence.

Natural-language procedure; not executable automation.

## Entry

Use for an independent examination of the changed local trust
boundary. Do not invent production incidents, authenticated
users, or enterprise tenancy guarantees.

## Topic procedure

### Step 1
Rediscover untrusted inputs independently: route identities,
query text, write JSON, and displayed project or task content.
Name which sink each can influence.

### Step 2
Check strict accepted-key validation and closed enum membership.
Identifier syntax is not existence, so follow both the validator
and the database lookup or assignment rule.

### Step 3
Trace SQL values into bindings and SQL identifiers into closed
mappings. Search wildcard escaping is a further literal-matching
concern, not a substitute for parameterization.

### Step 4
Inspect rendering as text versus interpreted markup. Keep
synthetic owner and task content separate from assumptions about
accounts, permissions, or an external directory.

### Step 5
Follow unexpected faults to the public error response.
Diagnostic context may exist internally without becoming a
response field or material copied into public notes.

### Step 6
Return concrete findings with trigger, consequence, path, and
evidence status. A scoped no-finding result still names untested
threat assumptions.

## Conditional handling

### Branch 1
If a probe would be destructive or cross a permission boundary,
do not execute it. Use permitted source evidence and label the
unexecuted concern.

### Branch 2
If one input check passes, do not infer safety for a different
sink. Binding, allowed identifiers, literal rendering, and safe
errors need their own observations.

## Role and methods

- [security-reviewer](../../.github/agents/security-reviewer.agent.md).
- [flowdesk-security-review](../../.github/skills/flowdesk-security-review/SKILL.md).
- [flowdesk-json-validation](../../.github/skills/flowdesk-json-validation/SKILL.md).
- [flowdesk-sql-queries](../../.github/skills/flowdesk-sql-queries/SKILL.md).

## Exit evidence

A distinct security receipt identifies checked boundaries,
demonstrated issues, residual exposure, and unexecuted probes.

## Protocol reference

[Stage ownership and final verification](../../AGENTS.md).

## Modeled worked cases

### Reviewing the dynamic query boundary

A task search change reaches several trust boundaries: query parsing, SQL
value binding, dynamic order expressions, and text rendering. Scope is the
local workshop application. Authentication, tenancy, and enterprise audit
are not silently assumed, and their absence is not hidden by a broad secure
verdict.

Rediscover taskQuerySchema and listTasks independently of the author's
summary. Search values are bound, literal LIKE metacharacters are escaped,
and sort/order choices map through accepted finite values. Each control
answers a different risk. A bound string does not certify identifiers, and
an allowlisted direction does not make arbitrary search concatenation safe.

Use harmless synthetic punctuation and a nonmatching contrast where
execution is available. Inspect rejection of unsupported keys before
mutation for write paths affected by the change. Negative probes stay
isolated and non-destructive; no external endpoint, credential source, or
real user data is needed.

Trace safe error handling separately so malformed input or unexpected SQLite
failures do not expose SQL, stack content, or local paths publicly. The
review report should not reproduce sensitive internal diagnostics merely to
demonstrate awareness. Record source inspection and actual request execution
as distinct evidence classes.

The modeled handoff lists concrete findings with trigger and consequence, or
a scoped no-finding result with assumptions. Optional hardening is separated
from required repair. The reviewer returns to consolidation without
launching specialists or granting a fresh remediation budget, and no probe
bypasses the task's permissions.

### Following stored text into more than one sink

A title resembling markup appears in Tasks and later in Dashboard
recentActivity. Deleting the task retains its activity title while taskId
becomes null. Security review must follow both presentation consumers
instead of assuming that checking the current table covers retained history
too.

Inspect actual React interpolation, accessible labels, and any
HTML-producing helper in the changed path. A snapshot's historical meaning
does not make its content trusted. Conversely, ordinary text rendering is a
meaningful boundary and should not be replaced with speculative claims of
code execution unsupported by a sink.

The evidence packet names the source of the text, transformations, sink, and
safe error behavior. If a browser observation is available, use harmless
content and record exactly what rendered. Static inspection alone is not
relabeled as an executed attack or proof of every browser configuration.

A concern outside the allowed test scope remains an unexecuted finding or
assumption. The workflow does not contact external exploit services,
discover credentials, or mutate real data. A local review should be
substantive without manufacturing a production incident, authenticated
actor, or threat model that the product lacks.

The modeled disposition can close the rendering concern while retaining a
separate documentation correction about audit meaning. That distinction
matters: created/updated/deleted snapshots are not an attributable user
audit trail. The final receipt communicates what was examined and what was
not, rather than a universal assurance based on one safe interpolation.
