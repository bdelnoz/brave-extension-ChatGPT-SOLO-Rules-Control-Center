<!--
################################################################################
# DOCUMENT INFORMATION

################################################################################
# Document Name     : SPECIFICATIONS.md
# Document Path     : /SPECIFICATIONS.md
# Project           : NoXoZ SOLO Control Center
# Author            : Bruno DELNOZ / NoXoZ.be
# Email             : bruno.delnoz@protonmail.com
# Version           : V6.0.3
# Date              : 2026-11-27
# Short Description : Approved functional and technical specifications — v6.0.0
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
#                      V3.0.0 (2026-10-11) - Define public SOLO desired-state synchronization/unload and revised Maxi labels/spacing.
#                     V2.0.2 (2026-10-11) - Selected-rule blue state and compact one-line metadata.
#                     V2.0.1 (2026-10-11) - Authoritative public SOLO version detection.
#                     V2.0.0 (2026-10-11) - Dynamic public SOLO discovery and Apply.
#                     V1.0.7 (2026-10-11) - Stable account Custom Instructions baseline.
################################################################################
-->

# NoXoZ SOLO Control Center — Specifications v6.0.3

## v6.0.1 — Checkbox visibility correction (2026-11-27)

All 55 approved v6.0.0 requirements below remain in force. Auto Inject and manual rule selection must display a visible square before each rule name, with a distinct check mark when selected, independent of host page styles. Clicking the checkbox or its label toggles only its own selection. Keyboard focus and disabled state are visible. Stored preferences and injection behavior remain unchanged.

## v6.0.0 — Approved functional baseline (2026-11-27)

### Normative scope and baseline

The official development baseline is the user-supplied local repository archive `brave-extension-ChatGPT-SOLO-Rules-Control-Center(2).zip` (manifest 5.0.3). The local rule-tree reference is `regles_contextualisation.zip`. The following 55 requirements reconstruct the approved conversation specification in English, retaining its numbering and scope. They are requirements, not a claim of 55 individually passed tests. They supersede incompatible historical v5 requirements. Existing unaffected requirements and the supplied `ui/GENERIC_UI_SPECIFICATIONS.md` remain applicable.

All new rule and mode features are local-only. Remote GitHub and account Custom Instructions retain their existing functionality. No repository contents are modified remotely.

### 1. Interface organization

1. Provide four top-level tabs in MAXI USER and MAXI DEV: Public, Private, Modes and Custom Instructions. Display only the active tab's content.
2. Place Auto Inject inside each relevant tab, below the top-level navigation, not in a global section above the tabs.
3. Maintain independent Auto Inject preferences for Public, Private and Modes.
4. Do not expose Auto Inject in Custom Instructions.

### 2. Public tab

5. Preserve the existing Public Local / Remote source selector.
6. Provide three independent Auto Inject checkboxes: Contextualisation, Scripting and Operator, mapped respectively to `_RULES_SOLOLAST_CONTEXTUALISATION.md`, `_RULES_SOLOLAST_SCRIPTING.md` and `_RULES_SOLOLAST_RULESOPERATOR.md`.
7. Always read automatic Public sources from the local repository, even if Remote is selected for manual Public operations.
8. Preserve existing Public manual listing, selection and Apply functions, including Local and both existing Remote actions; local manual reload follows requirements 32–39.

### 3. Private tab

9. Dynamically list local private SOLO rules directly under `.private/`, matching `_RULES_PRIVATE_*.md`.
10. Provide an individual Auto Inject checkbox for each available private rule.
11. Support multiple manual selections and manual Apply of private rules.
12. Discover newly added matching private files on listing without changing the extension code.
13. Never use GitHub Remote for private discovery or loading.

### 4. Modes tab

14. Dynamically discover root-level local files starting with `_MODE_SOLOLAST_` and ending with `.md`.
15. Show each mode's name, detected version and size.
16. Provide an individual Auto Inject checkbox for each mode.
17. Provide separate manual multi-selection, Select All, Clear and Apply Selected controls.
18. Attach the actual selected Markdown files to the current chat, rather than submitting remote URLs.
19. Support activation, explicit reactivation/reload and functional deactivation of modes. Deactivation affects future requested behavior, not historical conversation messages.
20. Discover future matching modes without a code change; do not hard-code the five currently supplied modes as the complete list.

