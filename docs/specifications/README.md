# Implemented feature history

Synthetic history; past outcomes are modeled, not production evidence.

Twenty existing journeys, each with specification, plan, acceptance, summary, verification, and decisions.
These are historical records, not a roadmap or an instruction to implement all features.

- 2025-06: [Project creation](project-creation/specification.md); Create a named grouping before assigning tasks to it.
- 2025-07: [Project editing](project-editing/specification.md); Correct a project label without changing the identity of its tasks.
- 2025-08: [Project archival](project-archival/specification.md); Mark a project as archived while preserving its historical task relationships.
- 2025-09: [Task creation](task-creation/specification.md); Capture a task under a selected project using the established task fields.
- 2025-10: [Task editing](task-editing/specification.md); Change an existing task without losing fields the editor did not touch.
- 2025-11: [Task deletion](task-deletion/specification.md); Remove a selected task and reconcile the visible collection safely.
- 2025-12: [Task status changes](task-status/specification.md); Move a task between the established todo, in_progress, and completed states.
- 2026-01: [Task priority editing](task-priorities/specification.md); Express a task's existing priority value consistently across editing and display.
- 2026-02: [Task owner editing](task-owners/specification.md); Edit owner attribution or return it to Unassigned without introducing accounts.
- 2026-03: [Task due dates](task-due-dates/specification.md); Keep due-date input, display, ordering, and overdue interpretation aligned.
- 2026-04: [Task search](task-search/specification.md); Narrow the task collection using the existing text-search interpretation.
- 2026-04: [Task status filtering](status-filter/specification.md); Show the selected status subset while preserving other active collection controls.
- 2026-05: [Task project filtering](project-filter/specification.md); Limit visible tasks by a stable project relationship rather than a mutable label.
- 2026-06: [Task priority filtering](priority-filter/specification.md); Display the chosen priority subset without changing task priorities.
- 2026-07: [Task sorting](task-sorting/specification.md); Order the existing visible collection predictably using supported sort choices.
- 2026-08: [Dashboard statistics](dashboard/specification.md); Summarize task state without changing the meaning of the underlying records.
- 2026-09: [Recent activity](recent-activity/specification.md); Present the established recent change history as a readable, bounded timeline.
- 2026-10: [Workspace settings](settings/specification.md); Persist defaultSort and showCompleted without globalizing every interface detail.
- 2026-11: [Error and recovery states](error-states/specification.md); Make existing failures understandable while preserving correct data and user intent.
- 2026-11: [Responsive workspace layout](responsive-layout/specification.md); Keep existing project and task journeys usable on narrow screens and enlarged text.
