# Review 06: Deletion transport and row reconciliation

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-11-27.
Record: tabletop review.

## Deliberation 1

The modeled server perspective considered a 204 sufficient until the frontend
perspective traced the helper's unconditional JSON parsing. The review
distinguished server success from end-to-end success: an empty body is correct
here, so the caller must not reinterpret it as a parse failure.

## Deliberation 2

The accessibility perspective asked what remained focused after the selected row
disappeared. This was retained as a distinct interaction observation rather than
assumed from the successful DELETE. No undo service or project cleanup behavior
was added to resolve the question.

## Evidence selected for a current rerun

- [Feature-specific contrasts](../specifications/task-deletion/acceptance.md).
- [Observation design](../specifications/task-deletion/verification.md).
- [Relevant inspection method](../../.github/skills/flowdesk-rest-endpoints/SKILL.md).

## Perspective disposition

[Canonical independent-review obligations](../../AGENTS.md).

## Modeled worked cases

### Persistence removal and readable history can coexist

A hypothetical review finding claims deletion failed because Dashboard still
displays the old task title in recentActivity. That conclusion confuses the
primary task record with retained snapshot history. Deleting the task sets
the activity relationship to null while preserving readable title content.

Inspect deleteTask, the activity foreign key, recordActivity, dashboard
projection, and request's 204 branch. The operation has several observable
boundaries: bodyless success, later task absence, another task remaining,
and retained historical text. None can be substituted for all the others.

The synthetic fixture keeps a second similarly named task so identity
mistakes are visible. It also observes cancellation separately: cancel
should send no request. A rejected delete retains confirmation context and
safe error feedback; success closes and refreshes. An error caused by
attempted JSON parsing after 204 is a client failure, not proof of failed
persistence.

The modeled disposition rejects a proposed cascade that would erase history
merely to make the mistaken assertion pass. It also rejects adding a
response body to mask an incorrect parser. Any actual repair should follow
the demonstrated boundary and preserve transaction coherence.

The handoff is a set of small falsifiable observations with actual execution
status left to the current receipt. It invents no undo, trash, restore
endpoint, real incident, or authenticated audit actor. Readable task
snapshots are intentionally narrower than a full enterprise deletion ledger.
