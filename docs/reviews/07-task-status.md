# Review 07: Status transitions under an active filter

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-12-30.
Record: tabletop review.

## Deliberation 1

The modeled product perspective challenged a disappearing row under an active
status filter. The data perspective established that the task still existed with
its newly saved status, making the disappearance correct membership behavior
rather than lost data.

## Deliberation 2

The review rejected serializing a readable status label back to the server. It
retained the wire enum and evaluated text and color presentation separately. This
allowed clearer copy without introducing another accepted stored status.

## Evidence selected for a current rerun

- [Feature-specific contrasts](../specifications/task-status/acceptance.md).
- [Observation design](../specifications/task-status/verification.md).
- [Relevant inspection method](../../.github/skills/flowdesk-react-state/SKILL.md).

## Perspective disposition

[Canonical independent-review obligations](../../AGENTS.md).

## Modeled worked cases

### Correct disappearance needs understandable feedback

A status review starts with an in-progress task under an in_progress filter
and a one-field inline update to completed. The accepted result no longer
satisfies the active query. Keeping it in the list as a special case would
make displayed filter state inaccurate, even if it made success easier to
see.

Trace option value, status PATCH, accepted response, revision, and refetch.
The readable label and wire enum differ in spelling, so tests must inspect
the intended value rather than send display text. A direct API intersection
of completed status and showCompleted=false can be empty without violating
query composition.

A useful fixture preserves a second in-progress task and confirms the
changed ID in a neutral view. That separates correct persistence from
membership and avoids treating any shorter list as successful targeting. The
dashboard's completed count is global corroboration, not a replacement for
record identity.

Accessibility review must separately consider feedback and focus if the
acted-on row leaves. Product meaning does not authorize resetting every
filter or pretending the task is still in progress. Performance review can
examine refresh work without turning the same event into evidence of
measured speed.

The modeled code-review disposition identifies no defect in correct
exclusion itself, while retaining concrete concerns if feedback or targeting
is broken. It does not add workflow states, transition permissions, or
automatic task moves. Only actual current execution can mark the proposed
interaction observed.
