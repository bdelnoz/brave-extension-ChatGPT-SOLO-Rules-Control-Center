<!--
################################################################################
# DOCUMENT INFORMATION

################################################################################
# Document Name     : INSTALL.md
# Document Path     : /INSTALL.md
# Project           : NoXoZ SOLO Control Center
# Author            : Bruno DELNOZ / NoXoZ.be
# Email             : bruno.delnoz@protonmail.com
# Version           : V6.0.3
# Date              : 2026-11-27
# Short Description : Package and runtime validation notes
# Change History    : V6.0.3 - Verify logical new-chat transitions with reused SPA composers; add waiting diagnostics.
#                     V6.0.2 - New-chat composer isolation and 20-file attachment ceiling.
#                     V6.0.1 - Restore visible rule checkboxes; no injection logic change.
#                     V6.0.0 (2026-11-27) - Local Private/Modes and per-category Auto Inject / manual RELOAD.
#                     V5.0.3 (2026-11-09) - Export-style adjacent chevrons; no separate mode labels; Mini/Maxi edge/corner resizing, hidden-on-refresh and Reload X geometry recovery.
#                     V5.0.2 (2026-11-09) - Generic four-level UI, one-shot Reload X restore, independent drag/resize, preserved ui specifications.

## v5.0.2 — Generic UI shell integration (historical)

- Integrated reusable `ui/generic-ui-config.js`, `ui/generic-ui.js`, and `ui/generic-ui.css` from the supplied Generic UI bundle, adapted to the SOLO root element and a separate SOLO storage namespace.
- Preserved the supplied source specification at `ui/GENERIC_UI_SPECIFICATIONS.md` (unaltered reference).
- Exactly four display levels with one-step `<` / `>` navigation: **BUTTON → MINI → MAXI USER → MAXI DEV**; no wrap-around or round-dot mode switch.
- Startup and ordinary page refresh remain **hidden**. Toolbar opening always shows **MINI**. Each mode defaults to bottom-left (8 px) on first use.
- Position is stored separately for BUTTON, MINI, MAXI USER and MAXI DEV. MINI, MAXI USER and MAXI DEV can resize down to a 24 × 24 px technical floor; saved positions and dimensions are independent per mode.
- **Reload X** preserves the active mode and its geometry using a one-shot per-tab restore marker; ordinary Refresh never triggers this restore.
- The existing ChatGPT business actions, GitHub/Local rule discovery and Apply, Custom Instructions, About, Donate, logging and local picker remain unchanged.

#                     V5.0.1 (2026-10-31) - Preserve drafts/attachments on Apply; hidden startup with Mini toolbar reveal and stored geometry.
#                     V5.0.0 (2026-10-14) - Maxi tabs Public/Private/Custom Instructions; Local/Remote source toggle; GitHub rule attachment Download and Apply.
#                     V4.0.3 (2026-10-14) - Local public-rule selection, file attachments and Apply.
#                     V4.0.2 (2026-10-14) - Add folder drop and individual rule file selection; no recursive import.
#                      V4.0.1 (2026-10-14) - Fix local picker by using extension-owned page and persistent IndexedDB bridge.
#                     V4.0.0 (2026-10-14) - Add local repository picker/listing runtime validation.
#                     V3.0.0 (2026-10-11) - Add desired-state/unload validation and updated UI labels.
#                     V2.0.2 (2026-10-11) - Selected-rule blue state and compact one-line metadata.
#                     V2.0.1 (2026-10-11) - Authoritative public SOLO version detection.
#                     V2.0.0 (2026-10-11) - Dynamic public SOLO discovery and Apply.
#                     V1.0.7 (2026-10-11) - Stable account Custom Instructions baseline.
################################################################################
-->

# Package and runtime validation notes

## v6.0.0 — Local repository access

Choose the repository root using the extension-owned folder picker. Grant read-only live directory access (or use native drag/drop where supported). Live access is required for Private, Auto Inject and repeated RELOAD. If Brave only provides a snapshot, initial public/mode manual Apply remains available; restore live access for the new automation. All Auto Inject checkboxes are initially disabled. Explicitly select files in each category and verify the target ChatGPT chat before manual Apply. Private selections send the chosen files to ChatGPT only when explicitly applied or opted into Auto Inject. No new browser permissions are requested.

