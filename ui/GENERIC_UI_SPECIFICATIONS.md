# NoXoZ Generic Browser Extension UI Specifications

## Purpose

This file is a standalone, reusable specification for the display shell used by NoXoZ browser extensions. It is intentionally independent of ChatGPT Export business logic. A developer or coding assistant can receive this file together with another extension repository and implement the same UI behavior without needing the original ChatGPT Export source code.

## Reusable modules

The reference implementation consists of three files:

- `ui/generic-ui.js`: generic display-state transitions, logical display names, default positioning, viewport clamping and reusable geometry helpers.
- `ui/generic-ui.css`: generic `<` / `>` navigation styling and shell-level display styling.
- `ui/generic-ui-config.js`: extension-specific shell configuration such as default widths, minimum widths and storage namespace.

Business logic MUST remain outside these files. The shell must never implement export, voice, network, AI, file-processing or product-specific actions.

## Display levels and exact transition order

There are exactly four display levels:

1. `BUTTON`
2. `MINI`
3. `MAXI USER`
4. `MAXI DEV`

The progression control `>` moves exactly one level forward:

`BUTTON -> MINI -> MAXI USER -> MAXI DEV`

The reduction control `<` moves exactly one level backward:

`MAXI DEV -> MAXI USER -> MINI -> BUTTON`

There is no wrap-around. MAXI DEV has no larger state; BUTTON has no smaller state.

## Navigation controls

- Use literal `<` and `>` controls.
- Do not use a round dot mode button.
- Do not use double-click as the display-mode switching mechanism.
- On MINI, MAXI USER and MAXI DEV, navigation controls sit at the upper-right, on the controls row directly below the first/title row.
- BUTTON remains compact and contains its small `>` control for expansion.
- Product/action buttons must remain semantically separate from display navigation so that changing display level cannot accidentally trigger a business action.

## Initial visibility

- Browser startup: UI hidden.
- Ordinary page reload/refresh: UI hidden.
- The extension remains installed and its browser-toolbar icon remains available.
- Clicking the extension toolbar icon while hidden opens the UI in MINI.
- The toolbar icon may hide the UI again when the UI is already visible, according to the host extension's normal toggle behavior.

## Default placement

Every display level defaults to the bottom-left of the current browser viewport on first use.

Default safe margin: 8 px from viewport edges.

The shell must clamp restored positions so that the panel cannot become inaccessible after monitor, resolution or browser-window changes.

## Position persistence

Position is remembered independently for each logical display level:

- BUTTON position
- MINI position
- MAXI USER position
- MAXI DEV position

Moving one level must not overwrite another level's saved position.

## Size persistence

BUTTON and MINI use their defined compact sizes and are not user-resizable by default.

MAXI USER and MAXI DEV are independently resizable in width and height. Each level remembers its own dimensions.

First-use defaults:

- MINI: keep the extension's established MINI dimensions.
- MAXI USER: keep the established user-mode width and use the maximum useful viewport height.
- MAXI DEV: keep the established developer-mode width and use the maximum useful viewport height.

Saved user dimensions take precedence over first-use defaults.

## Dragging and resizing

- Every visible mode remains draggable unless the host extension explicitly has a non-draggable requirement.
- MAXI USER and MAXI DEV support edge/corner resizing.
- Drag and resize operations must stay inside the visible viewport.
- Position and dimensions are persisted after the gesture completes.

## Reload X

`Reload X` means the extension's existing **Reload Extension** operation, only with a shorter label.

It is NOT a reset function.

When Reload X is invoked:

1. Save the current logical display level.
2. Save its current position.
3. Save its current dimensions when resizable.
4. Execute the extension's existing reload mechanism.
5. After the extension reload and required page refresh, restore that same logical display level, position and dimensions.

Do not erase UI preferences during Reload X.

A normal browser/page refresh is different from Reload X and must leave the UI hidden.

## Labels

For the reference ChatGPT Export implementation:

- `Utilisateur` / long user labels are shortened to `User` where applicable.
- Developer mode label is `Dev`.
- `Reload Extension` / `Reload Ext` is displayed as `Reload X`.

Other extensions may change product-specific labels, but the four logical display levels and transition rules remain unchanged.

## Storage model

Use browser extension local storage for persistent geometry/state. At minimum, maintain distinct geometry records for:

- `button`
- `mini`
- `maxiUser`
- `maxiDev`

Visible/hidden state must not cause automatic display after an ordinary page reload. A one-shot restoration marker may be used specifically to distinguish Reload X from a normal page refresh.

## Integration rules for another extension

When applying this specification to another browser extension:

1. Keep the extension's business logic unchanged.
2. Add or adapt the three generic UI module files.
3. Load generic config and generic UI helpers before the product content script.
4. Load generic UI CSS before/alongside product-specific CSS.
5. Map the host extension's existing UI states to the four logical display levels.
6. Move only reusable display-state/geometry behavior into the generic modules.
7. Keep product rendering and product actions in the host extension unless they are truly generic shell behavior.
8. Verify every existing product action after integration; UI refactoring must not alter business semantics.
9. Verify toolbar open, ordinary refresh, Reload X, drag, resize and all `<` / `>` transitions.
10. Never require the original ChatGPT Export repository to understand or apply this specification.

## Regression boundary

The generic UI implementation is permitted to remove obsolete display code that it replaces. Code size is not a correctness criterion. However, unrelated product functionality must remain behaviorally unchanged.

## Acceptance matrix

| Current state | `<` result | `>` result |
|---|---|---|
| BUTTON | none | MINI |
| MINI | BUTTON | MAXI USER |
| MAXI USER | MINI | MAXI DEV |
| MAXI DEV | MAXI USER | none |

| Event | Expected result |
|---|---|
| Browser start | UI hidden |
| Ordinary page refresh | UI hidden |
| Toolbar click while hidden | MINI opens |
| First use of a mode | Bottom-left |
| Drag a mode | That mode's position saved |
| Resize MAXI USER | MAXI USER size saved only |
| Resize MAXI DEV | MAXI DEV size saved only |
| Reload X from MAXI DEV | Extension reloads and MAXI DEV returns with saved geometry |
| Change monitor/window size | Restored UI is clamped on-screen |

## p29 resizing rule

- `MINI`, `MAXI USER`, and `MAXI DEV` are resizable in both width and height.
- The UI must not impose a usability-oriented minimum size on those three modes. The technical floor is deliberately tiny (24 x 24 px) so the user can shrink a panel even when its contents become clipped or unusable.
- `BUTTON` remains non-resizable.
- Resized dimensions remain stored independently per mode and are restored with that mode.
- The established initial MINI size remains unchanged until the user manually resizes MINI.
