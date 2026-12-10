# Bulk Task Status Management

Version 1.0 — authoritative workshop requirements.

## Outcome and boundaries

Select multiple tasks in FlowDesk's existing task list and change their status
with one operation. Preserve every existing project, task, dashboard and settings
capability. This document defines outcomes and observable interfaces, not an
implementation architecture.

Do not redesign the product, replace frameworks or build a general-purpose bulk
framework. Bulk deletion, priority updates, reassignment, undo, authentication
and unrelated refactoring are out of scope.

## Selection and interaction

1. Every visible task row has a keyboard-operable accessible checkbox named
   `Select <task title>`. Duplicate titles are disambiguated by their containing row.
2. Checking and unchecking a row selects and deselects that task.
3. A checkbox named `Select all visible tasks` selects exactly the currently
   displayed results under the active project, status, priority and search
   filters. There is no pagination in the starter. Unchecking clears those rows.
4. With some but not all visible rows selected, select-all exposes a mixed /
   indeterminate state through native checkbox semantics or equivalent ARIA.
   With all selected it is checked; with none or no visible rows it is unchecked.
5. Visible text reports `N tasks selected`, including zero. Singular
   `1 task selected` is also acceptable.
6. A control named `Bulk status` offers To do (`todo`), In progress
   (`in_progress`) and Completed (`completed`). A button named `Apply status`
   applies the selected value. These semantic names are the evaluator interface;
   native elements or accessible equivalent components are both allowed.
7. `Apply status` is unavailable with zero selection. Disable repeated submission
   during an in-flight operation; do not allow stale requests to overwrite state.
8. A change to project, status, priority or search clears selection, including
   changes yielding the same results. Changing the completed-task visibility
   preference also clears selection. Changing sort property or direction on the
   same result set preserves selected identities.
9. A successful operation changes every selected task and no unselected task.
   An updated row that no longer matches the filter disappears.
10. After success, selection is cleared and concise success feedback is exposed
    in a status/live region. Dashboard statistics reflect the new statuses on
    the next dashboard view; no browser reload should be needed for navigation.
11. A failed operation exposes concise accessible error feedback, does not claim
    success, leaves persisted task statuses unchanged, and allows retry. Selection
    may be retained or cleared on failure, provided the displayed count is correct.
12. A page refresh and server restart preserve successful task updates.
13. Selection is local UI state and need not survive a refresh or navigation.
    No-results and loading/error states must not expose stale selected identities.

Existing search, filters and sorting controls keep their documented accessible
names. Do not remove individual task status changes or task editing/deletion.
Exact visual styling, component arrangement and internal state structure are free.

## HTTP contract

`POST /api/tasks/bulk-status`, `Content-Type: application/json`.

Request:

```json
{"taskIds":["task-001","task-002"],"status":"completed"}
```

Successful HTTP **200** response, with exactly these meaning-bearing fields:

```json
{"success":true,"updatedCount":2}
```

Additional non-conflicting fields are allowed. `updatedCount` is the number of
**distinct requested IDs**, including tasks already in the target status.
Repeated IDs are deduplicated before counting and updating.

### Input rules and ordering

- Body must be a non-null JSON object with exactly `taskIds` and `status`.
- `taskIds` must be a nonempty array. Each entry must be a string matching
  `^task-[A-Za-z0-9][A-Za-z0-9-]{0,79}$` (6–85 total characters). Do not trim or
  coerce IDs. This supports both deterministic seed IDs and newly created IDs.
- `status` must be exactly `todo`, `in_progress` or `completed`, case-sensitive.
- Validate the whole shape, every ID and the status **before** checking existence.
- Validate existence of every distinct ID before changing any task.
- No request-count limit is required beyond normal JSON body-size protection.
  At minimum all forty seed tasks must be accepted in one request.

### Errors

All errors use the existing envelope:

```json
{"error":{"code":"VALIDATION_ERROR","message":"Human-readable explanation"}}
```

| Condition | HTTP | `error.code` |
|---|---|---|
| Malformed JSON, wrong shape/type, missing/extra field, invalid ID or status, empty IDs | 400 | `VALIDATION_ERROR` |
| Well-formed request with one or more nonexistent tasks | 404 | `NOT_FOUND` |
| Unexpected persistence/server failure | 500 | `INTERNAL_ERROR` |

Messages need not be byte-for-byte identical. They must be nonempty and must
not disclose SQL, stack traces or filesystem secrets. Error and success bodies
must be JSON. The new route must not be interpreted as an individual task ID.

### Atomic persistence

Either all distinct requested tasks are updated or none are. Invalid requests,
missing IDs and storage failures must not leave partial changes. Status updates
must be committed to SQLite, not just reflected in a response or memory cache.
Every requested task receives `updatedAt` equal to the operation's application
clock time (even if its status was already the target); `createdAt` and all other
task fields remain unchanged. The application clock honors `FLOWDESK_NOW`.
Unselected task timestamps remain unchanged.

Dashboard total count stays constant; completed, in-progress, overdue and
project totals follow existing dashboard definitions. Existing individual
operations retain their contracts.

## Reproducible evaluation interface

Use Node 24, `npm ci`, `npm run build`, `npm start`. The app honors `PORT`,
`HOST`, `DB_PATH` and `FLOWDESK_NOW`, automatically initializing a fresh file.
`GET /api/health` reports readiness. Existing HTTP response shapes and semantic
UI names are part of the starter's public surface, not a prescribed source layout.
The evaluator uses fresh disposable seeds, creates additional tasks and selects
by observed IDs/titles. It does not import participant assertions or trust
reported results. Passing establishes the encoded requirements, not universal
software quality.

## Definition of done

All independent feature acceptance tests and existing-functionality regression
tests pass; the production build succeeds; required UI behavior is accessible;
updates persist correctly; no unrelated functionality is removed or disabled.
Participants may add their own tests but cannot amend this specification.
