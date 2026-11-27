<!--
################################################################################
# DOCUMENT INFORMATION

################################################################################
# Document Name     : CHANGELOG.md
# Document Path     : /CHANGELOG.md
# Project           : NoXoZ SOLO Control Center
# Author            : Bruno DELNOZ / NoXoZ.be
# Email             : bruno.delnoz@protonmail.com
# Version           : V6.0.3
# Date              : 2026-11-27
# Short Description : Release history — newest first
# Change History    : V6.0.3 - Verify logical new-chat transitions with reused SPA composers; add waiting diagnostics.
#                     V6.0.2 - New-chat composer isolation and 20-file attachment ceiling.
#                     V6.0.1 - Restore visible rule checkboxes; no injection logic change.
#                     V6.0.0 (2026-11-27) - Local Private/Modes and per-category Auto Inject / manual RELOAD.
#                     V5.0.3 (2026-11-09) - Export-style adjacent chevrons; no separate mode labels; Mini/Maxi edge/corner resizing, hidden-on-refresh and Reload X geometry recovery.
#                     V5.0.2 (2026-11-09) - Generic four-level UI, one-shot Reload X restore, independent drag/resize, preserved ui specifications.
#                     V5.0.1 (2026-10-31) - Preserve drafts/attachments on Apply; hidden startup with Mini toolbar reveal and stored geometry.
#                     V5.0.0 (2026-10-14) - Maxi tabs Public/Private/Custom Instructions; Local/Remote source toggle; GitHub rule attachment Download and Apply.
#                     V4.0.3 (2026-10-14) - Local rule selection, file attachments, Apply and deactivation.
#                     V4.0.2 (2026-10-14) - Add folder drop and individual rule file selection; no recursive import.
#                      V4.0.1 (2026-10-14) - Fix local picker by using extension-owned page and persistent IndexedDB bridge.
#                     V4.0.0 (2026-10-14) - Add persistent local repository selection and local public SOLO discovery.
#                     V3.0.0 (2026-10-11) - Add desired-state public SOLO synchronization/unload and compact Maxi labels/layout.
#                     V2.0.2 (2026-10-11) - Add visible selected-rule blue state and compact one-line rule metadata.
#                     V2.0.1 (2026-10-11) - Fix public SOLO active-version detection from authoritative metadata.
#                     V2.0.0 (2026-10-11) - Dynamic public SOLO rule discovery and current-chat Apply.
#                     V1.0.7 (2026-10-11) - Stable account Custom Instructions baseline.
################################################################################
-->

# CHANGELOG

## v6.0.3 — 2026-11-27 — Reused SPA composer support

- Replace the mandatory composer-remount prerequisite with explicit navigation, committed blank route, cleared previous message DOM (for reused editors), and stable empty composer verification. Preserve cancellation and one-attempt behavior.
- Preserve the original transition snapshot on repeated clicks; cancel pending automation on user editing or navigation away. Report concrete waiting conditions in Developer DEBUG.
- Preserve the attachment ceiling, manual Apply, local-only Auto Inject, Generic UI and Remote GitHub.
- Exclude `.docs/` from distribution archives, retaining root documentation and the Generic UI specification.

## v6.0.2 — 2026-11-27 — Auto Inject chat isolation

- Require explicit new-chat navigation and a stable replacement composer for SPA transitions. Cancel on navigation, history traversal, composer replacement or draft changes.
- Scope automatic file upload and send controls to the verified composer. No automatic retry after ambiguous failure.
- Limit Auto Inject selections across all categories and attachment-based Apply to 20 files per message, including existing detected attachments.
- Existing over-limit configurations are blocked until reduced; no silent truncation.

## v6.0.1 — 2026-11-27 — Visible rule checkboxes

- Give shared rule checkboxes explicit dimensions, border, checked mark and keyboard focus styling, independent of host page form styles.
- Applies to Auto Inject and manual rule selection in all categories. No changes to injection logic, storage keys, Remote GitHub or Generic UI.