### 5. Auto Inject — global execution

21. Detect the creation/opening of a new chat automatically.
22. Collect the configured Auto Inject selections from all three categories, independently of the currently displayed tab.
23. Read selected files from the current local repository at injection time, not stale snapshots.
24. Submit all configured rules and modes together in one message with actual Markdown attachments.
25. Use the approved load order: Contextualisation, Scripting, Operator, Private, Modes. Within Private and Modes, retain the configured order.
26. Operate even when the floating UI is hidden.
27. Persist automatic preferences across ordinary Refresh, Reload X and browser restart.
28. Never automatically reinject simply because an existing conversation was reopened or refreshed.
29. Prevent duplicate automatic injection for the same new conversation; never use this automatic protection to block explicit manual Apply.
30. If no automatic checkbox is selected, do not inject anything.
31. Surface reading, attachment or sending errors; do not report success when submission is unconfirmed.

### 6. Manual injection and reinjection — essential requirement

32. Permit manual Apply of a rule or mode that has already been injected automatically, regardless of whether its Auto Inject checkbox remains enabled.
33. Permit repeated explicit manual reinjection without an automatic once-per-chat restriction.
34. Read the current local file again for each manual reinjection; do not reuse stale contents.
35. When the requested file has already been loaded, issue an explicit `RELOAD` instruction for it, in accordance with the SOLO no-implicit-reload principle.
36. Apply the once-per-new-chat duplicate prevention only to Auto Inject. Manual Apply remains user-controlled; composer safety checks still apply.
37. Manual Apply must not alter any Auto Inject checkbox or preference.
38. Changing Auto Inject preferences must not automatically activate, reload or deactivate rules in the current conversation; the changes affect subsequent new chats.
39. Keep category-scoped manual desired state: applying or clearing Modes must not deactivate Public or Private; equivalent isolation applies to the other categories. Public Local and Remote remain alternative sources for the Public category, as in v5.

### 7. Preserve existing behavior

40. Preserve the Generic UI's exact four logical levels: BUTTON, MINI, MAXI USER and MAXI DEV.
41. Preserve mode transitions, independent geometry persistence, drag/resize behavior and Reload X restoration; ordinary Refresh and startup stay hidden, and the toolbar reveals MINI. The unchanged Generic UI reference defines the detailed requirements.
42. Provide a compact Auto Inject status indicator in MINI rather than duplicating all category checklists there; allow access to the configuration in Maxi.
43. Preserve all existing account Custom Instructions functions, including fresh GitHub source retrieval and verified account update.
44. Do not change the existing Remote GitHub business functionality. Scope its desired-state changes to Public so newly introduced categories survive a Public operation.
45. Preserve existing composer drafts, completed voice transcriptions and existing attachments during explicit manual Apply. Never interrupt active dictation or prematurely submit it. Automatic injection must not submit a user's unsent draft or unrelated attachments.
46. Restrict debug output and Developer-only diagnostic controls to MAXI DEV.

### 8. Delivery requirements

47. Deliver a complete GLOBAL ZIP, not merely a patch; the extracted root must match its archive stem.
48. Supply complete, synchronized Markdown documentation in English.
49. Retain the full CHANGELOG with the newest entry first and historical entries preserved.
50. Retain `ui/GENERIC_UI_SPECIFICATIONS.md` intact alongside the three Generic UI modules.
51. Preserve the original `.gitignore` and all exclusions, including `.exports/`.
52. Do not package private SOLO rule contents in the public extension archive.
53. Do not introduce `WHY.md` or `TEST_REPORT.md` into the release.
54. GitHub is strictly read-only. No remote repository writes.
55. Perform functional and regression checks before delivery; distinguish simulated tests from live Brave/ChatGPT acceptance.

### 9. Approved UI clarification

