<!--
################################################################################
# DOCUMENT INFORMATION

################################################################################
# Document Name     : README.md
# Document Path     : /README.md
# Project           : NoXoZ SOLO Control Center
# Author            : Bruno DELNOZ / NoXoZ.be
# Email             : bruno.delnoz@protonmail.com
# Version           : V6.0.3
# Date              : 2026-11-27
# Short Description : NoXoZ SOLO Control Center — v5.0.0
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
#                     V4.0.0 (2026-10-14) - Add persistent local repository folder selection and local public SOLO rule discovery.
#                     V3.0.0 (2026-10-11) - Add desired-state public SOLO synchronization with functional unload/deactivation and compact Maxi wording/layout.
#                     V2.0.2 (2026-10-11) - Selected-rule blue state and compact one-line metadata.
#                     V2.0.1 (2026-10-11) - Authoritative public SOLO version detection.
#                     V2.0.0 (2026-10-11) - Dynamic public SOLO discovery and Apply.
#                     V1.0.7 (2026-10-11) - Stable account Custom Instructions baseline.
################################################################################
-->

# NoXoZ SOLO Control Center — v6.0.3

## v6.0.3 — New-chat transition verification (current)

An explicit New Chat action followed by a committed blank route and a stable empty composer can now succeed even when ChatGPT retains the previous editor and form DOM. For a retained editor, the previously observed message nodes must have disappeared. No upload or send occurs on a stale route, during history traversal, or while the composer is not empty. Developer logs identify the exact waiting condition and whether the composer was reused or replaced. The 20-file ceiling, manual Apply and all existing category settings are unchanged. Live ChatGPT acceptance remains required.

Distribution archives exclude `.docs/`; root documentation and the Generic UI specification remain included.

## v6.0.2 — New-chat safety (historical; superseded by v6.0.3 for composer reuse)

Auto Inject requires a verified fresh composer after explicit SPA New Chat navigation; if the previous editor is reused or the chat cannot be verified, use manual Apply. A fresh blank page is supported; ordinary refresh and history traversal are excluded. Maximum 20 selected automatic files across all categories; attachment-based Apply also checks detected existing files. No silent truncation or automatic retry.

## v6.0.1 — Visible rule checkboxes (previous)

Auto Inject and Manual Injection checkboxes have explicit visible checked and unchecked states in Public, Private and Modes. The injection logic and stored preferences are unchanged.

## v6.0.0 — Local SOLO families and Auto Inject

- Public, Private, Modes and Custom Instructions tabs; Generic UI remains unchanged.
- Public local discovery matches `_RULES_SOLOLAST_`; Modes discovers root `_MODE_SOLOLAST_*.md`; Private discovers matching `_RULES_PRIVATE_*.md` directly inside `.private/`. Historical root modes are excluded.
- Each local category has its own Auto Inject checkboxes and separate manual selection. Public offers CTX, Scripting and Operator; the other categories list dynamically discovered files. All Auto Inject preferences start off and persist independently of panel visibility. Mini opens the Auto Inject settings from its compact indicator.
- Auto Inject sends one message with all selected, freshly read local Markdown files when a fresh blank chat is detected; order: CTX, Scripting, Operator, Private, Modes. Never fetches GitHub. Normal refresh/history navigation and existing conversation URLs do not trigger it. It does not submit a pre-existing user draft or attachments. Ambiguous or failed attempts are not automatically retried.
- Manual Apply reads selected files again and explicitly authorizes RELOAD, even after automatic injection. Deselection deactivates only that category; manual selection does not alter Auto Inject preferences. The extension tracks requests sent, not proof that a model applied them.
- Live read access is required for Auto Inject, Private files and manual RELOAD; permission may need renewal in Brave. The existing public/mode snapshot fallback supports initial manual Apply only; its contents are not live. No private file contents are persisted or bundled. Changing repositories clears Auto Inject preferences for safety.
- Remote public and account CI operations retain their existing read-only GitHub source and user-click semantics. Public Remote Apply is scoped to public rules, preserving private rules and modes. New local functions never invoke the remote services.

## Previous release reference (v5.x)

The remaining sections retain historical descriptions; the current release section above takes precedence.

A compact floating control center for ChatGPT in Brave, Chromium and Google Chrome. The project is currently optimized for the owner's personal SOLO workflow.

## v5.0.3 — Generic UI navigation and resizing