## v6.0.0 — 2026-11-27 — Local families and Auto Inject

- Documentation revision: restore all 55 approved numbered requirements, clarify the current/historical precedence and record acceptance scenarios and implementation constraints. Runtime version and code unchanged.

- Added local Private and Modes tabs and category-scoped dynamic discovery, metadata, selection and explicit manual RELOAD.
- Added independent persistent Auto Inject selections within Public, Private and Modes; compact Mini indicator; one combined message in new blank chats only.
- Manual Apply remains independent and permits reloading selected files after Auto Inject; category deactivation preserves the other categories.
- Live directory access required for automatic injection, private reads and repeated RELOAD. Public/mode initial snapshot fallback retained; no private content stored or shipped.
- Preserved Generic UI, branding, repository history, `.gitignore`, Remote GitHub source handling and Custom Instructions; scoped Remote Apply to Public and guarded concurrent composer actions.

## v5.0.3 — Display navigation and Mini/Maxi resize correction

- Paired `<` and `>` controls replace redundant display-level labels; transitions remain BUTTON → MINI → MAXI USER → MAXI DEV, no wrap-around.
- Enlarged and visible Mini/Maxi edge and corner resize targets, including a discoverable lower-right grip, with a 24 x 24 px technical minimum.
- Dragging and resizing preserve independent per-mode geometry; hidden-on-refresh and one-shot Reload X restoration remain unchanged.
- No Account CI, SOLO GitHub, local rule listing, rule Apply, logging, About or Donate logic removed.

## v5.0.2 — Generic UI shell integration (historical)

- Integrated reusable `ui/generic-ui-config.js`, `ui/generic-ui.js`, and `ui/generic-ui.css` from the supplied Generic UI bundle, adapted to the SOLO root element and a separate SOLO storage namespace.
- Preserved the supplied source specification at `ui/GENERIC_UI_SPECIFICATIONS.md` (unaltered reference).
- Exactly four display levels with one-step `<` / `>` navigation: **BUTTON → MINI → MAXI USER → MAXI DEV**; no wrap-around or round-dot mode switch.
- Startup and ordinary page refresh remain **hidden**. Toolbar opening always shows **MINI**. Each mode defaults to bottom-left (8 px) on first use.
- Position is stored separately for BUTTON, MINI, MAXI USER and MAXI DEV. MINI, MAXI USER and MAXI DEV can resize down to a 24 × 24 px technical floor; saved positions and dimensions are independent per mode.
- **Reload X** preserves the active mode and its geometry using a one-shot per-tab restore marker; ordinary Refresh never triggers this restore.
- The existing ChatGPT business actions, GitHub/Local rule discovery and Apply, Custom Instructions, About, Donate, logging and local picker remain unchanged.

## v5.0.1 — 2026-10-31 — Non-destructive Apply and persistent Mini geometry

### Fixed

- Local **Apply Selected** and Remote **Download and Apply** append instructions to the existing ChatGPT draft, preserving its full text and previously attached files.
- An active voice dictation blocks only that immediate send, with no content deletion or automatic recording interruption; already-transcribed text remains part of the draft.
- Prevent repeated SOLO prompt insertion after an incomplete prior send.
- Confirm ChatGPT sent the assembled message before changing tracked SOLO active-rule state.
- Page refresh, extension reload, browser restart and reinjection start with the SOLO panel hidden. Clicking the Brave toolbar icon opens Mini.
- Mini position is saved when dragged and restored across reloads. The first-use fallback aligns to the screenshot beside AI Voice Control if detectable, otherwise uses proportional viewport coordinates.
- Maxi User/Developer are freely movable and can resize down to 155x180 px without snap-back to the right side. Previous positions and dimensions are retained.
- Added the unmodified user-provided `.gitignore`, preserving `.exports/` and all existing exclusions.

### Preserved