The Auto Inject checkboxes and manual selection checkboxes represent distinct purposes. The approved design has a separate Auto Inject section inside each of Public, Private and Modes, followed by manual listing and selection. An alternative single-list layout with adjacent Auto Inject checkboxes was briefly raised and then withdrawn before the GO; it is not an additional requirement. The Mini indicator opens the settings; Custom Instructions contains no automatic injection settings.

### 10. Implementation constraints and acceptance notes (v6.0.0)

These constraints describe the delivered implementation and must not be confused with newly approved requirements:

- Automatic preferences start unchecked. Selecting a different repository clears saved preferences; restoring the same native directory retains them. The Public automatic choices are fixed; private/mode discovery remains dynamic.
- Native extension-origin directory access is required for Auto Inject, Private and repeated local RELOAD. Initial manual Public/Modes Apply may use an explicitly selected snapshot; snapshots are identified and do not guarantee current bytes. No recursive repository import and no private-content snapshots. Local file size limit: 800,000 bytes; selection limit: 32 files per category.
- Auto Inject attempts one send per fresh blank-chat epoch, waits for a blank composer and has a 15-second eligibility window. Ordinary refresh and history navigation must not initiate it. No automatic retry after an ambiguous send. Existing attachments and changed drafts are guarded; an aborted operation may leave attachments in the composer for the user to inspect.
- Current manual Apply reloads selected current local files when already requested, and Clear followed by Apply requests category-specific deactivation. The existing composer attachment-name collision check may reject an attempt if the same filename is still present in an unsent draft; this is not the automatic per-chat duplicate protection.
- After successful Auto Inject, the current implementation populates manual selection with the requested active files. Auto preferences remain separate from manual edits and are not changed by them. This is a display synchronization of the active set, not an extra automatic send.
- The extension confirms message delivery using the current ChatGPT DOM adapter; a successful submission does not establish that the model read to EOF or actually applied the rules. Browser DOM and directory permissions may change. Live Brave/ChatGPT acceptance remains outstanding.
- Private listing reads matching files to derive metadata; file contents are attached only on configured automatic or explicit manual Apply. No private contents are saved as snapshots or included in the distribution.
- Existing remote Apply is category-scoped to Public to preserve Private and Modes; remote source retrieval and account CI behavior remain unchanged. No new host permissions.

### 11. Acceptance scenarios for future regression checks

| Scenario | Expected behavior | Requirements |
|---|---|---|
| Open each Maxi tab | Auto Inject appears only inside Public, Private and Modes; only active pane displayed | 1–4 |
| Public Remote is selected | Automatic files still read locally; both legacy Remote manual actions remain | 5–8, 44 |
| Add a matching private or mode file | New row and independent automatic/manual options after listing | 9–20 |
| New blank chat with selections across categories | One combined automatic message with current local attachments in category order | 21–26 |
| Refresh/reopen an existing chat | Preferences remain, no automatic duplicate | 27–29 |
| All automatic boxes unchecked or file inaccessible | No send or false success | 30–31 |
| Auto CTX then manual CTX twice | Both explicit manual requests allowed; current bytes, explicit RELOAD; auto setting unchanged | 32–38 |
| Apply or Clear Modes while Public and Private active | No cross-category unload | 19, 39 |
| Refresh and toolbar open; all arrows; drag/resize; Reload X | Exact Generic UI behavior and saved geometry | 40–42 |
| Account CI and Remote operations | Existing operations remain functional and read-only with respect to GitHub | 43–44, 54 |
| Manual Apply with draft/attachments or active recording | Preserve existing content; never interrupt recording or prematurely submit it | 45 |
| Debug and archive inspection | Developer-only diagnostics; all documentation and exclusions present; no private contents or forbidden reports | 46–55 |

The scenarios are acceptance criteria, not a new test report. This documentation revision does not change runtime code or repeat live integration tests.

## Previous release reference (v5.x)

The remaining sections retain historical descriptions verbatim where possible; the current release requirements and unchanged Generic UI specification take precedence. Statements about draft blocking, no automatic injection, private placeholders, older geometry and no reload describe earlier releases only.

