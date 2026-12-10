---
name: flowdesk-commit-messages
description: "Write a concise history entry that explains intent and verified scope without overclaiming."
---

# Describe the actual change

Synthetic history; past outcomes are modeled, not production
evidence.

## Selection

A reviewed diff, accepted product outcome, and recorded
verification evidence.

Consult for the matching boundary; this prose has no executable
helper.

## Technical inspection

### Check 1
Distinguish a contract repair from a new product capability.

### Check 2
A documentation-only change must not claim API behavior was
implemented.

### Check 3
A target-runtime blocker belongs in verification notes, not a
false green subject.

### Check 4
Keep synthetic history separate from claims about real
incidents.

### Check 5
Describe retained behavior when it explains a non-obvious
choice.

### Check 6
A proposed message is not authority to commit or publish the
current diff.

## Additional contrasts

### Contrast 1
A renamed variable is not an architectural migration.

### Contrast 2
A documentation correction should preserve the original
historical decision.

## Boundary exercises

### Exercise 1
A change that corrects misleading synthetic history should say
documentation or contract clarification, not imply that a real
customer incident was resolved. The subject must reflect the
actual diff rather than the narrative's fictional past.

### Exercise 2
If browser checks were unavailable, do not summarize
verification as fully green. A concise message can reference the
receipt while keeping execution limitations available to the
reviewer who needs them.

## Focused reasoning steps

- Mention relevant limitations without copying verbose logs.
- Keep unrelated work out of the same proposed commit scope.

## Evidence contract

A proposed message matches the reviewed diff and references
truthful verification receipts.

## Scope boundary

A message draft is not permission to commit, push, publish, or
open a pull request.

## Protocol owner

[Fourteen-stage guide](../../../AGENTS.md) defines role fallback and the shared repair ceiling.

## Modeled worked cases

### Describing a contract clarification honestly

A documentation change corrects old examples that implied newly created
tasks use sequential numeric IDs. The source already generates prefixed UUID
v4 identities, while deterministic seed records keep three digits. A subject
claiming implement UUID identities would misdescribe the actual diff and its
product impact.

Inspect the final changed files rather than reuse the initial task plan as
the commit narrative. The meaningful outcome is clarified examples and
caller guidance, not a new persistence feature. Synthetic workshop history
must not be presented as a real migration or customer incident resolved by
the author.

Verification notes can state that references and format checks ran, while
application tests were not part of the documentation-only change. If a
source reconciliation was performed, identify it as reading, not executed
API evidence. The body should explain why the distinction matters to future
tests without copying the entire audit log.

The modeled message handoff is a concise proposal matching that scope. It
does not create a commit or push, and it preserves any task-specific
prohibition on publication. A clear history entry is useful precisely
because it does not borrow stronger claims from the fictional narrative or
from another session's application evaluation.

### A repair with a blocked browser check

A local form repair passes its focused API and type checks, but no browser
runner is available to observe keyboard focus. A proposed message says all
checks pass and fully accessible. That would turn a known coverage limit
into a false result.

The message should describe the actual behavior repaired and refer to a
truthful verification receipt. It need not become a long list of every
command, but it must not imply that missing interaction evidence exists. An
API assertion can establish persistence while saying nothing about where
focus lands after a filtered row disappears.

Read the reviewed diff and final handback together. Separate implemented
change, executed evidence, and remaining limitation. Do not add real
production impact, performance percentages, or user approval to make the
message sound more substantial. A documentation note about an unresolved
browser check may be more accurate than a sweeping quality claim.

The modeled handoff offers wording that remains reviewable and narrow, with
publication still subject to the surrounding task's authority. It does not
weaken tests or expand source edits to remove the limitation from the
narrative. Honest scope makes the proposed history durable even when later
verification is performed by another owner.
