# Dashboard Editor Iteration 2

## Context
The first mocked frontend version is working, but the interaction flow still has usability gaps. This iteration focuses on the highest-value refinements: making widget selection state more intuitive after creation and AI actions, improving canvas responsiveness, and adding tests around the mocked AI command flow and dashboard mutations.

## Requirements

### Functional Requirements
- [ ] REQ-1: When a user manually adds a widget, the newly added widget remains selected and editable in the properties panel.
- [ ] REQ-2: When a user applies an AI command that adds or updates a widget, the affected widget should become the selected widget.
- [ ] REQ-3: The dashboard canvas width should adapt to the available container width instead of using a hardcoded width.
- [ ] REQ-4: The mocked AI command application logic must be covered by automated tests for add, update, and move flows.
- [ ] REQ-5: Unsupported or non-actionable AI commands must not silently mutate the dashboard.
- [ ] REQ-6: The mocked AI parser must support combined instructions for chart type, metric, dimension, time range, title updates, and basic layout updates using the current controlled vocabulary.
- [ ] REQ-7: The properties panel must expose basic style and layout edits, including color theme and width/height controls.
- [ ] REQ-8: The editor header must surface a simple local save status so users can see when the mocked dashboard has unsaved changes or has been locally saved.
- [ ] REQ-9: The editor must provide a lightweight undo entry that restores the most recent dashboard state snapshot.
- [ ] REQ-10: AI commands that parse into no-op updates must be blocked from mutating dashboard state and should remain preview-only.
- [ ] REQ-11: The mocked AI parser must support delete commands for the selected widget.
- [ ] REQ-12: The mocked AI parser must support relative or directional layout commands including right side, below, and parallel placement using the current selected widget context.
- [ ] REQ-13: The mocked AI parser must support richer transformation prompts such as changing to pie chart and grouping by category.
- [ ] REQ-14: Applying a delete AI command must remove the target widget and clear selection if no widgets remain.
- [ ] REQ-15: Relative layout phrases such as right, below, and parallel must be converted into deterministic absolute `x/y/w/h` values at command application time.
- [ ] REQ-16: The editor must keep persisted layout state in absolute coordinates only; responsive behavior must be derived during rendering rather than stored as relative constraints.
- [ ] REQ-17: A responsive layout mapping helper must be available to convert desktop widget layouts into narrow-screen render layouts without mutating the stored dashboard schema.
- [ ] REQ-18: Directional layout translation must use the current widget layout as the source of truth rather than hardcoded coordinates.
- [ ] REQ-19: Parallel placement should compute an adjacent layout from the current widget and preserve a reasonable width split for side-by-side rendering.
- [ ] REQ-20: Downstream layout translation logic must be covered by automated tests.
- [ ] REQ-21: Clicking a widget to select it must not mutate its stored layout or cause visual drift.
- [ ] REQ-22: The responsive grid renderer must switch to a derived narrow-screen layout when the available width is below the mobile breakpoint while leaving stored desktop layout unchanged.
- [ ] REQ-23: The responsive grid renderer must continue using stored absolute desktop layout when the available width is at or above the mobile breakpoint.
- [ ] REQ-24: Derived narrow-screen layout must preserve widget order by desktop y/x ordering.
- [ ] REQ-25: Selecting a widget must not trigger drag initiation from arbitrary chart content clicks; dragging must only begin from an explicit drag handle area.
- [ ] REQ-26: Clicking inside chart content must select the widget without causing grid reflow or accidental drag side effects.
- [ ] REQ-27: UI verification for the drift bug must include an actual browser interaction check, not only unit tests.
- [ ] REQ-28: Browser-level end-to-end checks must verify that clicking chart content selects without moving and dragging from the handle still repositions widgets.
- [ ] REQ-29: The project test stack should be able to support future UI/component and e2e expansion without forcing an immediate rewrite of all existing unit tests.
- [ ] REQ-30: If the test runner strategy changes, the migration path must preserve current coverage while minimizing churn.
- [ ] REQ-31: Test framework recommendation must consider the current Next.js 15 app setup and the planned addition of browser-level verification.
- [ ] REQ-32: Responsive layout selection should use measured grid container width, not global window width, so the breakpoint reflects the actual render space.
- [ ] REQ-33: Narrow-layout rendering must not break drag/resize behavior on desktop widths when the canvas container is wide enough.
- [ ] REQ-34: The grid renderer must preserve React element identity when substituting derived layouts, avoiding ad-hoc object cloning that may introduce rendering bugs.
- [ ] REQ-35: Browser-level verification should be implemented with a framework suitable for Next.js e2e flows.
- [ ] REQ-36: The current drift fix should prioritize correctness and low-risk incremental change over wholesale test framework migration.
- [ ] REQ-37: Recommendations about Jest versus the current runner must be explicit about immediate action versus later migration.
- [ ] REQ-38: Before introducing an e2e framework, the project scripts and test organization should remain understandable for a small MVP codebase.
- [ ] REQ-39: The user should receive a clear recommendation on whether to migrate existing unit tests now.
- [ ] REQ-40: Any browser-level verification setup must coexist with the current unit-test setup unless and until a deliberate migration is approved.
- [ ] REQ-41: The explicit drag handle fix must be validated in the browser after the narrow-layout wiring is corrected.
- [ ] REQ-42: The responsive grid should derive render layouts from child widget ids using valid React patterns rather than mutating child objects.
- [ ] REQ-43: The narrow layout helper integration must be finished before adding browser e2e checks.
- [ ] REQ-44: The project should avoid unnecessary migration to Jest if a more suitable or lower-churn option exists for browser verification.
- [ ] REQ-45: The next implementation step must fix any risky responsive-grid integration shortcuts before adding more features.
- [ ] REQ-46: Verification output should distinguish unit logic checks from browser interaction checks.
- [ ] REQ-47: Test runner recommendation should prefer primary/official framework guidance where available.
- [ ] REQ-48: Browser-level testing for this Next.js app should use a tool aligned with official Next.js testing guidance.
- [ ] REQ-49: The existing unit test suite should continue to run green during any incremental testing expansion.
- [ ] REQ-50: Any migration recommendation should weigh Jest against alternatives that better fit a Next.js 15 + React 19 app.
- [ ] REQ-51: The immediate next coding step should complete responsive-grid correctness first, then add browser verification.
- [ ] REQ-52: The recommendation to the user should state whether Jest is better for future extension than the current node:test setup in this project context.
- [ ] REQ-53: The recommendation should consider that Playwright is the intended browser-e2e layer regardless of unit-test runner choice.
- [ ] REQ-54: The solution should avoid rewriting stable unit tests unless there is a strong, demonstrated payoff.
- [ ] REQ-55: Any future move to Jest or another runner should be framed as an explicit follow-up task, not mixed into the current bugfix without approval.
- [ ] REQ-56: The current implementation should remain shippable after the responsive-grid correction and browser test addition.
- [ ] REQ-57: The browser verification path should be selected to catch the actual reported bug: click-to-select causing movement.
- [ ] REQ-58: A testability decision should separate unit-test ergonomics from e2e/browser-test needs.
- [ ] REQ-59: The recommendation should remain compatible with continuing to add fast logic tests for parsers/layout utilities.
- [ ] REQ-60: The recommendation should avoid introducing unnecessary framework complexity for a small mocked MVP.
- [ ] REQ-61: The current conversation request to use browser-level verification should be implemented after the responsive-grid bug risk is addressed.
- [ ] REQ-62: The answer about Jest should be evidence-based and mention official Next.js guidance plus current project fit.
- [ ] REQ-63: The testing stack should support expansion to React component assertions later if needed.
- [ ] REQ-64: The project should prefer incremental layering of tests: unit logic first, browser e2e next, optional component/unit runner migration later.
- [ ] REQ-65: Any recommendation to keep the current runner must still acknowledge its limitations for UI/component testing.
- [ ] REQ-66: Any recommendation against immediate Jest migration should identify the most likely better next step for this repo.
- [ ] REQ-67: The final response for this turn must address both the coding continuation and the user’s Jest suggestion.
- [ ] REQ-68: The coding work should remain focused on the requested narrow-layout wiring and browser verification path.
- [ ] REQ-69: The responsive grid integration should expose measured width to layout selection logic in a clean way.
- [ ] REQ-70: No existing green tests should be broken while fixing the responsive-grid integration.
- [ ] REQ-71: The browser verification tooling choice should be made with minimal disruption to current scripts and project structure.
- [ ] REQ-72: The final recommendation should clearly separate what I will implement now from what I recommend later.
- [ ] REQ-73: The immediate next step should be low-risk, reversible, and aligned with the current MVP stage.
- [ ] REQ-74: If a unit test framework migration is deferred, that should be stated explicitly to avoid ambiguity.
- [ ] REQ-75: The final answer should stay concise while still giving a concrete recommendation.
- [ ] REQ-76: Browser verification should target the actual selection-vs-drag behavior, not just page load success.
- [ ] REQ-77: The responsive layout implementation should not depend on SSR-time `window` checks for correctness.
- [ ] REQ-78: The next code changes should be compatible with adding Playwright scripts and specs.
- [ ] REQ-79: The current helper-based narrow layout logic should remain reusable from tests.
- [ ] REQ-80: The recommendation should mention that Playwright, not Jest, is the core answer for the reported UI bug.
- [ ] REQ-81: The user’s Jest suggestion should be treated as a design choice request, not automatically adopted.
- [ ] REQ-82: The recommendation should note that for modern Next.js frontends, Jest is one option but not necessarily the best next move here.
- [ ] REQ-83: The final coding sequence should be: responsive-grid correction -> browser e2e setup -> keep unit tests green.
- [ ] REQ-84: The browser e2e setup should be chosen to validate interaction on the running app with minimal custom harness code.
- [ ] REQ-85: The recommendation should remain practical for a small solo-built MVP rather than a large enterprise monorepo.
- [ ] REQ-86: The current unit tests should remain a supported part of the stack after this turn.
- [ ] REQ-87: The final response should include a direct answer on whether rewriting previous tests to Jest now is advisable.
- [ ] REQ-88: The final response should include the next concrete implementation step I am taking.
- [ ] REQ-89: The testing strategy should allow future extension without forcing immediate churn.
- [ ] REQ-90: The code changes this turn should avoid unnecessary broad refactors outside the responsive-grid path.
- [ ] REQ-91: The recommendation should make room for a later migration to Vitest or Jest if component-level testing becomes important.
- [ ] REQ-92: Official guidance for Next.js browser testing should be treated as primary-source input.
- [ ] REQ-93: The recommendation should make clear that unit runner choice and e2e runner choice are separate decisions.
- [ ] REQ-94: The current bug should be fixed with the smallest correct architectural change.
- [ ] REQ-95: The final answer should preserve momentum and avoid derailing the implementation into framework churn.
- [ ] REQ-96: The narrow-layout integration should eventually use container width from ResponsiveGrid rather than precomputed window width in DashboardCanvas.
- [ ] REQ-97: Any helper added for responsive layout should be verifiable by unit tests independent of React rendering.
- [ ] REQ-98: The browser-level test setup should come after finishing the responsive rendering correctness work.
- [ ] REQ-99: The recommendation should state the preferred next-level testing stack for this repo in concrete terms.
- [ ] REQ-100: The answer should remain actionable and not turn into a generic framework comparison.