This document describes the functionality implemented through the public V5.0.0 release. Historical brainstorming under the owner's local excluded `.docs/` directory is not a release specification.

## 1. Account Custom Instructions Manager

1. `Update Account Custom Instructions` must resolve the current `_CUSTINST_SOLOLAST_CUSTOM_INSTRUCTIONS.md` through the GitHub Contents API on every click.
2. The extension must not trust a previous preview when a fresh lookup fails.
3. `Apply CI (Session)` must perform a second fresh lookup before account modification.
4. The signed-in ChatGPT session is used without hard-coded credentials. Runtime tokens are never persisted or logged.
5. A verified account update requires the stable server persistence checks from the V1.0.7 baseline and later fixes.
6. After a verified update, the active ChatGPT page reloads automatically.

## 2. Dynamic Public SOLO Rule Discovery

1. `List Public SOLO Rules from GitHub` queries the public GitHub repository live.
2. Discovery includes every file whose filename starts exactly with `_RULES_SOLOLAST_`.
3. Nothing is allowed before `_RULES`; no leading wildcard is part of the naming rule.
4. Everything after `_RULES_SOLOLAST_` is treated as the public rule identifier; known families are never hard-coded.
5. Root listing and rule reads are pinned to one current GitHub `main` commit SHA for a consistent snapshot.
6. The UI supports one, several or all selections through checkboxes.
7. Display metadata includes family/name, detected version, byte size and abbreviated blob SHA.
8. Version detection uses explicit metadata fields only (`Version`, `Nom canonique`, or `Version actuelle`). Historical prose must never override the active version.
9. A selected rule has an immediately visible alternate blue row state.
10. Rule rows remain vertically compact: name at left; version, size and blob metadata at right on the same line.

## 3. Desired-State Apply / Functional Unload

1. The current checkbox selection represents the **complete desired active public SOLO rule set** for the current ChatGPT conversation.
2. The extension tracks the public rule filenames previously applied through the extension for that conversation path.
3. On `Apply Selected`, the extension calculates three sets: newly selected, kept active, and deselected/deactivated.
4. Newly selected rules are resolved freshly from the current `main` commit before the request is sent.
5. The current chat request identifies exact filenames, detected versions, Git blob SHAs and immutable GitHub sources for newly loaded rules.
6. Rules already active and still selected are kept active without a reload.
7. Rules previously active but now deselected are explicitly instructed to stop applying for future replies.
8. Functional unload is contextual deactivation only; the extension does not delete historical messages or rewrite conversation history.
9. If a prior active set exists, an empty selection may be applied to deactivate all public SOLO rules managed by the extension.
10. After the Apply request is confirmed as sent, the desired active filename set becomes the extension's stored state for that chat path.
11. The extension does not claim that historical context has been physically removed.
12. If the ChatGPT composer contains an unsent draft, Apply must stop rather than overwrite it.
13. The extension never applies rules automatically at page load, browser start or extension reload.

## 4. Local Repository Public SOLO Discovery

1. Maxi mode exposes **Select Local Repository Folder**.
2. The picker must be initiated only by an explicit user click and request read-only access.
3. The selected root is persisted as a `FileSystemDirectoryHandle` in IndexedDB.
4. The browser security model does not expose the full native filesystem path; the extension must never claim that it has the absolute path.
5. **List Public SOLO Rules from Local Repo** scans only the selected repository root.
6. Matching requires `filename.startsWith("_RULES_SOLOLAST_")`. No leading wildcard is permitted.
7. Only files are listed; directories are ignored.
8. Local rule version detection must use authoritative metadata fields (`Version`, `Nom canonique`, `Version actuelle`) and must not infer versions from historical body text.
9. Local listing shows compact one-line metadata: detected version, byte size, `LOCAL`.
10. Local listing performs no GitHub API request, RAW request, DNS resolution or other network operation.
11. If persisted read permission is no longer granted, a permission request may occur only during an explicit local user action.
12. V4.0.0 does not yet send/apply local file bodies to ChatGPT.
13. V4.0.0 does not yet scan `.private/`.