- Account CI v1.0.7 overwrite/verification, Local/Remote live SOLO discovery, current-chat Apply and unload, all tabs, developer logs, GitHub read-only, Donate, and toolbar click-to-hide.


## v5.0.0 — 2026-10-14 — Maxi tabs and remote GitHub file Download and Apply

### Added

- Maxi User and Maxi Developer now show three browser-like top-level tabs: **Public**, **Private**, and **Custom Instructions**. Only the selected panel is rendered.
- Public tab has an explicit **Local / Remote** source selector with a dark blue active state.
- **Local** preserves Select Local Repository Folder, List Public SOLO Rules from Local Repo, multi-select, Select All, Clear and attachment-based Apply.
- **Remote** preserves live GitHub listing, multi-select, Select All, Clear and the original immutable-URL **Apply Selected** action.
- New separate **Download and Apply (n)** in Remote fetches the latest `main` commit SHA, downloads the newly selected `_RULES_SOLOLAST_` files from that immutable commit via GitHub Contents API, attaches real `.md` files to the current ChatGPT composer, and submits the current-chat rule-state synchronization request. The model is explicitly told to read attached files and not to fetch GitHub itself.
- Downloaded file version, SHA, byte length and leading contents are available as expandable rule previews.
- Public Local/Remote and top-level tab selection are persisted with the existing UI layout.
- Private tab is a reserved placeholder. It does not read, enumerate, upload or reveal `.private/` files.

### Preserved

- V4.0.3 validated local file attachment Apply path, source-switch deactivation and per-chat active rule memory.
- V1.0.7 stable Custom Instructions account update/overwrite/verification, reload, Copy CI, Developer logs, Mini, Donate, GitHub SOLO, toolbar show/hide, layout/resizing and original GitHub immutable-link Apply.
- GitHub READ ONLY STRICT: public GitHub API GET only, never mutation.
- No `WHY.md`, no `TEST_REPORT.md`.


## v4.0.3 — 2026-10-14 — Local public SOLO selection and Apply parity

### Fixed

- Local SOLO rows are selectable by clicking the row or checkbox, with the same blue selected state as public GitHub rows.
- Added **Select All**, **Clear**, and **Apply Selected (n)** beneath the local public rules list, matching the GitHub section.
- Local Apply reads the complete selected public `.md` files from the selected repository at the moment of Apply (or from explicit locally captured file snapshots).
- Selected local files are attached to the current ChatGPT composer and an explicit rule-state synchronization request is sent only once attachments are confirmed. Local file loading does not require DNS or GitHub.
- A local Apply tracks the chosen rule set by chat, keeping already-active local rules and functionally deactivating deselected rules and previously GitHub-active sources.
- GitHub Apply can replace an active local selection without changing the validated GitHub read path.
- Fail-closed behavior if the ChatGPT upload control or attachment confirmation is unavailable: no false success.

### Preserved

- V4.0.2 local repository picker (native handle, drag/drop, file fallback), root-only `_RULES_SOLOLAST_` discovery, and all previously validated CI, GitHub, layout, Mini/Maxi, toolbar, Donate and Developer logging functions.
- No reading of `.private/`, no GitHub mutation and no network request for local rule loading.


## v4.0.2 — 2026-10-14 — Local picker avoids full-directory import

### Fixed

- Removed the `webkitdirectory` fallback that asked Brave to import every file recursively from a large repository.
- Added drag-and-drop of the local repository folder from the file manager onto the extension-owned picker. Only the folder root is enumerated. Subdirectories such as `.git` and `.private` are not traversed, and only files starting with `_RULES_SOLOLAST_` are read.
- Added a regular multi-file `.md` picker as an alternative, allowing users to select only the public rule files instead of importing a directory tree.
- Snapshot selections are stored locally without retaining an obsolete directory handle. A new drop or file selection refreshes the snapshot, while native directory handles still provide live listing when Brave's File System Access API is enabled.
- No network upload and no GitHub mutation are performed by local discovery.