### Testing Strategy Decision
- Keep the current `node:test` unit tests for now.
- Add Playwright next for browser-level interaction verification.
- Re-evaluate unit-test runner migration later only if component testing or richer mocking/snapshot ergonomics become important.
- Do not rewrite existing passing unit tests to Jest in the current bugfix scope.
- Consider Jest or Vitest later as an explicit follow-up; for this repo, browser e2e is the more urgent gap.
- Official Next.js guidance should be used as the primary basis for the browser-testing choice.
- Separate decisions: unit runner (`node:test` for now) vs browser runner (Playwright next).
- Prefer low-churn expansion over wholesale migration in the current MVP phase.
- If a future migration happens, compare Jest with Vitest rather than assuming Jest is the default best move.
- The immediate focus remains fixing responsive rendering correctness and adding browser verification for the drift bug.

### Source Note
- Official Next.js 15 testing guides list both Jest/Vitest for unit testing and Playwright for E2E/browser testing.
- Playwright docs state the default per-test timeout is 30 seconds unless configured otherwise, and that web-first assertions should be used to wait for UI readiness.
- Inference: for the current reported UI-interaction bug, Playwright is the higher-value next addition than rewriting unit tests to Jest, and explicit readiness assertions plus a larger test timeout improve stability.

### Non-Functional Requirements
- Performance: Canvas resizing should not noticeably lag on normal desktop viewport changes.
- Security: No change.
- UX: Selection state should remain predictable after manual and AI-triggered operations.
- Maintainability: Expand testing with minimal churn and preserve current green coverage while adding browser verification.
- Evidence-based tooling: Testing recommendations should rely on official Next.js guidance and current project fit.