The floating UI follows exactly four display levels: BUTTON → MINI → MAXI USER → MAXI DEV. The paired `<` and `>` chevrons on the header controls row move one step only. There are no duplicate Mini/Maxi/User/Dev mode buttons. An ordinary ChatGPT refresh or browser startup leaves the panel hidden; the browser-toolbar icon opens MINI. Reload X (Developer only) restores the current display mode and saved geometry after the extension reload. MINI, MAXI USER and MAXI DEV support edge/corner resizing in both directions, with 24 x 24 px as the technical minimum. Each mode keeps its own position and dimensions.

## v5.0.0 — Maxi tabs and GitHub-download attachments

The Maxi User / Maxi Developer UI now uses **Public**, **Private** and **Custom Instructions** tabs. **Public** contains a **Local / Remote** switch: **Local** preserves the V4.0.3 local folder, listing and attachment Apply; **Remote** preserves live GitHub listing and original URL-based Apply, and adds **Download and Apply**.

**Download and Apply** fetches the current GitHub `main` commit through GitHub Contents API at click time, reads the selected public `_RULES_SOLOLAST_*` files pinned to that immutable commit, and attaches actual `.md` file bytes through ChatGPT's normal upload input. An explicit state synchronization message is sent only after the selected attachments are recognized. ChatGPT is told to read the attached files, not to perform its own GitHub/DNS fetch. Already-active selections are kept without reload and deselected rules are functionally deactivated. The downloaded rule previews expose the beginning of each newly downloaded rule with its version, size and blob SHA.

**Private** is a reserved tab, not an implemented private reader; no `.private/` content is read or uploaded. The Custom Instructions manager and its working server-side overwrite/verification remain untouched.

## Implemented capabilities

### Account Custom Instructions

- **Update Account Custom Instructions** resolves `_CUSTINST_SOLOLAST_CUSTOM_INSTRUCTIONS.md` from the current GitHub Contents API object on every click.
- Preview, explicitly apply, overwrite and verify the signed-in ChatGPT account Custom Instructions.
- Re-check GitHub immediately before account modification and automatically reload the ChatGPT page after verified persistence.
- Keep **Copy CI** as an explicit fallback.

### Public SOLO Rules from GitHub

- **List Public SOLO Rules from GitHub** discovers the repository root live and lists every public file whose filename starts exactly with `_RULES_SOLOLAST_`.
- The list is never hard-coded. A future `_RULES_SOLOLAST_*` file appears without an extension update.
- Each rule shows its detected version, byte size and abbreviated Git blob SHA on the same compact row as the rule name.
- Version detection reads explicit metadata fields (`Version`, `Nom canonique`, or `Version actuelle`) and never infers a version from historical text in the rule body.
- Selected rules are visibly highlighted in a stronger blue state.


### Local public SOLO discovery

- **Select Local Repository Folder** lets the owner choose the root of the local `regles_contextualisation` repository through a dedicated browser-extension page with Chromium File System Access.
- The selected directory handle is stored under the extension origin in IndexedDB so the extension can reuse the same repository after page reloads; the browser may still require permission to be granted again after a restart.
- Browsers do not expose the full native filesystem path to the extension. The UI therefore remembers the directory handle and displays the selected root folder name.
- **List Public SOLO Rules from Local Repo** scans the selected repository root directly and lists every file whose filename starts exactly with `_RULES_SOLOLAST_`.
- Local listing uses no DNS, no GitHub request and no network connection.
- Each local row shows detected version, byte size and `LOCAL`.
- V4.0.0 is intentionally limited to local folder selection and local public-rule listing. Applying local files and private `.private/` listing are separate later steps.

### Apply Selected = desired active SOLO state

- The checked rules are treated as the **complete desired active public SOLO set** for the current chat.
- On Apply, the extension compares the current selection with the rule set previously applied through the extension in that chat.
- Newly selected rules are freshly resolved from the current GitHub `main` commit and referenced through immutable commit-pinned GitHub URLs.
- Rules that remain selected are explicitly kept active without being reloaded.
- Rules that were active but are now deselected are explicitly **deactivated/unloaded for future replies**.
- Functional unload does not delete historical chat messages; it tells the current chat to stop applying deselected SOLO rules from that point forward.
- If all rules are deselected while a prior active set exists, **Apply Selected (0)** can deactivate the entire public SOLO set.
- Local Apply and Remote Download and Apply preserve an existing draft and existing attachments.