## 5. Interface and diagnostics

1. BUTTON, MINI, MAXI USER and MAXI DEV are the four Generic UI levels; transitions are one-step only.
2. Maxi User and Maxi Developer have independent persisted positioning and sizing, with an 8 px bottom-left first-use default.
3. The status-to-content vertical gap stays compact in Maxi; Generic UI v5.0.2 governs shell geometry.
4. Maxi label text uses `Update Account Custom Instructions` and `List Public SOLO Rules from GitHub`.
5. Mini provides compact access to Custom Instructions and Public Rules.
6. Developer logging runs only while Maxi Developer is active. User and Mini activity is not accumulated as hidden DEBUG history.
7. Copy Log and Save Log remain Developer-only.
8. GitHub SOLO opens the public `regles_contextualisation` repository.
9. Support/Donate and About remain available.

## 6. Explicit exclusions from V4.0.0

- Private `.private/` rule discovery.
- Applying local public rule bodies to the current chat.
- Combined public/private selection.
- Explicit Reapply/RELOAD of already active rules.
- Persistent audit trail.
- Automatic rule application.

These items require later explicit development approval.

## V4.0.1 local picker runtime correction

1. Local folder selection MUST be initiated from a dedicated extension-owned page, not from a ChatGPT content script.
2. The page MUST request a local directory only on user click and save its read-only handle in extension-origin IndexedDB.
3. The background worker MUST enumerate `_RULES_SOLOLAST_*` public root files from that authorized handle without network/DNS/GitHub calls.
4. On any permission loss, the page MUST allow the user to restore access; no silent privilege escalation.
5. Selection MUST return its non-sensitive filename/version/size metadata to the originating ChatGPT tab.
6. The existing GitHub-based CI/public SOLO Apply feature set, layout, modes, Developer log, and support actions MUST remain unchanged.
7. If native File System Access is unavailable in the extension-owned page, an explicit directory-input fallback MAY produce a metadata snapshot, which requires re-selection to refresh.

### V4.0.1 specification change history

- 2026-10-14 21:55 CEST: Added extension-owned picker and permission recovery requirements without removing V4.0.0 requirements.


## V4.0.2 — Local repository picker non-recursive fallback

- No control may invoke an `input[webkitdirectory]` fallback to import a complete repository tree.
- When native `showDirectoryPicker` is unavailable, an extension-owned drag/drop area must accept the repository root and enumerate **only immediate children**, filtering names by `startsWith('_RULES_SOLOLAST_')`.
- A standard multiple-file chooser must permit user-selected public rule files only.
- Save snapshot selections locally and clearly label them as snapshots; request a new drop/selection to refresh. Native persistent directory handles retain live read support where the browser permits it.
- Never read from nested `.git`, `.private`, or other subfolders as part of public discovery.
- Preserve all previously working features and remote GitHub read-only rules.

## v5.0.0 — Three Maxi tabs and GitHub download-and-attach Apply

1. Maxi User and Maxi Developer MUST display only the selected top-level tab: **Public**, **Private**, or **Custom Instructions**. The status, mode controls, Donate, About and Developer diagnostic footer MUST remain accessible.
2. Public MUST provide a **Local / Remote** switch. **Local** uses exactly the existing locally authorized root directory / user-selected snapshot logic, with no GitHub/DNS access. **Remote** uses the existing public GitHub API discovery.
3. All V4.0.3 Local selection, local file attachment and functional unload behavior MUST be preserved unchanged.
4. Remote MUST preserve the original **Apply Selected (n)** action which submits immutable URLs for model-side reading.
5. Remote MUST additionally provide a distinct **Download and Apply (n)** action that resolves the latest GitHub `main` commit, reads each newly selected rule at that commit, validates file name and content, and attaches the actual downloaded `.md` bytes through ChatGPT's upload control.
6. Download and Apply MUST NOT ask ChatGPT to fetch remote rules. The chat receives real file attachments and explicit instructions to read them fully. If attachment confirmation fails, no synchronization message may be sent and the UI MUST NOT claim success.
7. A newly downloaded source MUST be associated with its exact Git commit SHA, Git blob SHA, detected authoritative version and byte size. UI preview MAY show the first 1,700 characters of each new source; full text remains in the attachment.
8. The current selected set is the desired active rule set. Deselecting old rules produces functional deactivation; already-active families MUST NOT be automatically reloaded. The same per-chat persistence applies across Remote and Local source switches.
9. The Private tab is a **reserved UI placeholder only**. It MUST NOT enumerate, upload or read private rule contents in this release.
10. CI update/overwrite/verification, toolbar toggling, Reload Ext, Mini, Maxi, Donate, logs and all existing functions MUST remain operational.
11. All source-code, manifest and documentation version displays MUST be synchronized to **5.0.0**. GitHub is strictly read-only for the extension and development workflow.