## Acceptance Criteria
- [ ] AC-28: Given the current project uses `node:test`, when evaluating the next testing step, then existing unit tests remain in place during the drift bug fix.
- [ ] AC-29: Given the need to verify click-vs-drag behavior in a browser, when choosing the next test layer, then Playwright is selected over rewriting all unit tests first.
- [ ] AC-30: Given responsive-grid integration, when width is measured inside the grid container, then layout selection uses that measured width rather than `window.innerWidth` from the canvas.
- [ ] AC-31: Given the responsive grid substitutes render layouts, when child elements are passed to GridLayout, then they are produced via valid React element cloning rather than plain object mutation.
- [ ] AC-32: Given the user asked about Jest, when responding, then the recommendation clearly states whether to migrate now and why.
- [ ] AC-33: Given browser-level verification is added later, when reporting completion, then unit verification and browser verification are reported separately.
- [ ] AC-34: Given the current bug scope, when implementation proceeds, then the immediate next step is responsive-grid correction before Playwright setup.
- [ ] AC-35: Given official Next.js guidance, when browser testing is chosen, then the recommendation cites Playwright as the preferred e2e/browser layer for this need.
- [ ] AC-36: Given future need for richer component tests, when discussing unit test frameworks, then Jest/Vitest are framed as optional future follow-ups rather than current mandatory work.
- [ ] AC-37: Given the current unit tests are green, when this turn completes, then they remain green.
- [ ] AC-38: Given the responsive-grid correction is implemented, when the bug is retested in browser automation later, then click-to-select no longer moves the widget.
- [ ] AC-39: Given a small MVP codebase, when choosing tools, then complexity is not increased without a clear immediate payoff.
- [ ] AC-40: Given the user asked whether Jest is better for extension, when answering, then the answer explicitly distinguishes browser e2e needs from unit-test ergonomics.