### Preserved

- All V4.0.1 account Custom Instructions, GitHub live listing/apply/unload, developer logs, visual modes, donor link, icons, toolbar and documentation history.

## v4.0.1 — 2026-10-14 — Extension-origin local folder picker fix

### Fixed

- The local folder picker no longer runs inside the ChatGPT content-script origin, where `window.showDirectoryPicker` can be unavailable.
- A dedicated extension-owned picker tab receives the user's direct click, stores the directory handle under the extension origin in IndexedDB and sends selected repository metadata back to the originating ChatGPT tab.
- The service worker reads the same extension-origin handle for live, read-only local file enumeration. Permissions are checked and user-driven renewal is supported.
- An input-directory snapshot fallback is provided for Chromium environments where the native folder picker is unavailable in the extension origin.
- Preserved the existing V4.0.0 storage DB identity so an already-authorized directory handle remains recoverable.

### Preserved

- All Account CI update, GitHub public SOLO discovery/apply/unload, Mini/Maxi, toolbar, developer logging, support, version display, icons, and layout functions.
- Local public discovery only; private discovery and local Apply remain excluded.

## v4.0.0 — 2026-10-14 — Local repository public SOLO discovery

### Added

- **Select Local Repository Folder** in Maxi mode. The selected local repository root is obtained through Chromium File System Access after an explicit user click.
- Persistent local directory handle storage in IndexedDB. The full native path is not exposed by Chromium; the extension retains the directory handle and root folder name instead.
- **List Public SOLO Rules from Local Repo** scans the selected root directly for files beginning exactly with `_RULES_SOLOLAST_`.
- Local version detection uses the same authoritative metadata strategy as the GitHub list: `Version`, `Nom canonique`, or `Version actuelle`.
- Local rows show rule name, version, size and `LOCAL` in the existing compact layout.
- Local discovery performs no DNS lookup and no GitHub network request.

### Scope boundary

- V4.0.0 does **not** yet apply local rule file contents to the chat.
- V4.0.0 does **not** yet list or apply `.private/` rules.
- Existing GitHub listing/apply and Account Custom Instructions behavior remain unchanged.

### Preserved

- V3.0.0 desired-state GitHub public-rule load/keep/deactivate behavior.
- Account Custom Instructions update/overwrite verification.
- Mini / Maxi User / Maxi Developer, toolbar toggle, Reload Ext, Donate, GitHub SOLO and Developer-only logs.
- GitHub READ ONLY STRICT.

## v3.0.0 — 2026-10-11 — Desired-state public SOLO synchronization and functional unload

### Added

- **Functional rule unload/deactivation:** the checked public rules now represent the complete desired active public SOLO set for the current chat. Rules that were previously active but are later deselected are explicitly instructed to stop applying for future replies.
- **State difference calculation:** each Apply computes newly selected, kept-active and deselected rule sets. Kept rules are not reloaded; newly selected rules use fresh immutable GitHub sources.
- **Unload all:** if public SOLO rules were previously active through the extension, `Apply Selected (0)` can deactivate the whole managed public set.
- **Per-chat active-state memory:** only public SOLO filenames are stored for the current ChatGPT conversation path so later Apply actions can calculate load/keep/deactivate differences.

### Changed

- Maxi button label changed to **Update Account Custom Instructions**.
- Public discovery button changed to **List Public SOLO Rules from GitHub**.
- Reduced vertical spacing between Status and Account Custom Instructions in Maxi User and Maxi Developer.
- About/README/specifications now describe Apply as desired-state synchronization rather than additive-only loading.

### Preserved

- Stable account Custom Instructions behavior from V1.0.7 and later fixes.
- Live GitHub discovery, authoritative version parsing, selected-row blue highlighting, one-line rule metadata, 261px right-aligned Maxi geometry, Mini, toolbar toggle, Reload Ext, Donate, GitHub SOLO and Developer-only logs.
- GitHub READ ONLY STRICT.

