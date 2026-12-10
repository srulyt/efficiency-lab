# Review 04: Creation validation precedes persistence

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-09-25.
Record: tabletop review.

## Deliberation 1

The modeled test perspective found that a one-project fixture could not
discriminate a selected relationship from an implementation that always used the
first project. The revised evidence design introduced a contrasting project
instead of adding many redundant successful submissions.

## Deliberation 2

The frontend perspective then asked whether a saved task must appear under an
incompatible active filter. The product interpretation preserved the filter and
separated success feedback from row membership. This avoided a reset-all side
effect masquerading as better creation feedback.

## Evidence selected for a current rerun

- [Feature-specific contrasts](../specifications/task-creation/acceptance.md).
- [Observation design](../specifications/task-creation/verification.md).
- [Relevant inspection method](../../.github/skills/flowdesk-json-validation/SKILL.md).

## Perspective disposition

[Canonical independent-review obligations](../../AGENTS.md).

## Modeled worked cases

### Acceptance must precede both persistence and feedback

A fictional task-creation review considers a form that closes in finally
after POST. A successful request would look normal, but rejection of an
archived project assignment would discard the draft and imply completion.
The issue crosses form feedback and validation without requiring a new
endpoint.

Inspect TaskForm's submit, request's {task} consumer, createTaskSchema,
assignment check, and transactional task/activity insert. Owner blank
normalization and dueDate null are different transformations. A generic
empty-to-null helper would make a routine blank owner invalid before the
assignment question is even reached.

Use a populated description and an archived project contrast in isolated
data. Rejection must leave no new task or creation activity; the browser
draft should remain available. On a valid active-project attempt, retain the
returned UUID-prefixed task ID rather than predict the next numeric seed
suffix.

The review separates lower-layer acceptance from actual keyboard feedback.
An API assertion can establish no write on rejection, while browser
operation establishes draft preservation and focus. A TypeScript pass cannot
stand in for either runtime result merely because all fields have declared
types.

The modeled disposition asks for success-only closure if the proposed change
broke that boundary and otherwise records scoped no finding. It excludes
account provisioning, notifications, and project lifecycle redesign. No
production incident or executed test is claimed by this synthetic
deliberation; the handoff specifies the evidence that would justify the
conclusion.