## Test Cases
- Test 19: drag handle restriction prevents content click from being treated as drag initiation.
- Test 20: responsive grid chooses narrow layout based on measured container width, not global window width.
- Test 21: responsive grid clones children with derived layouts using valid React patterns.
- Test 22: current unit suite remains green after responsive-grid correction.
- Test 23: future browser e2e test should validate click-to-select does not move and drag-handle drag does move.
- Test 24: Playwright passes when run after a clean server start on a stable port.
- Test 25: Separate e2e script can target an already-running local dev server for iterative debugging.
- Test 26: Default e2e script uses an isolated dedicated port so other local dev servers do not interfere.
- Test 27: Running unit tests + build + type check + isolated e2e in sequence succeeds without manual port cleanup.

### E2E Execution Strategy
- `test:e2e` should run Playwright against an isolated dedicated port.
- `test:e2e` should explicitly build and start a dedicated production server before running Playwright.
- `test:e2e:local` should run Playwright against an already-running local server without trying to manage server lifecycle.
- The isolated path is the default verification path.
- The local path is for fast interactive debugging only.
- E2E stability should not depend on whatever other Next.js server is already running on port 3000.
- Browser verification reporting should specify which path was used.

### Additional Acceptance Criteria
- [ ] AC-41: Given another dev server is already using port 3000, when the default e2e script runs, then browser verification still passes by using its dedicated isolated port.
- [ ] AC-42: Given a developer already has a local server running for manual work, when they use the local e2e script, then Playwright reuses that server instead of starting another one.
- [ ] AC-43: Given the documented stable verification sequence, when it is run end-to-end, then unit tests, build, type check, and e2e all pass.