## v2.0.2 — 2026-10-11 — Public SOLO Rule Selection Visibility and Compact Layout

### Fixed

- Selected public SOLO rules now change the entire rule row to a clearly different blue state immediately when checked; selection is no longer visible only through the checkbox/Apply counter.
- Public rule metadata is now displayed on the same line as the family name: family/name on the left, version / byte size / abbreviated Git blob SHA on the right. This reduces vertical space and keeps the rule list readable in the compact 261px Maxi layout.
- The V2.0.1 authoritative version parser is preserved unchanged, so current metadata resolves CTX239 / SOLO135 / SOLO420 rather than historical body references.

### Regression scope

- No change to GitHub discovery, Apply Selected semantics, Account CI, Mini/Maxi geometry, toolbar toggle, Reload Ext, Donate, or Developer-only logging.

## v2.0.1 — 2026-10-11 — Public SOLO Version Detection Fix

### Fixed

- Fixed Contextualisation being displayed as `CTX238` while the selected `_RULES_SOLOLAST_CONTEXTUALISATION.md` explicitly declares `Version : V239`.
- Version detection now reads only authoritative metadata fields (`Version`, `Nom canonique`, `Version actuelle`) near the document header.
- Historical references such as `CTX238` inside a V239 summary/body can no longer override the active version.
- The immutable Git commit/blob selection logic is unchanged; this was a parser/display/prompt-metadata defect, not stale GitHub content.

### Regression scope

- No change to Account CI behavior, GitHub discovery, Apply Selected, layout, toolbar toggle, Reload Ext, Donate, or Developer-only logging.

## v2.0.0 — 2026-10-11 — Dynamic Public SOLO Rules

### Added

- **List Public SOLO Rules**: live GitHub repository-root discovery of every public file whose filename starts exactly with `_RULES_SOLOLAST_`. No family list is hard-coded.
- Consistent GitHub snapshot: discovery is pinned to the current `main` commit SHA and each listed rule is read at that exact immutable commit.
- Rule checkboxes, Select All, Clear and **Apply Selected**.
- Displayed rule metadata: detected version, byte size and abbreviated Git blob SHA.
- Apply-time freshness: the current `main` commit and every selected rule are fetched again immediately before the current-chat Apply request.
- Current-chat automation: Apply writes and sends a purpose-built message through the ChatGPT composer containing immutable GitHub sources for the selected rules. An existing unsent composer draft blocks Apply instead of being overwritten.
- Mini `Public Rules` action opens Maxi and performs live discovery.

### Changed

- Developer diagnostics now run only while **Maxi Developer** is active. User and Mini modes no longer accumulate hidden DEBUG history.
- CI source labels now describe the GitHub Contents/current-blob mechanism used by the stable V1.0.7 implementation.
- About/README/SPECIFICATIONS updated to describe only currently implemented V2.0.0 functionality.

### Preserved

- Entire validated V1.0.7 Custom Instructions workflow, page refresh, toolbar toggle, Reload Ext, Mini/Maxi layout, right alignment, resizing, Copy CI, GitHub SOLO, Donate, Copy Log and Save Log.
- GitHub remains strictly read-only. No private rule content is included.

---

# Changelog — NoXoZ SOLO Control Center

## v1.0.7 — 2026-10-11 — Fresh current blob and post-update page reload

### Fixed

- **Fresh SOLOLAST on every Update Account CI click:** the extension now resolves `_CUSTINST_SOLOLAST_CUSTOM_INSTRUCTIONS.md` through GitHub's Contents API with `ref=main`, `cache: no-store`, explicit no-cache headers and a unique request URL. The returned **current Git blob SHA** and Base64 file bytes are used directly. A stale previous preview is never reused when this lookup fails.
- **Apply re-check uses the same current-blob source:** Apply still performs its mandatory second source read before any account write. If the blob/content changed after preview, the account is not modified and the new preview must be reviewed first.
- **Automatic ChatGPT page refresh after verified overwrite:** once PATCH and independent GET confirm both Custom Instructions fields, the current ChatGPT page reloads automatically after a short delay so the page session picks up the updated account instructions.
- **Diagnostics:** DEBUG records the first 12 characters of the Git blob SHA, never the CI body, cookies or tokens.

