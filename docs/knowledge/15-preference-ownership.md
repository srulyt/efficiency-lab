# Preferences and drafts have different owners

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2026-05-21.
Record: focused maintenance knowledge.

## Working distinction

App loads Settings and keeps a successful savedSettings
override. Tasks copies defaultSort and showCompleted into local
state on mount rather than subscribing every active selection to
later preference changes.

## Source interpretation

PreferencesForm tracks its own draft and dirty comparison. A
draft differing from saved props is not evidence that
persistence has completed.

## Discriminating evidence

The early global-state recommendation was superseded because
these lifetimes are not equivalent. Centralization applies to
accepted preferences, not every input, modal, or pending
indicator.

## Overgeneralization to avoid

A settings change should be checked when reopening Tasks. Do not
expect a different page's transient controls to be rewritten
continuously.

## Counterexample

A preference save followed by navigation back to Tasks exercises
initialization. Updating props while a task view remains mounted
would exercise a different supported interaction and should not
be assumed equivalent.

## Reproduction boundary

The savedSettings override keeps accepted values available
without waiting for another initial resource read. It does not
mean the PreferencesForm's unsaved proposal becomes
authoritative before the request succeeds.

## Change implication

A second state owner restoring defaults on every refresh could
erase deliberate local choices. Trace the revision path before
adding synchronization that appears convenient but changes the
lifetime contract.

## Trace capsule

- Entry: `src/frontend/App.tsx`
- Boundary: `PATCH /api/settings`
- Inspection symbol: `updateSettings`
- Source reconciliation: 2026-12-10
- Test execution: not inferred from reading

## Focused reader checklist

- Separate draft and accepted settings.
- Remount the task view.
- Keep active selections local.

## Related canonical records

- [Decision rationale](../adr/018-centralized-preferences.md).
- [Acceptance ledger](../specifications/settings/acceptance.md).
- [Focused method](../../.github/skills/flowdesk-react-state/SKILL.md).

## Residual boundary

No cross-device synchronization follows from central ownership.
The accepted boundary is the workspace preference record and its
initialization effect on the existing local task screen.

## Modeled worked cases

### A temporary choice after a durable save

Settings saves defaultSort=title, and Tasks initializes from that accepted
value on its next mount. The user then temporarily chooses dueDate. A task
mutation advances revision and refreshes records. That refresh should not be
treated as another instruction to overwrite the temporary sort with title.

Accepted persistence and current view intent have different lifetimes.
PreferencesForm also has a draft that may be rejected before App accepts
anything. A broad effect copying settings into all local controls erases
these distinctions, even if it is described as keeping the interface
synchronized.

Inspect initialization, savedSettings, onSaved, and revision consumers. A
useful journey separates preference save, remount, local override, and data
refresh. Testing only the first render after save cannot expose an unwanted
later reset. Sort direction remains outside the saved settings contract.

The modeled handoff keeps centralized durable preference ownership without
reviving global ownership of every transient input. It does not promise live
synchronization between multiple clients or persist filters. Source
reasoning and actual interaction receipts remain separate, and the
historical supersession explains why an early global-state preference is not
current authority.
