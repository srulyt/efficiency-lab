# Synthetic decision index

Synthetic history; past outcomes are modeled, not production evidence.

Open the applicable decision and its explicit supersession counterpart only.

| Date | Decision | Status |
| --- | --- | --- |
| 2025-06-05 | [Use native SQLite for the workshop workspace](001-native-sqlite.md) | accepted |
| 2025-06-19 | [Separate project identity from the project label](002-project-identity.md) | accepted |
| 2025-07-03 | [Early preference for a single global interface state](003-global-state-preference.md) | superseded |
| 2025-07-24 | [Use project and task response envelopes](004-response-envelopes.md) | accepted |
| 2025-08-07 | [Early tolerance of unknown write fields](005-permissive-input.md) | superseded |
| 2025-08-28 | [Preserve omitted values in partial updates](006-partial-patches.md) | accepted |
| 2025-09-11 | [Archive projects without deleting task history](007-archival-preservation.md) | accepted |
| 2025-10-02 | [Keep task statuses as a closed domain](008-task-status-enum.md) | accepted |
| 2025-10-23 | [Return server-owned identifiers after creation](009-server-owned-identifiers.md) | accepted |
| 2025-11-13 | [Keep successful task deletion bodyless](010-bodyless-deletion.md) | accepted |
| 2025-12-04 | [Reject unknown and invalid write fields](011-strict-write-validation.md) | accepted |
| 2025-12-18 | [Translate errors at the HTTP boundary](012-safe-error-boundary.md) | accepted |
| 2026-01-15 | [Treat priority order as domain meaning](013-priority-domain-order.md) | accepted |
| 2026-02-05 | [Keep owner editing within the task domain](014-owner-as-field.md) | accepted |
| 2026-03-05 | [Make calendar-date interpretation explicit](015-date-meaning.md) | accepted |
| 2026-04-02 | [Compose task filters without mutating tasks](016-composable-filters.md) | accepted |
| 2026-04-23 | [Bind search text as data](017-parameterized-search.md) | accepted |
| 2026-05-14 | [Centralize persisted preferences, not all React state](018-centralized-preferences.md) | accepted |
| 2026-06-04 | [Use disposable integration database state](019-isolated-test-databases.md) | accepted |
| 2026-07-02 | [Keep row actions tied to identity under sorting](020-stable-row-actions.md) | accepted |
| 2026-08-06 | [Keep dashboard statistics as a raw object](021-raw-dashboard-contract.md) | accepted |
| 2026-09-03 | [Describe recent activity without audit claims](022-activity-not-audit.md) | accepted |
| 2026-10-01 | [Make preference persistence feedback truthful](023-preference-save-feedback.md) | accepted |
| 2026-11-05 | [Preserve controls during narrow-layout reflow](024-responsive-operability.md) | accepted |
| 2026-11-19 | [Bound the role-based review and remediation cycle](025-bounded-review-cycle.md) | accepted |

Current supersession relationships:
- [Early global interface state](003-global-state-preference.md) is superseded by [centralized persisted preferences](018-centralized-preferences.md).
- [Permissive unknown-field input](005-permissive-input.md) is superseded by [strict write validation](011-strict-write-validation.md).