### Preserved

- Authenticated overwrite, dual-field verification, transient Bearer retry only after 401, right-aligned 261px Maxi User/Developer, Mini, toolbar toggle, Reload Ext, Copy CI, GitHub SOLO, Donate, About, Copy Log and Save Log.


## v1.0.6 — 2026-10-11 — Real overwrite verification

### Fixed

- **Confirmed V1.0.5 false positive:** the extension could report `updated and verified` when `traits_model_message` matched the requested SOLOLAST content while the visible account Custom Instructions remained unchanged.
- **Dual-field verification:** PATCH and independent GET are now evaluated against both `traits_model_message` and `about_model_message`. The release may say **verified** only when both contain the requested CI text, allowing only terminal CR/LF normalization.
- **Overwrite fallback:** the first PATCH continues to mirror the captured manual ChatGPT request (`traits_model_message` only). If the response proves the two CI representations diverge, one guarded fallback PATCH sends the reviewed CI text to both fields before independent read-back.
- **Diagnostics:** DEBUG reports whether the guarded overwrite fallback was needed, without logging CI bodies, session tokens, cookies or account identifiers.

### Preserved

- Fresh GitHub `SOLOLAST` fetch before preview and before Apply, explicit owner confirmation, authenticated same-origin request flow, optional transient Bearer retry after 401, Mini / Maxi User / Maxi Developer, 261px right-aligned Maxi layouts, toolbar toggle, Reload Ext, Copy CI, GitHub SOLO, Donate, About, Copy Log and Save Log.
- Public package remains free of HAR files, `.private/`, `.docs/`, WHY and TEST_REPORT.

### Validation boundary

- The V1.0.6 logic is tested against simulated responses for: both fields already synchronized, traits-only divergence, guarded dual-field overwrite success, overwrite refusal, and read-back mismatch. Live persistence still depends on ChatGPT's undocumented internal API.

## v1.0.5 — 2026-10-11 — Server-normalized CI response and truthful DEBUG version

### Fixed

- **CI PATCH false failure:** a recorded successful `PATCH /backend-api/user_system_messages` response contains one fewer character than the submitted CI because ChatGPT strips its terminal LF. Compare requested and returned `traits_model_message` exactly, except for **terminal line-break characters only**; all other changes continue to be rejected. A 200 response is not automatically considered a verified account update.
- **Independent GET verification:** apply the same restricted terminal-line-break equivalence to GET read-back. Report **updated and verified** only if the independent GET matches, using this equivalence. Report **PATCH echoed expected content, read-back unavailable** if GET fails or is unsupported; no false independent-verification claim.
- **Developer DEBUG startup:** use the `VERSION` constant instead of the stale literal `v1.0.3`. Manifest, header and UI now report `v1.0.5` consistently.

### Preserved

- Entire v1.0.4 authenticated page-origin PATCH, optional ephemeral Bearer retry after 401, secure no-token logging, fresh RAW download on every action, confirmation, Mini, compact right-aligned Maxi User/Developer, toolbar toggle, Reload Ext, Copy CI, Donate, About, GitHub SOLO, DEBUG and Copy/Save Log.
- The full append-only release history below. No HAR, session token, `.private/`, `.docs/`, WHY or test report in this public package.

### Validation boundary

- The captured manual HAR proves that ChatGPT may strip one final LF while accepting the update with HTTP 200. Automated tests cover this behavior and disagreement scenarios. Real v1.0.5 authenticated persistence is **not** yet confirmed in the owner's Brave browser.