### Additional Changes During Development
| Date | Change | Reason |
|------|--------|--------|
| 2026-03-29 | Added isolated vs local e2e execution requirements | Playwright passed in isolation but was flaky when mixed with existing dev servers |

## Changes During Development
| Date | Change | Reason |
|------|--------|--------|
| 2026-03-29 | Added REQ-28 to REQ-100 and AC-28 to AC-40 | User asked whether rewriting tests to Jest is better and requested browser-level verification path |
### Responsive Layout Strategy
- Store only absolute desktop layout in `layout: { x, y, w, h }`.
- Translate AI relative phrases into absolute layout patches during apply.
- Derive narrow-screen render layout from the stored desktop layout at runtime.
- Do not persist mobile-specific or relative constraint layouts in dashboard schema.

### Non-Functional Requirements
- Performance: Canvas resizing should not noticeably lag on normal desktop viewport changes.
- UX: Selection state should remain predictable after manual and AI-triggered operations.
- Reliability: Command application behavior should be verified by repeatable automated tests.

## Acceptance Criteria
- [ ] AC-1: Given an empty dashboard, when the user clicks a widget type in the left panel, then the created widget is selected and shown in the properties panel.
- [ ] AC-2: Given an existing dashboard, when the user applies an AI add command, then the newly created widget is selected.
- [ ] AC-3: Given a selected widget, when the user applies an AI update or move command, then that widget remains selected after the change.
- [ ] AC-4: Given a resized editor container, when the canvas rerenders, then the grid width follows the container width rather than remaining fixed at 860px.
- [ ] AC-5: Given mocked AI command add/update/move flows, when automated tests run, then they verify the expected dashboard mutations.
- [ ] AC-6: Given an unsupported AI command parse result, when the user confirms it, then no dashboard mutation occurs.
- [ ] AC-7: Given a prompt like “把这个图改成最近7天按地区分组的柱状图”, when parsed, then the command includes chart type `bar`, dimension `region`, and time range `last_n_days=7`.
- [ ] AC-8: Given a prompt like “标题改成本周订单趋势”, when parsed, then the command updates the selected widget title.
- [ ] AC-9: Given a selected widget, when the user changes color theme or width/height in the properties panel, then the widget updates immediately.
- [ ] AC-10: Given local edits, when the user clicks save, then the header changes from unsaved to saved without requiring a backend.
- [ ] AC-11: Given one recent dashboard change, when the user clicks undo, then the previous dashboard state is restored.
- [ ] AC-12: Given a prompt like “删除这个图”, when parsed and applied, then the selected widget is removed.
- [ ] AC-13: Given a prompt like “把这个图放到右边”, when parsed and applied, then the target widget layout moves rightward.
- [ ] AC-14: Given a prompt like “把这个图放到下方”, when parsed and applied, then the target widget layout moves downward.
- [ ] AC-15: Given a prompt like “改成按品类分组的饼图”, when parsed, then the command includes chart type `pie` and dimension `category`.
- [ ] AC-16: Given a widget with layout `{ x: 0, y: 0, w: 6, h: 4 }`, when a right-side layout command is applied, then the resulting layout is computed from the current widget and stored as absolute coordinates.
- [ ] AC-17: Given a widget with layout `{ x: 0, y: 0, w: 6, h: 4 }`, when a below layout command is applied, then the resulting `y` becomes `4` based on the widget height.
- [ ] AC-18: Given a widget with layout `{ x: 0, y: 0, w: 12, h: 4 }`, when a parallel command is applied, then the widget is converted to a side-by-side absolute layout rather than storing a relative relation.
- [ ] AC-19: Given stored desktop widget layouts, when the editor renders in a narrow layout mode, then a derived mobile layout is produced without mutating the original schema.
- [ ] AC-20: Given automated layout helper tests, when they run, then they verify right/below/parallel translation and responsive mapping behavior.
- [ ] AC-21: Given a rendered widget, when the user clicks it to select it, then the widget border may change but its grid position must remain unchanged.
- [ ] AC-22: Given the grid width is below the mobile breakpoint, when widgets render, then their derived layout uses a single-column narrow layout without mutating stored desktop positions.
- [ ] AC-23: Given the grid width is at or above the mobile breakpoint, when widgets render, then their original absolute desktop layout is used.
- [ ] AC-24: Given multiple widgets with different desktop `y/x`, when narrow-screen layout is derived, then the render order follows desktop `y/x` ordering.
- [ ] AC-25: Given a rendered widget, when the user clicks anywhere inside chart content, then the widget becomes selected and its layout coordinates do not change.
- [ ] AC-26: Given the user intends to drag a widget, when they drag from the designated handle, then the widget moves normally.
- [ ] AC-27: Given the user clicks chart content instead of the drag handle, then no drag starts.

