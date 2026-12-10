---
name: flowdesk-explore-repository
description: "Build a reproducible map of the code that actually handles one behavior."
---

# Explore a bounded behavior slice

Synthetic history; past outcomes are modeled, not production
evidence.

## Selection

src/frontend, src/backend, src/shared/types.ts,
tests/backend.test.ts, and fixture entry points.

Consult for the matching boundary; this prose has no executable
helper.

## Technical inspection

### Check 1
The backend has eight TypeScript files, not a network of
independent services.

### Check 2
Begin API tracing at apiRoutes; createApp mounts it under /api.

### Check 3
FlowDeskDatabase owns query construction, mapping, and
transactional task writes.

### Check 4
TaskForm and PreferencesForm share forms.tsx but have different
persistence meanings.

### Check 5
The frontend has nine direct files including styles.css; screen
names are navigational evidence.

### Check 6
Treat existing source size as a reason to follow the concrete
path, not create artificial research branches.

## Additional contrasts

### Contrast 1
A fixture identifier is stable even if a test changes insertion
order.

### Contrast 2
A test title is weaker evidence than the assertion it contains.

## Boundary exercises

### Exercise 1
Start at an inline status selector and follow changeStatus,
request, the PATCH route, patchTaskSchema, updateTask, and
revision-driven refresh. Stop once that chain explains the
behavior instead of scanning unrelated modal styling.

### Exercise 2
For a dashboard count question, start at DashboardData
consumption and inspect the aggregate query. The task table's
local filters are not part of that request, so searching their
state alone cannot explain the total.

## Focused reasoning steps

- Find the smallest existing test exercising the same path.
- Record path and symbol evidence, separating observation from
  inference.

## Evidence contract

A short source map identifies the initiating event, request,
validator, SQL operation, and response consumer.

## Scope boundary

Discovery is read-only and cannot authorize unrelated cleanup.

## Protocol owner

[Fourteen-stage guide](../../../AGENTS.md) defines role fallback and the shared repair ceiling.

## Modeled worked cases

### Following an inline status change

Begin with the status select in Tasks rather than searching every occurrence
of completed. Its handler closes over a Task and calls changeStatus, which
issues a one-field PATCH through request. This is a different caller shape
from the full editable payload submitted by TaskForm, even though both reach
the same endpoint.

The route parses the task identifier and patch schema before updateTask
reads the stored record. The data method merges accepted input, updates
updatedAt, and records an activity snapshot inside the transaction. On
success, the frontend increments the shared revision so the active query is
fetched again. The row may no longer satisfy that query.

A useful source map records those actual symbols and the point where
identity remains stable. It also names the request helper's error behavior
and the nearest existing partial-update assertion. Do not copy every route
or treat a file list as an explanation of the behavior. Modal markup is
outside this trace unless the reported issue reaches it.

The modeled discovery packet concludes that filter membership and status
persistence have separate owners. It hands a compact chain to architecture
review and flags any missing interaction observation. It does not claim that
reading the code executed the select, proved keyboard operation, or
established every task mutation path.

### Why a project rename does not appear in activity

A synthetic question asks why renaming a project changes selectors but adds
no recent timeline row. Start from Projects and its ProjectForm callback,
then follow the project PATCH route into updateProject. That method writes
project data without calling recordActivity. Reading only the dashboard
rendering would not reveal this ownership decision.

Next inspect dashboard's recentActivity query and the task mutation methods
that actually insert rows. The timeline contains task-title snapshots with
created, updated, or deleted actions. Project labels are resolved separately
in task presentation. A project label refresh therefore need not imply an
activity event or a rewrite of historical snapshots.

The tradeoff is between describing existing scope and assuming every
mutation must be audited. The latter would add product behavior, actor
expectations, and retention questions unsupported by the current request.
Discovery should identify that gap in assumptions instead of manufacturing
an event because the timeline looks incomplete.

The modeled handoff supplies two bounded traces: rename to revision-driven
project refresh, and task mutation to activity insertion. It classifies
project-event recording as absent by design in this corpus, not as a proven
bug. Any request to add it must return to product framing rather than being
hidden in repository exploration.