## v1.0.4 — 2026-10-11 — Authenticated CI HTTP 401 fallback

### Fixed

- **Account CI HTTP 401:** after the confirmed v1.0.3 error, allow one retry with the **runtime `accessToken` from the already-signed-in same-origin `/api/auth/session` response**, but only when the first cookie-authenticated PATCH receives HTTP 401. No hard-coded token, persistence, logging, exports or GitHub transmission. The fallback uses `Authorization: Bearer` only toward `https://chatgpt.com/backend-api/user_system_messages`; redirects are rejected.
- **Independent GET verification:** retry the read-back once on HTTP 401 with the same temporary session access token, if one is available. A successful PATCH is never reported as independently verified when GET fails.
- **Diagnostics:** annotate results with the non-sensitive authentication path (cookies or transient Bearer retry) and distinguish continued HTTP 401 from a verified write.

### Preserved

- All v1.0.3 layout and behavior: 261px right-aligned Maxi User/Developer, Mini, toolbar toggle, Reload Ext, always-fresh GitHub SOLOLAST, CI preview/confirm, Copy CI, Donate, GitHub SOLO, DEBUG/Copy Log/Save Log.
- Original README, specifications and prior release history. No WHY, TEST_REPORT, private folders or user HAR data in the release.

### Validation boundary

- Static checks and mocked authenticated requests are tested. The actual ChatGPT internal API response **must be verified in the owner's signed-in Brave session**. The HAR showed a successful first-party PATCH without a visible Bearer header, so the Bearer retry is an **experimental fallback, not an established requirement**.

## v1.0.3 — 2026-10-11 — Authenticated account CI and shared compact Maxi layout

### Added

- **Apply CI (Session):** on explicit confirmation, fetch the live `SOLOLAST` again, check that it matches the visible preview, and run the authenticated account PATCH directly in the active ChatGPT tab (same-origin browser cookies; no hard-coded tokens, token extraction, or credential storage).
- **Account verification:** compare the exact `traits_model_message` returned by PATCH, then attempt independent GET read-back. Report when GET read-back is unavailable or differs, instead of inventing success.
- **Session and error handling:** check active account using `/api/auth/session`; handle missing session, HTTP 401/403, unsupported internal API, changed source between preview and apply, and rejected server response. No automatic backup in this personal POC.

### Fixed

- **Shared compact Maxi size:** User and Developer open at the same 261 x 600 px (20% smaller width than former User 326 px), pinned to the browser's right side on mode switches; drag and 8-way resize remain available.
- **GitHub SOLO:** opens the public `bdelnoz/regles_contextualisation` rules repository, not the extension repository.
- **No manual settings navigation:** the Apply action no longer depends on locating the Settings button in the page DOM; **Copy CI** remains available upon owner request.

### Retained

- All existing Mini / Maxi User / Maxi Developer features, blue branding and icons, Reload Ext, toolbar show/hide recovery, Donate, About, DEBUG/Copy Log/Save Log, fresh GitHub reads and full prior changelog below.

### Validation caveat

- Static and offline simulated Chromium checks can validate request logic and UI, but only testing in a signed-in Brave session can establish that ChatGPT currently accepts this unofficial authenticated endpoint. Session tokens from the provided HAR are never embedded in the extension.

## v1.0.2 — 2026-10-11 — Dynamic SOLOLAST and export-aligned lifecycle

### Fixed

- **Latest account CI:** each click performs a fresh GitHub RAW request for `_CUSTINST_SOLOLAST_CUSTOM_INSTRUCTIONS.md`, cache-busted and with `no-store`. The retrieved file determines the CI revision; no CI005 hard-coded minimum or CI004 block. A failed fetch never leaves the previous preview eligible for replacement.
- **Reload Extension:** followed ChatGPT Export's acknowledgement/reload and post-start tab-refresh ordering. The temporary marker is created before asking the worker to reload; restarted content scripts get a clean session.
- **Toolbar click:** use the same send / reinject / retry model as ChatGPT Export when the content script was invalidated.
- **DEBUG logs:** diagnostics run throughout the session, reset automatically on extension/tab reload or browser restart, never persist between sessions, and offer separate Copy Log / Save Log actions.
- **Compact/window controls:** right and left chevrons replace the round expand/collapse arrows.