### v5.0.0 acceptance criteria

1. Switching tabs shows only the chosen panel; toggling Local/Remote restores that source's previous checklist.
2. Remote Apply Selected keeps the V4.0.3 immutable URL action.
3. Remote Download and Apply creates one real `.md` file attachment per newly selected rule and submits the synchronization prompt only after upload confirmation.
4. Local Apply never calls the GitHub API and continues to attach actual selected local files.
5. Re-applying the same checked rules avoids reload and can send unload-only state changes.
6. Private tab never touches `.private/`.
7. CI account update/verification and Mini/Developer functions have no regressions.

### v5.0.0 specification changelog

- 2026-10-14: Added Maxi tabs and distinct Remote GitHub Download and Apply, preserving V4.0.3 behavior.

## v4.0.3 — Local Public SOLO Selection and Apply

- The local list shall render root-level `_RULES_SOLOLAST_*` files as keyboard-accessible checkbox rows with the same blue selection state as GitHub rows.
- The local list shall provide **Select All**, **Clear**, and **Apply Selected (n)** controls.
- Local Apply shall retrieve current selected file bytes from the saved read-only directory handle or previously user-approved local snapshot; it shall not fetch from GitHub.
- The extension shall attach newly selected `.md` files to the current ChatGPT conversation and submit a state-sync instruction only after attachments are recognized.
- Previously loaded local rules that remain selected shall not be reloaded; deselected rules shall be functionally deactivated for future replies.
- Choosing local rules shall deactivate previously managed GitHub rules, and switching back to GitHub shall deactivate the previous local source set.
- Failure to retrieve, attach, or verify files shall be surfaced as an ERROR without claiming successful application.
- Per-chat active local rule filenames shall be persisted separately from GitHub active state; no local file contents are stored in chat active-state records.
- This implementation is constrained to public root-level rules. Private rules remain out of scope.

### Acceptance criteria

1. Click a local rule row: checkbox checked, row blue, Apply Selected count increments.
2. Select All / Clear toggle every local row and the Apply counter.
3. Apply reads only explicitly selected local public rule files and initiates chat attachment/upload, without GitHub fetch.
4. When a chat upload control is absent, no Apply request is sent.
5. Existing GitHub and Account CI behavior remains unchanged.

### Changelog

- v4.0.3 (2026-10-14): implement local checkbox selection, actions and attachment-based Apply.

## v5.0.1 — Draft preservation and geometry (implemented)

- **Composer preservation:** Local and Remote attachment-based Apply MUST append the SOLO state-sync instructions without replacing the existing user draft/transcription. No existing uploaded file may be intentionally removed.
- **Voice interaction:** Applying rules MUST NOT stop an active voice recording or submit it prematurely. While recording, abort safely with a status, leaving the composer intact; retry is an explicit user operation.
- **One-message synchronization:** The completed draft, SOLO instructions and available attachments form one message; do not duplicate instruction blocks. The active-state memory is updated only after positive send confirmation.
- **Visibility:** After refresh, extension reload or browser reopen, the floating panel is hidden until the toolbar icon is clicked. Toolbar opening uses Mini, not Maxi.
- **Placement:** Mini remembers its dragged position; first-run placement is beside detected AI Voice Control or a responsive reference point (x 383, y 553 on 1536x960).
- **Resizing:** Maxi User and Maxi Developer retain saved geometry and permit shrinking to 155x180 CSS pixels. No automatic repositioning to the right edge after reload or mode switch.
- **Privacy:** `.gitignore` is shipped without altering any user-provided exclusions; GitHub remains strictly read-only.