Acceptance on the actual browser should cover blank new chat, existing chat/refresh, repeat manual Apply after auto, permission renewal, and the existing Generic UI/Remote workflows.

## Previous release reference (v5.x)

The remaining sections retain historical descriptions; the current release section above takes precedence.

This file is part of the public package. The project owner already knows how to load unpacked Chromium extensions; no delivery-time installation tutorial is required.

## Package structure

- One top-level folder whose name exactly matches the ZIP basename without `.zip`.
- `manifest.json`, JavaScript, CSS, icons and public Markdown documents live directly in that folder.
- Local owner folders such as `.docs/`, `.private/`, `.old/` and owner-controlled `.gitignore` are not replaced by this package.

## Quick runtime checks

1. Confirm BUTTON, MINI, MAXI USER and MAXI DEV transitions, and that the toolbar icon hides/shows the panel.
2. Confirm `Update Account Custom Instructions` and `Apply CI (Session)` preserve the validated account-CI behavior.
3. Click **List Public SOLO Rules from GitHub**. The list must be created live and include only files beginning with `_RULES_SOLOLAST_`.
4. Apply several rules, then deselect one or more and Apply again. The generated current-chat request must mark deselected rules for functional deactivation and keep still-selected rules active without reload.
5. If all managed rules are active, clearing every checkbox and applying must produce an unload-all request rather than silently doing nothing.
6. If the ChatGPT composer contains an unsent draft, Apply must stop without replacing it.
7. In Maxi Developer, DEBUG/Copy Log/Save Log are available. User and Mini modes do not accumulate DEBUG history.
8. Click **Select Local Repository Folder**, select the local `regles_contextualisation` root, then click **List Public SOLO Rules from Local Repo**. Confirm the list is produced without any GitHub/DNS dependency and includes only `_RULES_SOLOLAST_*` root files.
9. Reload the ChatGPT page and confirm the selected repository name is restored. If browser permission is no longer granted, the next explicit local-list click may request read permission again.

## Browser/API boundaries

- Public GitHub reads use unauthenticated Contents/Git ref APIs and are read-only.
- Account Custom Instructions use the signed-in ChatGPT session through the established implementation.
- Public SOLO state synchronization uses the visible ChatGPT composer and send action; it does not use a hidden conversation API.
- Functional unload means an explicit conversation instruction to stop applying deselected rule families. It is not deletion of prior messages.
- Local repository access uses Chromium File System Access. The extension stores a directory handle rather than a full native path, because browsers intentionally do not expose the full path.

## V4.0.1 local repository selection

The **Select Local Repository Folder** action opens a dedicated extension page. Select the local repository root there; after selection, the original ChatGPT tab is restored automatically. Local public listing reads directly from the granted folder via the extension service worker. If the browser requires permission again, the selector offers a renewal button.


## Brave local repository selection — v4.0.2

The extension-owned local selector supports either a persistent native directory handle (when Brave exposes `showDirectoryPicker`), a drag-and-drop of the repository root (root-only snapshot), or selection of individual root-level public SOLO `.md` rule files (snapshot). No recursive folder import is requested.

## Local Apply behavior (v4.0.3)

After choosing the local repository and listing its public SOLO rules, click one or more rows to select them and use **Apply Selected**. The browser must allow the ChatGPT page's normal attachment/upload UI for the `.md` files. If the upload control is blocked, the extension fails safely and reports the reason in its status.

## V5.0.0 interface notes

- Maxi tabs: Public / Private (reserved) / Custom Instructions.
- Public source selector: Local / Remote.
- Remote offers original Apply Selected and separate Download and Apply (attached .md files).
- Local uses the existing repository selector, listing and file Apply.
- Private does not read files in this release.

## v5.0.1 UI behavior

- The panel is hidden after ordinary refresh or browser startup. Toolbar click reveals Mini. Developer Reload X restores the previous display mode and geometry.
- Mini drag position and Maxi resize geometry are retained locally.
- Applying SOLO rules with a draft appends instructions without replacing the draft; if dictation is currently active, complete it before applying.