### Interface

- Button, Mini, Maxi User and Maxi Developer, with `<` / `>` navigation.
- Maxi User and Maxi Developer have separate per-mode geometry; each is draggable and independently resizable. The current Generic UI shell uses the bottom-left first-use default.
- The gap between Status and Account Custom Instructions is reduced to save vertical space.
- Browser toolbar icon toggles the floating panel.
- `Reload X` remains Developer-only and restores the current mode and geometry after extension reload.
- **GitHub SOLO**, About and Support/Donate remain available.

### Developer logging

- Technical logs are active only while **Maxi Developer** is active.
- User and Mini modes do not accumulate hidden DEBUG events.
- Developer mode exposes **Copy Log** and **Save Log**.
- No CI body, access token or cookie is written to the diagnostic log.

## Persistent local state

The extension stores only non-sensitive UI geometry plus the filenames of the public SOLO rules last applied through the extension for the current ChatGPT conversation path. This state exists only to compute later keep/load/deactivate differences.

## Not implemented yet

Private SOLO rule discovery, combined public/private Apply, and explicit Reapply/RELOAD remain future user-approved iterations. Local public-rule Apply has been implemented since V4.0.3.

## GitHub policy

The extension reads the public SOLO repository only. It performs no GitHub write operation.

### V4.0.1 folder selector fix

- Local folder selection now opens a dedicated `chrome-extension://` picker page. The picker invokes `showDirectoryPicker` in the extension origin rather than the ChatGPT content-script context, avoiding the unavailable picker API.
- Directory handles remain in the original IndexedDB database key and are read by the extension background worker. Listing scans the selected folder on each click when browser permission is granted.
- If the browser does not support the native directory picker even in the extension page, the V4.0.2 root-folder drag/drop or explicit public `.md` selection creates a local snapshot. Recursive `webkitdirectory` import was removed in V4.0.2. No private file contents are uploaded.
- The local picker returns focus to the originating ChatGPT tab after the selected repository is indexed.


## Local repository picker on Brave v4.0.2

- **Native read-only directory picker**: when available in Brave, choose the repository root once. The directory handle is saved in IndexedDB and root rules are listed live.
- **Drag and drop**: in the extension-owned picker tab, drag the repository root folder from the file manager into the drop area. Only immediate root-level `_RULES_SOLOLAST_*` files are read, without importing all subdirectories. The selected rule list is stored as a local snapshot. Drag again to refresh it.
- **Select Public Rule Files**: alternatively, select only the root public `.md` files with the ordinary multi-file chooser. This saves a local snapshot; select again to refresh.
- Local file access performs no GitHub fetch or DNS request. Snapshot mode is not live; native directory-handle mode is live.

## Local public rules: selection and Apply (v4.0.3)

The **List Public SOLO Rules from Local Repo** action now offers the same checkbox and action-bar UX as the GitHub source: per-row selection, **Select All**, **Clear**, and **Apply Selected**. Selected rows turn blue.

**Apply Selected** reads each newly selected local public rule in full, prepares it as a `.md` attachment, and submits a desired-state request to the active ChatGPT conversation. No GitHub DNS lookup or RAW link is needed. Already-active local rules are kept without reloading; deselected rules are explicitly deactivated for future responses. The chat history is not deleted.

Only root-level filenames starting with `_RULES_SOLOLAST_` qualify. `.private/`, subdirectories, and other local files are excluded. If an earlier drag/drop snapshot lacks stored rule bytes, repeat the local folder or file selection once. The extension never silently substitutes GitHub content for local content.

File attachment availability is controlled by the current ChatGPT website UI; if it does not acknowledge the attachments, the extension stops without claiming success.

## v5.0.1 — Draft-safe Apply and window behavior

- Local Apply and Remote Download and Apply preserve pre-existing draft text, existing attachments and completed transcripts. SOLO instructions are appended to the message, never used to replace the draft.
- A recording still in progress is not interrupted or submitted; complete recording before Apply.
- Refresh and Reload Ext leave the panel hidden. Click the toolbar icon to show Mini in its last saved position.
- For a first-time location without saved geometry, every mode starts bottom-left with an 8 px safe margin.
- Mini and Maxi User/Developer keep independent saved geometry and allow a 24x24 px technical resizing floor.
- The `.gitignore` exclusions provided by the user are included unchanged, including `.exports/`.
