# Review 09: Owner text and intentional clearing

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-02-26.
Record: tabletop review.

## Deliberation 1

The modeled architecture perspective resisted turning an owner text field into an
account service. The existing requirement concerned attribution content, so
directory lookup, membership, invitations, and permission enforcement remained
outside the feature.

## Deliberation 2

The security perspective traced markup-looking owner content into rendering and
the test perspective separated clear from omit. Together these questions protected
both literal display and preservation during unrelated edits without pretending
the workshop had real user identities.

## Evidence selected for a current rerun

- [Feature-specific contrasts](../specifications/task-owners/acceptance.md).
- [Observation design](../specifications/task-owners/verification.md).
- [Relevant inspection method](../../.github/skills/flowdesk-security-review/SKILL.md).

## Perspective disposition

[Canonical independent-review obligations](../../AGENTS.md).

## Modeled worked cases

### Reviewing a convenient but invalid generic clear

A form refactor introduces a clear helper that serializes null for any empty
input. Applied to owner, it violates the current nonempty trimmed string
contract. The visible blank gesture already has a supported meaning:
TaskForm sends Unassigned. It does not remove a user relationship because no
account directory exists.

Inspect field initialization, submit normalization, taskFields.owner, and
updateTask's merge. A direct title-only PATCH omits owner and preserves it.
A direct null or whitespace owner is rejected. Those operations are not
interchangeable with the browser's explicit fallback even though all may be
described casually as leaving owner blank.

The proposed regression uses an actual nondefault attribution, clears
through the form, and then checks persisted Unassigned. Separate API cases
establish rejected null and omission preservation. Testing only the default
seed owner could falsely pass a reset bug, while a form-complete request
cannot prove partial semantics.

The modeled finding is bounded to normalization and caller intent. It does
not broaden types, change database nullability, add an identity provider, or
invent assignment permissions. If a length-limit difference is noticed
outside this change, record it accurately without turning it into an
unrelated repair demand.

The review handoff reports actual evidence scope and any missing keyboard or
error-recovery observation. It avoids fictional customer attribution and
does not claim that the authored example executed. The next role receives
three precise contrasts, not a generic instruction to make clearing
consistent across all controls.