### v5.0.1 acceptance criteria

- Existing drafts survive Local Apply and Remote Download and Apply with the SOLO instructions appended exactly once.
- Existing file attachments remain present before submitting; the selected SOLO `.md` files appear in the same message.
- During active dictation, no automatic send or interruption occurs.
- After page reload/reinjection, the panel is hidden; the first toolbar click displays Mini at its persisted position.
- Minimum Maxi geometry is achievable through every resize handle, including both User and Developer.

## V5.0.3 — Generic UI navigation and resize correction

1. Display navigation is strictly BUTTON → MINI → MAXI USER → MAXI DEV. `<` and `>` move exactly one step; no circular mode button or separate Mini/Maxi mode buttons.
2. In MINI and both MAXI modes, the two adjacent chevrons are located at the top right of the controls row under the title. Both arrows remain identifiable; the unavailable direction is disabled at the endpoints.
3. Browser startup and an ordinary page refresh leave the panel hidden; clicking the extension toolbar icon opens MINI, and clicking again hides the visible panel.
4. The four modes retain separate remembered geometry; first-use placement is bottom-left with the 8px safe margin.
5. MINI, MAXI USER and MAXI DEV can be resized horizontally and vertically from edges and corners to a 24x24px technical minimum, even if content is clipped. BUTTON is not resizable.
6. Reload X explicitly persists current mode and geometry and restores them using the existing one-shot reload marker after runtime/tab refresh.
7. All business functions including CI, Local/Remote listing, Apply with attachments and desired-state unload, tabs, diagnostics and Donate are behaviorally unchanged.
8. The exact user-supplied ui/GENERIC_UI_SPECIFICATIONS.md file remains in ui/ unmodified.

### V5.0.3 specification change history

- 2026-11-09 07:10 CET: Clarified the expected p29 navigation and resizing behavior without replacing earlier specifications.


## V6.0.2 — Corrective requirements (addendum to the 55 V6.0.0 requirements)

56. Auto Inject must require confirmed new-chat navigation and a stable, fresh composer; a temporary empty DOM or a URL change alone is insufficient.
57. Bind automatic attachment, prompt insertion and send operations to the same composer and its container. Abort on navigation, history traversal, identity changes or user draft/attachment conflicts.
58. An explicit SPA new-chat transition must replace the previous composer and container. If this cannot be verified, fail closed with a status message and allow manual Apply.
59. Enforce a ceiling of 20 attachments per message across all categories, including detected existing attachments on manual Apply. Refuse a 21st automatic selection; block legacy over-limit settings without dropping files.
60. Never automatically retry an ambiguous attempt or delete existing draft/attachments. If navigation happens after upload dispatch, staged files may remain; notify the user to inspect the composer.


## V6.0.3 — Logical new-chat verification (addendum)

61. Supersedes requirement 58 only: an explicitly requested new-chat transition may reuse the composer and its container when the blank route has committed, previously observed message nodes have disappeared, and the empty composer is stable for at least 1.2 seconds. Replacement remains supported.
62. Repeated New Chat clicks during the same pending transition must not replace the original pre-navigation snapshot. Navigation outside the blank route, reload, history traversal or user editing cancels pending automation.
63. Developer diagnostics must report the concrete waiting reason, transition proof type, and verification timeout (20 seconds), without logging private file contents. Requirements 56–57 and 59–60 remain in force.

64. Exclude `.docs/` from this and future distributed ZIP archives. Preserve the root documentation, `ui/GENERIC_UI_SPECIFICATIONS.md`, and the existing `.gitignore`. This packaging rule does not delete the user’s local repository documentation.