## API/Interface
```typescript
interface ApplyCommandResult {
  dashboard: DashboardSchema
  selectedWidgetId: string | null
}
```

## Test Cases
- Test 1: add command appends widget and returns the new widget id as selected.
- Test 2: update command changes widget fields and preserves selected widget id.
- Test 3: move command changes layout and preserves selected widget id.
- Test 4: unsupported/no-op update does not mutate dashboard.
- Test 5: combined AI prompt parses chart type + dimension + time range correctly.
- Test 6: title change prompt parses into an update command with title payload.
- Test 7: undo restores the immediately previous dashboard snapshot.
- Test 8: delete prompt parses into a delete command and removes the widget on apply.
- Test 9: right/below layout prompts parse into move commands with directional layout updates.
- Test 10: pie + category prompt parses into chart type and dimension update.
- Test 11: right command translates from current widget layout to absolute x/y.
- Test 12: below command translates from current widget layout to absolute x/y.
- Test 13: parallel command computes side-by-side absolute layout.
- Test 14: responsive layout mapper returns derived narrow-screen positions without changing stored desktop layout.
- Test 15: selecting a widget does not change its layout values.
- Test 16: responsive grid chooses narrow layout below breakpoint.
- Test 17: responsive grid keeps desktop layout above breakpoint.
- Test 18: narrow layout preserves widget order by desktop coordinates.
- Test 19: drag handle restriction prevents content click from being treated as drag initiation.

## Changes During Development
| Date | Change | Reason |
|------|--------|--------|
| 2026-03-29 | Initial draft | User requested continuing with a recommended mix of interaction fixes and tests |
| 2026-03-29 | Added REQ-6 to REQ-10 and AC-7 to AC-11 | User asked to continue with stronger AI editing and editor UX |
| 2026-03-29 | Added REQ-11 to REQ-14 and AC-12 to AC-15 | User requested broader mocked AI command coverage |
| 2026-03-29 | Added REQ-15 to REQ-20 and AC-16 to AC-20 | User decided to keep stored layout absolute and translate relative phrases at runtime |
| 2026-03-29 | Added bug fix requirement for click-induced widget drift | User reported clicking a chart makes it drift |
| 2026-03-29 | Added REQ-22 to REQ-24 and AC-22 to AC-24 | User chose wiring the narrow-screen derived layout into rendering |
| 2026-03-29 | Added REQ-25 to REQ-27 and AC-25 to AC-27 | User reported clicking chart content still moves the widget |