### Packaging

- Removed `WHY.md` and `TEST_REPORT.md` from the delivered ZIP at the owner's direction. Developer test results remain outside all public deliverables.
- Documentation remains in English. Full prior release history below is preserved.

### Validation

- Node JavaScript syntax, JSON parsing, archive integrity, script lifecycle simulations and headless Chromium UI smoke checks. Live signed-in Brave settings integration remains unverified.

## v1.0.1 — 2026-10-11 — Critical lifecycle and debug fixes

### Fixed

- **Toolbar icon show/hide:** tab messaging now waits for an acknowledgement, detects missing/invalidated content scripts, reinjects CSS/JS when necessary, and explicitly reopens the panel; repeat clicks reliably toggle visibility on an active script.
- **Developer Reload Ext:** the MV3 worker acknowledges the action, stores a short-lived pending-reload marker, calls `chrome.runtime.reload()`, then refreshes ChatGPT tabs when the new worker initializes. This prevents orphaned content scripts after reload.
- **Fresh CI GitHub RAW:** uses a unique query string on each fetch in addition to `cache: no-store`, displays the detected source version and response cache age in verbose logs, and refuses to replace account instructions with CI004 when CI005+ is expected.
- **Stale CI fail-closed:** beginning a new fetch clears the previous preview; failed requests cannot leave old CI text eligible for Apply.
- **Developer diagnostics:** DEBUG console traces, separate **Copy Log** and **Save Log** buttons; saved logs are user-initiated `.log` downloads with a browser Save dialog.

### Preserved

- Three existing UI modes, blue branding/icon set, all original settings automation safeguards, Support/Donate, About/GitHub, window geometry and eight resize handles.
- Source and private rule policies; no GitHub write operations or private asset export.

### Validation

- Node syntax, JSON manifest, scripted background tests of the reload/toggle/recovery/cache-bust/download lifecycle, and headless Chromium offline UI mock.
- Still unverified: live Brave/ChatGPT authenticated page integration and actual server persistence of Custom Instructions.

## v1.0.0 — 2026-10-11 — First personal-use POC

### Added

- First installable Chromium Manifest V3 extension from an empty baseline.
- Toolbar S action toggles the floating panel on ChatGPT tabs.
- Three independent views: Mini, Maxi User, Maxi Developer, with persisted geometry and eight-direction Maxi resizing.
- Updated blue branding and original `S` toolbar icons from Branding v0.2.0.
- GitHub RAW read-only downloader for the verified `_CUSTINST_SOLOLAST_CUSTOM_INSTRUCTIONS.md` source.
- Visible CI preview, explicit replacement confirmation, guarded settings navigation, editable-field ambiguity check, Save attempt with honest status, and Copy CI fallback.
- About and GitHub navigation; donated Stripe link identical to the provided ChatGPT Export v7.0.0 reference.
- Developer-only Reload Ext and temporary technical logs with Copy LOG.
- Public `README.md`, `SPECIFICATIONS.md`, `INSTALL.md`, `WHY.md`, `DONATE.md`, `PRIVACY.md`, and `TEST_REPORT.md`.

### Safety

- No remote GitHub writes, no private `.private/` content packaged or uploaded, no `.gitignore` replacement, no automatic account modification on extension startup, and no unsupported account-save success claim.

### Limitations

- UI automation depends on the current ChatGPT settings structure and must be verified with a signed-in test.
- Other SOLO management features remain outside this release.

*History begins with v1.0.0; there are no earlier functional releases of this project.*

