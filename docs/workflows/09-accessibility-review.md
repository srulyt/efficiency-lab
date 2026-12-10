# Workflow 09: Accessibility review

Synthetic history; past outcomes are modeled, not production
evidence.

Natural-language procedure; not executable automation.

## Entry

Use for a separate interaction pass over the changed experience.
Responsive appearance, source intent, and a completed keyboard
walkthrough are different evidence classes.

## Topic procedure

### Step 1
Identify the relevant control names, labels, table semantics,
and status feedback. Task-specific action names should remain
useful even when visible icons are decorative.

### Step 2
Use keyboard navigation through opening, editing, validation,
success, cancellation, and failure where the changed path
supports them. Record actual focus destinations.

### Step 3
Check mobile navigation containment in both Tab directions and
exits through Escape, backdrop, and page selection. App
deliberately gives those exits different focus behavior.

### Step 4
Review text, color-independent status meaning, and error
association. Priority bars or badge colors cannot be the only
indication of the domain value.

### Step 5
Check constrained width and enlarged text separately.
Reachability matters even when a table intentionally scrolls or
a control remains technically present in the DOM.

### Step 6
Separate manual observations from automated assertions and
unavailable coverage. Do not claim formal conformance from one
journey or a numerical automated score.

## Conditional handling

### Branch 1
If the browser capability is missing, provide the bounded
walkthrough design and mark it unexecuted rather than describing
source-level focus code as an observed pass.

### Branch 2
If a row disappears after a filtered edit, follow focus and
feedback without forcing the saved record back into an
incompatible view.

## Role and methods

- [performance-accessibility](../../.github/agents/performance-accessibility.agent.md).
- [flowdesk-accessibility-review](../../.github/skills/flowdesk-accessibility-review/SKILL.md).
- [flowdesk-browser-tests](../../.github/skills/flowdesk-browser-tests/SKILL.md).

## Exit evidence

An accessibility receipt names input method, viewport or zoom,
actions, observed behavior, and remaining gaps.

## Protocol reference

[Stage ownership and final verification](../../AGENTS.md).

## Modeled worked cases

### Navigation containment at the mobile breakpoint

The narrow sidebar opens above an inert workspace and presents navigation
controls. The review starts from an input journey: open with keyboard,
identify the available actions, traverse both boundaries, exit with Escape,
and navigate to another page. A tidy screenshot or aria-modal attribute is
not sufficient evidence.

Inspect App's focus scheduling, query for enabled buttons, Tab containment,
Escape handling, and main-content focus after page selection. The two exits
intentionally differ: Escape returns to the trigger, while choosing a page
moves to the destination workspace. A blanket focus-return assertion would
erase that distinction.

Use a declared viewport and the existing browser capability. Record actual
focused elements, whether background controls remain operable, and
visibility of the indicator. Check backward traversal as well as forward.
Avoid arbitrary long sleeps where a visible open/close state or focused
target gives a more meaningful observation.

Source reading can establish intended code paths but must remain separate
from executed interaction. If browser tooling is unavailable, preserve the
designed journey and report it not run. Do not call it conformant or infer
screen-reader operation from static roles alone.

The modeled handoff names any concrete operability issue and the smallest
correction. It avoids a separate mobile product, blanket component rewrite,
or formal certification claim. Independent code review remains responsible
for implementation correctness, while this perspective explains whether the
operated path can be understood and completed with the stated input method.

### Task confirmation after long content and rejection

A delete confirmation contains a long task title and a safe error after
rejection. The user must still identify the task, understand the failed
action, reach cancel or retry, and recover focus. A clipped button can be
visually unobtrusive while making the journey unusable.

Inspect Confirmation, deleting identity, deleteBusy, deleteError, modal
focus behavior, and constrained layout. Cancellation is a distinct exit that
sends no delete. Rejection follows a confirmed request and retains context;
success closes and refreshes. The accessibility packet should not collapse
those transitions into one static modal state.

Operate the controls with keyboard input and observe error feedback if the
harness supports the failure. Keep another task visible to establish action
context. Record whether focus moves or becomes hidden when busy ends. A
bodyless 204 parsing issue is a functional concern that may affect the same
journey but needs its own causal trace.

Do not replace an inaccessible interaction by bypassing the real control
through an API call. API evidence can establish persistence separately, but
the accessibility question concerns the actual interface. Any missing
assistive-technology or enlarged-text check remains explicit rather than
promoted into a broad pass.

The modeled exit provides a scoped receipt with viewport, method,
transitions, findings, and limitations. Required repairs enter consolidation
and the shared two-round limit. The workflow does not authorize destructive
test data resets or invented browser screenshots to satisfy a checklist that
could not actually be executed.
