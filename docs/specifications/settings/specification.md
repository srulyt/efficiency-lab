# Workspace settings: specification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-10.
Record: implemented-feature specification.

## User outcome

Persist defaultSort and showCompleted without globalizing every interface detail.

## Journey boundary

Open settings, change an existing preference, save, and inspect its effect after
reinitialization.

## Current compatibility, 2026-12-10

GET and PATCH /api/settings return raw Settings objects. PreferencesForm saves
defaultSort and showCompleted; App holds savedSettings, while Tasks initializes
local view controls when it mounts.

Preferences do not continuously overwrite a task view's active controls. The
database defaults are createdAt and true; the task-list order direction is not a
saved setting.

Source anchor: `src/frontend/App.tsx`; backend symbol `updateSettings`.

## Topic-specific analysis

### Specification perspective 1
Settings persist defaultSort and showCompleted. This package does not add theme
selection, notification preferences, account synchronization, or a global store
for every open menu and editor.

### Specification perspective 2
Preference drafts, pending saves, accepted persistence, and current view state are
distinct. A changed checkbox proves local intent, not successful storage.

### Specification perspective 3
A saved default can initialize a later view without necessarily overriding an
explicit current selection. The exact precedence belongs to current product
behavior and should not be changed incidentally.


## Package navigation

- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
