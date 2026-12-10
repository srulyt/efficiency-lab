# An untouched owner differs from a cleared owner

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2026-02-12.
Record: focused maintenance knowledge.

## Working distinction

Clearing the owner input is a frontend gesture, not a nullable
API operation. TaskForm normalizes the empty draft to Unassigned
before sending it.

## Source interpretation

The API accepts a trimmed nonempty string up to 100 characters.
Sending an empty string, whitespace alone, or null directly is
invalid. Omitting owner in a partial patch is valid and
preserves its prior text.

## Discriminating evidence

This distinction corrects an overly generic historical phrase
about clearing optional fields. Owner is required in a stored
Task even though the form lets the input look blank.

## Overgeneralization to avoid

There is no account directory behind the field. Treat names in
seed data as fictional display text, not authenticated
identities.

## Counterexample

A direct patch with owner omitted is the clean preservation
contrast. A browser form that always includes owner cannot alone
demonstrate how the server handles an absent property.

## Reproduction boundary

A blank form input can still be a valid user gesture because the
form normalizes it. Testing that gesture must not weaken the
separate server rule rejecting empty attribution strings.

## Change implication

Use synthetic labels that visibly differ from Unassigned when
testing retention. Starting with the default would let a
resetting implementation satisfy the apparent assertion without
preserving the original value.

## Additional compatibility qualification

The stored Unassigned value is ordinary domain text, not an
absent relationship. Avoid tests that assume it has a user ID,
special table row, or account-level permission semantics.

## Trace capsule

- Entry: `src/frontend/forms.tsx`
- Boundary: `PATCH /api/tasks/:id`
- Inspection symbol: `patchTaskSchema`
- Source reconciliation: 2026-12-10
- Test execution: not inferred from reading

## Focused reader checklist

- Normalize a blank draft.
- Reject direct null owner.
- Preserve an omitted owner.

## Related canonical records

- [Decision rationale](../adr/014-owner-as-field.md).
- [Acceptance ledger](../specifications/task-owners/acceptance.md).
- [Focused method](../../.github/skills/flowdesk-forms/SKILL.md).

## Residual boundary

Unassigned is not treated as a synthetic account. It is the
nonempty text chosen by the form for an empty attribution draft,
with ordinary display and persistence behavior.

## Modeled worked cases

### Attribution text is not an account relationship

A task owner is edited from Morgan to Unassigned in a synthetic example. No
user record is created or removed, and no notification or permission changes
follow. The field stores trimmed nonempty attribution text. Naming it owner
does not supply an account system behind the input.

The browser's blank draft maps to Unassigned. Direct null, empty, or
whitespace-only owner is invalid, while omission in PATCH preserves
attribution. A generic clear action must choose the existing explicit
fallback rather than assume that clearing every visible control serializes
null.

Inspect TaskForm submit and taskFields.owner, then contrast a full form
reset, direct rejected null patch, and title-only patch. Begin with a
nondefault owner so preservation can fail meaningfully. Read the actual
stored result instead of inferring success from a closed modal.

The modeled handoff clarifies the limited product meaning and gives
acceptance distinct examples. It does not introduce user deletion, identity
lookup, membership synchronization, or authorization. If a future request
truly needs assigned accounts, that is a new domain decision, not a hidden
consequence of repairing the existing free-text field.
