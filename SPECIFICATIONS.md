<!--
################################################################################
# DOCUMENT INFORMATION

################################################################################
# Document Name     : SPECIFICATIONS.md
# Document Path     : /SPECIFICATIONS.md
# Project           : NoXoZ SOLO Control Center
# Author            : Bruno DELNOZ / NoXoZ.be
# Email             : bruno.delnoz@protonmail.com
# Version           : V7.6.18
# Date              : 2026-12-29 13:01:35 +0100
# Short Description : Approved functional and technical specifications
# Change History    : V7.6.18 - Fix attachment Send polling and manual Send handling; compact Developer log actions and remove Target Folder from Developer Mode.
#                     V7.6.17 - Support Dot composer and attachment Send readiness; restore resizable Developer logs and DEBUG controls.
#                     V7.6.16 - Add Attach! injection and versioned Custom Instructions listing, comparison and AES-256 selection.
#                     V7.6.16 - Consolidated documentation and security architecture; blue password button.
#                     V7.6.11 - Generalized authenticated SOLO ZIP support and password error indicator.
#                     V7.6.10 - Red/green authenticated protected-mode status.
#                     V7.6.9 - Protected AES-256 mode ZIPs and volatile per-tab password; preserve 7.6.8 permissions.
#                     V7.6.8 - Windows-only persistent local repository permission recovery; Linux behavior unchanged.
#                     V7.6.7 - Right-edge floating buttons and vertically draggable OPE/SCR/CTX master group.
#                     V7.6.6 - English injection preambles for CTX, SCR, OPE, RA, DOC and S.
#                     V7.6.5 - French baseline; GitHub read diagnostics and quota protection, live folder selection, CI reload log retention.
#                     V7.6.2 - Adapt Private directory and CI alias to reorganized repository; isolate CI from rule listings and injection.
#                     V7.6.1 - Resolve numbered RA/DOC aliases dynamically in SOLOLAST, exclude generic document mode, preserve selections across renumbering.
#                     V7.6.0 - Enable GitHub Remote modes, independent source selection, live mode comparison and source-aware RA/DOC.
#                     V7.5.0 - Canonical family versions, GitHub SOLOLAST paths, compact live Local/Remote comparison and dedicated DOC trigger.
#                     V7.4.2 - Display mode labels without the family prefix; preserve alias identity and version metadata.
#                     V7.4.1 - Add dedicated local RA Read Aloud injection with mode-scoped replacement and independent status/position.
#                     V7.4.0 - Restore standalone Modes, migrate local public/CI aliases to SOLOLAST, preserve grouped injection and Generic UI.
#                     V7.3.13 - Uniform floating trigger status borders for S, CTX, SCR and OPE; preserve independent feedback, injection behavior and Generic UI.
#                     V7.3.12 - Finish OPE immediately on an observed post-Send submission transition, release the lock and show a green success border.
#                     V7.3.11 - Replace OPE attachment-name readiness gate with five-second Send retries and stop on submission UI evidence; preserve other triggers.
#                     V7.3.10 - Fix OPE upload wait across draft DOM whitespace/reflow; require stable enabled Send and preserve all other triggers.
#                     V7.3.9 - Attach latest local versioned ZIP to the OPE message before its single Send; preserve S, CTX, SCR and Generic UI.
#                     V7.3.8 - Add dedicated floating OPE Operator injection with independent position; preserve S, CTX, SCR and Generic UI.
#                     V7.3.7 - Replace only the grouped S preamble with the approved family-scoped, overlay-aware instruction; preserve CTX/SCR and runtime behavior.
#                     V7.3.6 - Add independent floating CTX and SCR injection buttons with family-specific reset and scoped submitted-state tracking; preserve S and Generic UI.
#                     V7.3.5 - Fix SPA chat targeting and bounded pre-paste composer/focus recovery; preserve single native paste and Send.
#                     V7.3.4 - Integrate immutable Generic UI v7.0.3 with host adapter, VIS, remembered modes and Developer splitter.
#                     V7.3.3 - Disable post-Send acknowledgement; finish immediately after one Send click.
#                     V7.3.2 - Multi-signal Send acknowledgement; preserve native grouped paste and single Send.
#                     V7.3.1 - Unified Button Injection; retire Manual Injection and standalone Modes.
#                     V7.3.0 - One grouped native plain-text paste and Send; remove redundant paste editing command.
#                     V7.2.9 - Unified plain-text Apply engine; non-blocking paste; new-turn delivery confirmation.
#                     V7.2.8 - Global Developer DEBUG ON/OFF filter, default OFF, timestamps and standard logs preserved.
#                     V7.2.7 - Post-paste editor serialization checks, scoped Send readiness and phase diagnostics.
#                     V7.2.6 - Native browser plain-text paste; exact reset prefix once; no model-facing correlation ID.
#                     V7.2.5 - Sequential plain-text Button Injection; one complete rule file per message, no attachment or mandatory report.
#                     V7.2.4 - Add persistent, opt-in Advanced Logging selector in Maxi Developer; preserve grouped injection and report analysis.
#                     V7.2.3 - Grouped selective RESET + LOAD, correlated delivery, compact final table and advanced diagnostics.
#                     V7.2.0 - Sequential LOAD/RELOAD, response correlation and diagnostics.
#                     V7.0.0 - Selective SOLO context reset and selected-set replacement on floating Button Injection.
#                     V6.0.5 - Enhanced Button Injection loading protocol.
#                     V6.0.4 - Button Injection via independent floating green S; remove automatic new-chat detection.
#                     V6.0.3 - Verify logical new-chat transitions with reused SPA composers; add waiting diagnostics.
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

# SOLO Control Center specifications — 7.6.15

## Current release

- Display levels use the Generic UI 7.0.3 host integration. Set Password and Password Set! have blue backgrounds and white text. A failed ZIP authentication changes the password button to red with white text.
- A protected Markdown ZIP remains listed with a red dot until authenticated decryption succeeds. Successful decryption produces a green dot. Plain Markdown has no protection dot.
- Public and mode sources support Local and Remote. Private rules remain local. CI has a dedicated workflow. Version comparison reads the Markdown content after decryption.
- Protected files use a single Markdown entry in a WinZip AES-256 archive. The existing reader accepts AE-1 or AE-2, Store or Deflate within its size limits. Invalid or unsupported archives fail closed.
- The same temporary password is used for protected SOLO files in the tab. Changing or clearing it resets protected status and previews. Injection uses the existing explicit workflow.
- Windows repository permission recovery and Linux behavior remain as implemented. Generic UI modules and its reference ZIP remain at 7.0.3.

See SECURITY.md for memory and authentication limitations and ARCHITECTURE.md for data flow.

---

# Historical release notes

The following sections preserve earlier release records. Current behavior is described above.

## v7.6.11 — Password button blue background (historical correction)

- Set Password and Password Set! use a blue background with white text. A failed ZIP authentication keeps the button red with white text. The green file indicator remains unchanged.

## v7.6.11 — Generalized protected SOLO files (2026-12-22 01:58:33 +0100)

- Support .md.zip for existing SOLO public rules, private rules and modes, including CTX, SCRIPT, OP and Custom Instructions. Local and GitHub sources use the same authenticated WinZip AES-256 reader where available. Private rules remain local-only.
- Preserve the original Markdown bytes and existing injection and comparison workflows. ZIPs stay listed with a red dot until authenticated decryption succeeds, then show a green dot.
- Set Password remains blue when empty, white with blue text when set, and red with white text after a failed ZIP authentication. The error indicates that the password or archive should be checked. Setting a new password clears the error.
- The password remains in tab memory only. Refresh, browser close and extension reload clear it. Generic UI and Windows/Linux folder permissions remain unchanged.

## v7.6.10 — Protected mode status (2026-12-22 01:39:58 +0100)

- Local and Remote mode lists show a red dot for locked AES-256 ZIPs and a green dot after successful authenticated decryption. Wrong or missing passwords and damaged archives remain red. Plain Markdown has no dot.
- Changing or clearing the password resets protected statuses until the next successful list. Password lifetime and all other behavior remain unchanged.

## v7.6.9 — Protected modes (2026-12-21 22:48:42 +0100)

- Modes Local/Remote support .md.zip (single Markdown file, WinZip AES-256 AE-1/AE-2, Store or Deflate). Authentication and bounded decompression use local memory only. Locked files remain listed with a red dot; no plaintext fallback. Preview, version comparison and explicit injection use the authenticated Markdown.
- MAXI USER/MAXI DEV display Set Password / Password Set! (blue/white) next to Dev/User, before Reload X. Password entry is an extension-origin dialog; no password is stored or logged. One password per ChatGPT tab document; refresh, close and extension reload clear the in-memory password and decrypted previews. Injection intentionally transfers the selected plaintext to the ChatGPT composer using the existing clipboard pipeline.
- Generic UI 7.0.3 and 7.6.8 Windows/Linux repository permission behavior remain unchanged.

## v7.6.8 — Windows repository permissions (2026-12-21 20:35:06 +0100)

- On Windows only, verify the live read grant 6.5 seconds after closing the repository picker. If the grant was temporary, reopen the selector once for explicit Restore Local Folder Access; choose Allow on every visit if the browser offers it. No permanently open picker tab, no new browser permissions, no filesystem writes.
- Linux selection/restore behavior, Generic UI, injection and version comparison remain unchanged. Actual persistent access depends on browser support and user consent; no retry loop if the browser does not grant persistent access.

## v7.6.7 — Right-edge floating buttons and master group (2026-12-21 19:47:24 +0100)

- All six existing floating injection buttons remain docked to the right of the browser viewport on resize, maximize, restore and fullscreen changes. The independent S, RA and DOC buttons retain their own vertical positions.
- OPE, SCR and CTX form one vertical blue-bordered group, in that order, with the original 34px buttons, 6px spacing, colors and individual click actions. Drag any of the three buttons or the frame to move only the group; dragging does not submit rules. Horizontal dragging cannot undock any button.
- The master group remembers its vertical position separately. On upgrade it uses the saved OPE height if present (otherwise SCR or CTX adjusted to their positions in the group); existing S, RA and DOC heights are reused. The legacy horizontal coordinates are ignored. Temporary viewport clamping or separation of overlapping units does not overwrite the saved heights. When enough space exists, a drag uses the nearest non-overlapping vertical slot; very short viewports cannot show all six without overlap.
- The host CSS and placement/drag logic are the only functional changes. Generic UI v7.0.3, injection preambles, sources, filesystem permissions, attachments and all submission behavior remain unchanged. Intended for Chromium/Brave/Chrome on Windows and Linux; real browser acceptance remains required.

## v7.6.6 — English injection messages (2026-12-10 22:07:55 +0100)

- Translate only the six model-facing injection preambles (CTX, SCR, OPE, RA, DOC and S) into English. All original SOLO documents, repository pointers, aliases, injection order, native paste/Send and OPE attachment behavior remain unchanged. No language migration or change to the Generic UI.
- English wording preserves the scope and activation instructions of v7.6.5; actual model adherence is not guaranteed by the extension. Earlier French preambles below are historical.

### Current injection preambles (exact text)

**CTX**

```text
Deactivate and replace all SOLO Contextualization rules currently active in this chat with the rules below, without modifying any other SOLO rule families.
```

**SCR**

```text
Deactivate and replace all SOLO Scripting rules currently active in this chat with the rules below, without modifying any other SOLO rule families.
```

**OPE**

```text
Deactivate and replace all SOLO Operator rules currently active in this chat with the rules below, without modifying any other SOLO rule families.
```

**RA**

```text
Deactivate and replace exclusively the previous versions of the SOLO Read Aloud mode with the rules below. Activate this mode alongside the already active families and other modes, without modifying their versions or activation states.
```

**DOC**

```text
Deactivate and replace exclusively the previous versions of the SOLO PDF, Markdown and DOCX Document Creation mode with the rules below. Activate this mode alongside the already active families and other modes, without modifying their versions or activation states.
```

**S**

```text
Deactivate and replace exclusively the previous versions of the SOLO rule families identified in the documents below.

Also deactivate and replace the previous versions of each SOLO mode identified in the documents below. The newly injected versions become the reference versions of these modes in this chat.

Preserve all other SOLO rule families and all other currently active modes, including their versions and activation states.

This injection does not constitute a global context reset under any circumstances.

If a document defines a mode or an overlay, apply it alongside the already active rules, without deactivating them and in accordance with its own activation conditions.
```

## v7.6.5 — French baseline maintenance (2026-12-10 21:09:54 +0100)

- Based exclusively on v7.6.2: French repository `bdelnoz/regles_contextualisation`, French file aliases and injection preambles; no English framework migration.
- Public, Modes and CI remain in `SOLOLAST/`; Private remains live-only in `SOLO_rules_private/` (no SOLOLAST alias); OPE reads the existing French root ZIP pattern.
- Remote main and CI are refreshed via GitHub read-only REST GET. Immutable directory metadata can be reused for the same commit; public and mode bytes are read from that pinned commit via GitHub RAW and checked against the directory's Git blob SHA and size. HTTP 403/429 report the response reason, remaining quota, reset and Retry-After; explicit rate limits block further API requests until the stated retry time. No stale success, remote write, token or external service.
- The folder selector stays open when a previous handle is available; snapshots cannot silently replace a saved live handle. Missing Private folder is reported as an error. Folder selection status reflects a fresh background permission check rather than picker metadata alone.
- Developer logs are bounded (500 lines / 250,000 characters), isolated per tab in extension session storage, and restored across ChatGPT page reload including verified CI Apply. CI waits for log-save acknowledgement before page reload; on failure the verified CI remains applied and automatic reload is deferred. Clear Log also clears stored history. Tab close, full extension reload and browser restart retain their session-reset behavior. No raw rules or CI contents added to logs.
- Existing Generic UI v7.0.3, selections and injection workflows preserved. Live Chromium/Brave/Chrome and GitHub integration require user testing; mocked tests are not live validation.

## v7.6.2 — Repository layout migration (2026-12-09 18:56:56 +0100)

The current repository layout is authoritative for v7.6.2 and supersedes older path references below.

- Public rules and mode aliases remain directly in `SOLOLAST/`, locally and on GitHub. CI is explicitly excluded from Public discovery, public rule download, Button Injection and local picker/snapshot rule discovery; it remains accessible through the dedicated CI workflow only.
- Private rules are read directly from `SOLO_rules_private/` with live local read access. No remote private access, recursive traversal, or automatic transmission.
- Local CI reads `SOLOLAST/_RULES_SOLOLAST_CUSTOM_INSTRUCTIONS.md`. Remote CI uses the same path in the GitHub Contents API and RAW/Blob links; the obsolete root fallback is removed. Fresh preview and pre-Apply verification remain unchanged.
- Do not discover duplicate versioned files under `SOLO_rules_main/`, `SOLO_rules_sub/`, `SOLO_rules_custom-instructions/`, or historical directories. S, CTX, SCR, OPE, RA, DOC and both comparison workflows keep their source selection and alias resolution behavior. OPE continues to attach the latest matching ZIP from the live local repository root.
- Preserve stored selections, existing security boundaries, all permissions and Generic UI v7.0.3. No GitHub mutations.

## v7.6.1 — Numbered SOLOLAST aliases (2026-12-09 03:20:18 +0100)

Resolve numbered RA/DOC aliases dynamically in SOLOLAST, exclude generic document mode, preserve selections across renumbering. RA targets READ_ALOUD; DOC targets DOCUMENT_CREATION_PDF_DOCX_MD and never DOCUMENT_CREATION_GENERIC. The optional numeric prefix is not a version. Local and GitHub use the same aliases and no root fallback. Existing unnumbered selections resolve uniquely to their current alias; ambiguities fail closed.

## v7.6.0 — Remote Modes (2026-12-09 03:12:16 +0100)

Enable GitHub Remote modes, independent source selection, live mode comparison and source-aware RA/DOC. Public and Modes source preferences are independent and persistent; Private remains local. Compare the union of mode aliases, reporting unavailable sides without guessing. Remote reads use the pinned GitHub SOLOLAST directory and files; no remote writes.

## v7.5.0 — Public version comparison and DOC

Normalize public and mode version headers to the alias family (CTX, SCRIPT, OP), including legacy SOLO numeric tokens. Preserve Private behavior. List/download Public Remote in SOLOLAST/ on an immutable main commit; exclude modes from discovery. Compare under both List controls with L/R columns, fresh live local and pinned remote reads; compare numeric version components, mark equal/newer green, older red, missing/unverifiable orange. Never treat a snapshot as current. Keep comparison read-only with no injection or selection changes. DOC shall resolve exactly one compatible local CTX document-creation alias, reject missing/ambiguous targets, preserve other submitted state, and reuse the standard native paste/Send, drag, independent position and feedback. No new permissions or Generic UI modifications.

## v7.4.2 — Simplified mode labels (previous release)

Mode display labels shall omit only the family prefix, retaining MODE and the complete mode name with spaces and the separate version metadata. Use the same display formatter for local and future remote mode lists. Preserve canonical filenames, tooltips, selection identity, data access, injection logic and Generic UI.

## v7.4.1 — Dedicated RA trigger (previous release)

RA shall read exactly `SOLOLAST/_RULES_SOLOLAST_CONTEXTUALISATION_MODE_READ_ALOUD.md` live from the selected local repository, regardless of Public source or checkbox selections. It shall request replacement and activation of only Read Aloud and preserve all unrelated rules and modes. The fifth trigger shall reuse the existing plain-text paste/Send engine, safeguards, feedback and drag mechanics; record only the submitted mode additively without altering other submitted records or selections. OPE remains the sole ZIP trigger. Generic UI and browser permissions remain unchanged.

## v7.4.0 — SOLOLAST directory and standalone modes (previous release)

- Public Local and Modes Local use direct Markdown aliases in the selected repository's `SOLOLAST/` directory, excluding mode aliases from Public. Private remains in `.private/`; the OPE ZIP remains at repository root.
- Modes discovers CTX, SCRIPTING and RULESOPERATOR aliases matching `_RULES_SOLOLAST_<FAMILY>_MODE_*.md`. Versions are read from Markdown metadata, never hard-coded. Local/Remote controls are visible; Remote Modes was disabled in v7.4.0; enabled in v7.6.0.
- S injects selected Public, Private and Modes sources in a single grouped native plain-text message. The preamble replaces only the families and modes provided, preserving unrelated families and modes; activation remains subject to each document's conditions. The combined 20-file limit remains.
- Button Injection selections use the existing persistent storage keys and stable alias filenames. No mode is initially selected unless saved choices already exist. CTX/SCR/OPE use the same local alias directory; OPE ZIP behavior is unchanged.
- CI defaults to live local `SOLOLAST/_CUSTINST_SOLOLAST_CUSTOM_INSTRUCTIONS.md`. The CI tab supports the existing Remote workflow, resolving the new directory first with legacy root fallback only on HTTP 404. Apply rereads the same selected source and requires renewed review if the content changed.
- No new browser permissions; Generic UI v7.0.3 is preserved byte for byte. Public Remote remains on the existing root path until repository migration. Chromium is the reference; Chrome and Brave use the same extension subject to native folder API availability.


# NoXoZ SOLO Control Center — Specifications v7.6.15

> **Historical v7.2.0 behavior:** One local file per correlated LOAD/RELOAD turn, then a final selective SOLO reset. Superseded by 109–116 (grouped injection); 117–120 add optional diagnostics.

> **Current v6.0.4 behavior:** Button Injection replaces Auto Inject. Existing stored selections are retained. No automatic injection on new chats, startup, refresh or navigation. Only the floating green S triggers the selected batch; Manual Apply remains independent. Earlier automatic-injection descriptions are historical and superseded.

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
22. Collect the configured Button Injection selections from all three categories, independently of the currently displayed tab.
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


## V6.0.4 — Floating current-chat injection (approved addendum)

65. The existing blue toolbar S continues to show/hide the Control Center; no companion extension or second native toolbar action is added.
66. Provide an independent 34 × 34 px floating blue square with a fluorescent green S.
67. The floating button is freely draggable within the viewport.
68. Save its position independently in extension local storage; restore and clamp after refresh, Reload X and browser restart. First-use placement: upper-right, 8 px margin.
69. Keep the floating trigger visible when the main Control Center is hidden, including ordinary page refresh.
70. Clicking it reads the configured Button Injection selections from all three local categories, reads their latest live files, attaches them and submits one message to the currently displayed chat.
71. Remove automatic new-chat detection and all automatic injection triggers. Only an explicit green S click triggers Button Injection.
72. Allow repeat injection, explicitly authorizing RELOAD of selected rules, without unloading unselected rules or changing manual/Button Injection preferences.
73. Enforce the existing 20-attachment ceiling, including existing composer files. Never truncate the selection.
74. Distinguish drag from click; dragging never triggers injection. Suppress concurrent injection and abort if the bound chat/composer, draft or attachments change. Preserve existing content and never interrupt dictation. Show progress and errors independently of panel visibility.
75. Preserve existing Generic UI, account CI, manual Apply and Remote GitHub. No new permissions.
76. Ship a single complete extension ZIP, excluding `.docs/`, preserving all prior requirements and the Generic UI reference.

### Acceptance

- Floating trigger is visible while the main panel is hidden; toolbar toggling does not remove or reposition it.
- Drag causes no read/upload/send; reload restores saved coordinates.
- Click on a current conversation sends selected live local files in a single message; a second click can reload them.
- Empty selection, denied live permission, concurrent operation, attachment overflow and changed chat prevent unintended send.
- Manual Apply remains available; opening, refreshing or navigating to a chat never triggers injection. Live ChatGPT validation is required.

77. Rename all current Auto Inject UI labels to Button Injection; retain existing stored selections for compatibility.
78. The green S is the sole trigger for Button Injection; no injection on startup, refresh, new chat or history traversal. Historical automatic requirements are superseded by points 71, 77 and 78.


## V6.0.5 — Enhanced Button Injection Protocol (approved addendum)

79. Use the approved eight-section English protocol for floating Button Injection only; preserve Manual Apply verbatim.
80. Require local attachment sources only and explicit LOAD/RELOAD authorization for every selected file.
81. Require complete sequential textual retrieval, including continuation of truncated previews via available tools, through EOF without skipped segments.
82. Distinguish byte access, technical EOF, textual retrieval and functional activation; never treat checksums or summaries alone as proof.
83. Require functional activation subject to higher-priority instructions and applicable context availability.
84. Continue through all selected files; report concrete limitations without false success or premature termination.
85. Preserve unselected rules and distinguish incomplete reading continuation from reloading.
86. Require a per-file final report with version, sizes when verifiable, source, reading, EOF, activation, internal controls and limitations.
87. Preserve generated request ID and ordered category/attachment metadata; require execution rather than acknowledgment.
88. Preserve the existing engine, UI, Manual Apply and storage behavior. Submission bookkeeping is not independent evidence of model activation; response-state parsing is outside this release.


## V7.0.0 — Selective SOLO Context Reset (approved addendum)

89. Every explicit floating green S click with a non-empty selection requests RESET SOLO → PRESERVE CONTEXT → LOAD SELECTED SOLO, including repeated clicks in the same chat. No automatic injection or new UI control is introduced.
90. Logically deactivate all previously user-loaded Public Local/Remote, Private and Mode SOLO instructions in the current chat, regardless of tracked state, before loading only the current selection. Unselected rules remain inactive; failed loads do not restore old versions. This supersedes the cumulative semantics in requirements 72 and 85; other safeguards remain effective.
91. Preserve all unrelated context, conversation history, business and technical facts, validated decisions, specifications, documents and files, other-chat contextualization, Memory, Custom Instructions and higher-priority instructions. Do not delete messages, change account settings or navigate away. Do not claim physical context erasure or increased context capacity.
92. Keep the enhanced V6.0.5 full-reading protocol and dynamic metadata. Request explicit reset status, scope, limitations, deactivation and per-file activation reports; never equate delivery with activation.
93. After confirmed delivery in the bound chat, replace the per-chat requested state across all local categories and clear Remote public state. Preserve other chats, manual selections and stored Button Injection preferences. Do not update the requested-state record on unconfirmed delivery. This supersedes the cumulative bookkeeping portion of requirement 88 only.
94. Preserve Manual Apply and Remote/CI operations, Generic UI, green S geometry and gestures, existing draft and attachment protections, 20-file ceiling, live local access and no automatic retry. Empty selection remains a no-send warning. Exclude `.docs/`; keep `.gitignore` and `ui/` unchanged.

### V7.0.0 acceptance

- First and repeated clicks generate the same selective reset semantics with a fresh request ID and only current selected attachments.
- Deselected categories, old versions and Remote public selections are removed from the confirmed current-chat requested-state record, including categories with zero selected files.
- Other chat records, non-SOLO state, manual selections and Button Injection preferences are unchanged.
- Unconfirmed delivery does not write the replacement record. Actual model compliance requires live ChatGPT testing.

## V7.2.0 — Reliable SOLO Reload & Advanced Diagnostics (approved addendum)

95. Supersede the one-message and reset-before-load behavior of requirements 70, 89–94: a green S click runs a bounded sequence of individual local file messages followed by a separate selective reset message. No automatic new-chat trigger.
96. Read the latest live selected files at each click; compute SHA256 over the actual UTF-8 transmitted text and track filename, version, original size and transmitted bytes. Retain the 20-selection ceiling.
97. Bind every step to the current conversation and current composer; first-send blank-route promotion requires the corresponding user message and committed conversation route. Abort on detected navigation, dictation or competing user messages.
98. LOAD or RELOAD each file with a fresh request ID at the start of the prompt and the actual file attached. Retain complete-reading, truncation recovery, EOF, internal controls and activation reporting. Respect higher-priority instructions.
99. Confirm actual delivery using the new user message containing the exact request ID, not generation alone. Bound delivery confirmation to 45 seconds; distinguish unconfirmed delivery and generation in logs. No automatic resend.
100. Before continuing, require a stable correlated assistant reply with one explicit per-step SOLO_RESULT marker. Accept ACTIVE, PARTIAL, LIMITED or FAILED for a file; accept DEACTIVATED, LIMITED or FAILED for the final reset. Stop on unknown or ambiguous results. Bound response waiting to 240 seconds.
101. Request replacement of a previously selected rule only after successful reading and activation; on failed replacement preserve the old version where possible. Do not represent that preservation as independently verified.
102. After all individual results, request selective deactivation of unselected prior SOLO families only. Preserve unrelated context, files, decisions, account Memory, Custom Instructions, other-chat context and higher-priority instructions. Never claim physical erasure.
103. Store per-chat journal metadata only: selection fingerprint, file hashes, versions, request IDs, reported statuses and final reset status. Do not persist local rule text or response text in the journal. Existing legacy requested-state entries are not verified active states.
104. An explicit click with an identical unfinished fingerprint skips correlated ACTIVE steps, reconciles delayed results within their associated turns, and retries only declared failures or unsent steps. Never blindly repeat an ambiguous send. A changed selection/content fingerprint or completed batch starts a new explicit sequence.
105. Update existing per-chat state for declared ACTIVE results and confirmed final reset only; preserve prior selected states on failed replacement and isolate other chats. State reflects model declarations, not internal model verification.
106. Developer-only ephemeral logs include chat identity, phase timings, filename/version/size/hash, upload, prompt, delivery, generation, bounded model response excerpt, reported activation and errors. Logs may contain private metadata and response excerpts; review before sharing.
107. For Button Injection, require an empty composer without staged attachments or active generation; do not send a business draft with a multi-step sequence. Preserve staged content on errors. Keep Manual Apply behavior, blue toolbar action, green S appearance/position, Generic UI and all existing permissions unchanged.
108. Deliver a single complete ZIP with matching root name, no .docs/, no private rule files, unchanged .gitignore and ui/ contents. Retain prior specifications and changelog history. Report simulated test results separately from unverified live ChatGPT behavior.

### V7.2.0 acceptance

- First LOAD and updated RELOAD send exactly one file per step; every subsequent step waits for a correlated result.
- A reported partial replacement preserves the earlier state; an identical unfinished batch retries only failed/unsent steps. Unconfirmed delivery/response never triggers a blind automatic resend.
- Final selective reset removes unselected state only upon a correlated DEACTIVATED result, preserving unrelated records and other chats.
- Nonempty draft and navigation fail closed. A new-chat first message binds to the new route only after matching delivery.
- Source and ZIP checks verify preserved Manual Apply, Generic UI and package structure. Model-side compliance is not established by local tests.

## V7.2.3 — Grouped Reload and Compact Reporting (approved addendum)

109. Restore the V7.0.0 grouped injection and selective reset-before-load semantics (70, 89–94); supersede V7.2.0 sequential steps, retry journal and final reset message (95, 98, 100–105, 107 insofar as sequential). One explicit green S click sends at most one user message with all selected local Markdown attachments.
110. Keep live source selection, exact metadata, SHA256 of the UTF-8 text transmitted, 20-file cap and current chat/composer guards. Preserve existing draft/attachment behavior and Manual Apply.
111. Retain the complete reading and functional activation requirements. Request only one final compact table with file label, detected version, reading percentage or UNKNOWN, control status, activation and concise anomaly note; no verbose restatement or interim progress. Perform actual checks before reporting.
112. Correlate delivery to a new user message containing the exact request ID. Do not equate generation with confirmed delivery. Allow bounded 45-second delivery observation; do not auto-resend.
113. Observe only the corresponding assistant response in the bound chat, up to 240 seconds after confirmed send. Require the exact table headers, unique file rows, matching RESET request ID and valid statuses; ambiguous or missing tables remain unconfirmed. No follow-up message or forced retry.
114. Keep per-chat submitted selection state from V7.0.0 separate from the last correlated model-declared report. Do not infer verified internal activation from a model declaration; record metadata/statuses only, not the full response or file text.
115. Maxi Developer logs report chat, request, elapsed phases, filenames, versions, bytes and hashes, attachment readiness, prompt length, delivery, generation, parsed results and errors. Logs may include private filenames and metadata; review before sharing.
116. Preserve other chat state, non-SOLO context, preferences, permissions, Manual Apply, UI, and no .docs/ packaging. No new automatic injection or extra messages.

### V7.2.3 acceptance

- One grouped message per click, including reloading an updated file; no follow-up or per-file sends.
- Valid report is correlated and parsed only after generation settles; missing, malformed, stale or ambiguous report remains unconfirmed. Partial results remain explicit.
- Confirmed transmission is distinct from declared reading and activation. Navigation cancels further observation, not already confirmed delivery.
- Full syntax/package and mocked runtime checks do not prove actual ChatGPT model compliance.

## V7.2.4 — Advanced Logging selector

117. Display one Advanced Logging ON/OFF select only in Maxi Developer, alongside its existing log controls. Default OFF.
118. Persist only the boolean setting in local extension storage and synchronize changes across tabs; preserve existing log history and Copy/Save controls.
119. OFF suppresses new advanced GROUP trace output and related rendering; ON restores it in Developer mode. Normal status and error logging remain available.
120. Do not change grouped injection, SHA256 metadata, exact delivery correlation, final-table analysis, prompt, Manual Apply, permissions, Generic UI modules or other features. Retain complete ZIP and existing packaging exclusions.

## V7.2.5 — Sequential plain-text Button Injection (approved addendum)

121. Supersede grouped attachment delivery and mandatory model report in 109–114 and 120 for the green S. Inject exactly one complete local rule file per user message in the existing selection order; no file concatenation or intentional attachment upload.
122. Request selective SOLO reset only in the first message; preserve non-SOLO context. Subsequent messages activate their own corpus and preserve earlier injections from the same sequence. Use a short activation instruction and delivery-correlation ID, not the historical loading protocol or mandatory result table.
123. Dispatch a text/plain paste event to the current editor without modifying the OS clipboard. If ignored and the editor remains empty, use the existing guarded text insertion method. Verify complete text before submission; stop on staged attachments, truncation or changed text, preserving the draft. Synthetic events are not trusted native keyboard input.
124. Confirm each exact request ID in a new user turn; wait for its assistant response to settle before the next injection. Never automatically retry. No model report parsing or model-compliance tests as part of the sequence.
125. Require empty composer and stable chat; stop on dictation, navigation, competing user turns or bounded delivery/response timeout. Store only the cumulatively confirmed submitted selection, without asserting functional activation. Existing advanced logging preference applies to the new plain-text phases.
126. Preserve Manual Apply, Remote/CI, existing selections, UI, permissions, source history, .gitignore and package structure. No extra files or automatic triggers. Live ChatGPT behavior remains to be validated by the user.

## V7.2.6 — Native plain-text Button Injection (approved addendum)

127. Replace the first-message instruction in 122 with the exact literal `supprime toutes les regles de ce context et applique celles ci dessous`, two newlines, then the entire unmodified first corpus. Subsequent messages contain the unmodified corpus only. No model-facing request ID, technical prompt, or file concatenation.
128. Supersede 123 with native Chromium Ctrl+Shift+V / PasteAndMatchStyle. Write only the selected text to the OS clipboard; no clipboard read or restore. Grant clipboardWrite and debugger permissions; restrict temporary debugger use to the focused originating ChatGPT top frame and marked empty composer, detach on completion or failure. No synthetic paste, text-insertion or attachment fallback for green S. Preserve existing legacy helpers but do not call them from green S.
129. Supersede request-ID confirmation in 124: correlate a new user turn against its complete actual text (ignoring host-removed terminal newlines) and the pre-send user-turn count. Preserve sequential response waiting, bounded timeouts, current-chat checks, full-text verification and attachment rejection. Keep the diagnostic UUID local, preserve cumulative submitted state without certifying activation.
130. Retain all other 125–126 requirements except the two necessary browser permissions. Native browser behavior and ChatGPT ingestion require live validation; do not claim a successful large-paste test without execution.


## V7.2.7 — Post-paste Send correction (approved addendum)

131. Preserve 127–130 native paste and exact message payload. Compare complete editor text with explicit structural line-break and NBSP representation normalization; retain indentation, reject missing or extra non-representation content. Extend paste verification to 12 seconds.
132. Resolve a unique visible enabled Send control within the current composer area, prioritize the exact host Send test ID, reject dictation controls and ambiguous candidates. Verify again immediately before a single click.
133. Apply the same structural text comparison to the newly submitted user turn, retain turn-count correlation and wait for its response before injecting the next file. Preserve navigation, attachment and no-retry guards.
134. Report precise failing phase and text lengths/first-difference offsets without corpus contents; log Send candidate readiness and native debugger phases. Stop on debugger detach failure; retain existing opt-in advanced logging and standard errors.
135. Preserve Manual Apply, native clipboard behavior, current permissions, payload, UI, local selection, source history and package exclusions. Local mocked checks are not live Brave/ChatGPT validation.

## V7.2.8 — Developer DEBUG control (approved addendum)

136. Replace 117–119 with one DEBUG ON/OFF control exclusively in Maxi Developer. Default OFF for first use and upgrade; persist the new boolean preference and synchronize across tabs without reloading.
137. Filter every newly emitted DEBUG-level Developer panel log when OFF; preserve timestamped INFO, STATUS, WARNING and ERROR in both states. ON enables detailed traces and normal DEBUG entries. Preserve the existing Developer-only session scope, log retention limit and historical entries, Copy Log and Save Log.
138. Keep the existing detailed logging guards and ensure warnings and errors remain visible regardless of the DEBUG setting. Preserve all injection, Send, clipboard, browser debugger, permissions, Manual Apply, Remote/CI and UI behavior except the logging control. Browser debugger notifications and independent worker console diagnostics are not controlled by this selector.
139. Verify default OFF, immediate ON/OFF, persistence, cross-tab synchronization, timestamped standard logs, history and storage-failure rollback. Preserve the complete package, file inventory and existing exclusions.


## V7.2.9 — Unified plain-text Apply (approved addendum)

140. Supersede Manual Apply / Remote attachment or model-side fetch behavior in earlier specifications: all rule Apply actions share the native sequential sender. Preserve independent selections, remote immutable GET, local source distinctions and Download and Apply preview.
141. Preserve the exact first-message reset prefix and subsequent raw single-file messages. Any nonempty Apply replaces the previous SOLO rule set; empty selection sends nothing. No technical prompt or file concatenation.
142. Comment out the original VERIFY_PASTE block and repeated full pre-send text comparison. After native paste, wait briefly for the editor and click one enabled Send control. Keep empty-draft, attachment, navigation, dictation and generation guards; do not use full text integrity as a send gate.
143. Confirm submission using exactly one new user turn and a normalized opening-text anchor; wait for its assistant response before the next file. No retry; preserve cumulative source-specific submitted-state tracking. This is not full content verification or certification of activation.
144. Preserve DEBUG OFF default, timestamped standard logs, unchanged native paste, permissions, clipboard behavior, CI, Generic UI, historical source helpers, package exclusions and read-only GitHub access. Live browser behavior remains untested.


## V7.3.0 — Grouped plain-text rule Apply (approved addendum)

145. Supersede sequential delivery requirements in 140–144: every rule Apply entrypoint uses a single grouped native plain-text injection. Read all selected files completely before touching the composer; no source file modification. Preserve existing source distinctions, selections, remote immutable reads and preview.
146. Order public CTX, Scripting and Operator first in that order, then other selected files in stable existing order. Build exactly the approved reset sentence, two newlines, and the complete unmodified file contents separated by two newlines. No added technical instructions, IDs, labels or attachments.
147. Write the combined payload once to the clipboard and dispatch one Ctrl+Shift+V keydown/keyup pair. Remove the additional explicit PasteAndMatchStyle editing command to address the observed double paste; preserve the historical command in a comment. No automatic retry or alternative paste path.
148. Click Send once after existing composer readiness and attachment checks. Keep VERIFY_PASTE and exact pre-send text comparison disabled in comments. No per-file sends or intermediate response waiting. Confirm one new user turn via the existing delivery anchor and store the complete submitted selection together, without certifying model activation or exact text integrity.
149. Preserve DEBUG OFF default, timestamps, independent selection controls, CI, Generic UI, permissions, clipboard replacement, source history, read-only GitHub and package exclusions. Retain historical sequential coordinator inactive. Report live browser and maximum grouped input size limits accurately.


## V7.3.1 — Unified Button Injection (approved addendum)

150. Remove Manual Injection controls and independent manual selection paths from all rule tabs and Mini; the floating green S is the sole rule injection entrypoint. Preserve account CI separately.
151. Remove standalone Modes category, listing, preparation and injection; modes are provided by monolithic CTX. Ignore obsolete saved mode selections, retain Public and Private choices.
152. Preserve Public Local/Remote selection as an explicit persisted source choice, default Local for previous Button Injection settings; preserve read-only remote preview. Read Private exclusively via live local folder access.
153. Prepare all sources before touching the composer; concatenate the reset prefix, selected public families in CTX/Scripting/Operator order, then selected private files in their stored selection order. Single native paste and Send; no attachment, retry or intermediate message.
154. Remove inactive manual, grouped attachment, report and sequential engines and their unused helpers. Preserve live input/navigation guards, timestamped logging, visible version, CI, Generic UI, package exclusions and existing permissions.
155. Recognize user-message fallback DOM nodes without double-counting nested messages; log the single Send attempt at standard STATUS level. Do not equate generation or draft clearing with confirmed delivery. Live host behavior remains unverified.


## V7.3.2 — Multi-signal Send acknowledgement (approved addendum)

156. Replace the sole user-turn confirmation dependency in requirement 155 with a direct matching new user turn OR a cleared, connected current composer with no staged attachment plus a newly observed generation control or new assistant turn. Count nested semantic turn containers once; capture the baseline immediately before the single Send. Never confirm on a cleared composer, route promotion or generation alone.
157. A visible unexpected new user turn blocks fallback; do not resend. Log signal changes at DEBUG and the positive acknowledgement method at STATUS. Retain the existing 45-second upper bound for unconfirmed sends; finish immediately on positive UI evidence without waiting for the response.
158. Latch acknowledgement independently of transient generation controls. Bind the first blank-chat promotion to its conversation ID; preserve navigation guards and refuse bookkeeping in a different chat. Report identity or storage failures after acknowledgement separately. UI evidence is not complete-text integrity, server persistence or model activation certification.
159. Preserve exact grouped payload, native paste, single Send, pre-send draft/attachment checks, source selection, Public Local/Remote, Private, CI, DEBUG OFF default, timestamp format, permissions, Generic UI and prior history. Retire obsolete post-Send DOM-count-only state checks; no new network calls or automatic retry.


## V7.3.3 — Immediate Send completion (approved addendum)

160. Supersede the post-Send acknowledgement requirements in 155–158. Preserve the V7.3.2 confirmation helpers and flow as comments; perform no delivery-signal checks or 45-second delivery wait after the single Send click.
161. Immediately report `SOLO: N rules submitted — Send clicked.` and release the injection lock. Submission indicates the click attempt only; no verified receipt, persistence or activation claim. No automatic retry.
162. Save the selected attempted submission state for the originating conversation independently of Send completion. If a new conversation lacks an ID, allow bounded non-blocking identity bookkeeping for up to 15 seconds, with navigation safeguards and cancellation by a newer submission. Missing identity or storage failures are separate warnings and do not invalidate the Send-click result.
163. Apply to the unified green S Button Injection for Public Local/Remote and Private. Preserve the exact payload, native paste, pre-Send guards, DEBUG OFF, timestamps, CI, existing permissions, history, UI and package exclusions.


## V7.3.4 — Generic UI v7.0.3 integration

164. Embed the supplied Generic UI ZIP byte-identically and use its unmodified runtime modules and specification; host config/theme/action wiring are separate.
165. Use shared header, VIS, navigation, support, Developer log actions, Target Folder and geometry helpers; preserve existing product actions.
166. Restore last logical display mode on toolbar show; persist independent geometry, VIS and split ratio; use tab-specific session visibility and preserve Reload X.
167. Use generic splitter and eight resize handles; keep BUTTON fixed-size and green S independent. Preserve host blue palette.
168. Clear Target Folder only removes extension-stored handle/snapshot; never changes local repository files. Preserve selected rule names until normal folder reselection logic applies.
169. Keep native grouped paste/Send, CI, existing permissions and read-only GitHub unchanged. Browser acceptance requires live validation.


## V7.3.5 — SPA-safe Button Injection (approved)

170. Resolve the current chat at each green S click and retain global source selections independently of main-panel visibility.
171. Authenticate the originating ChatGPT top-frame document and verify its live URL and marked empty focused composer, without requiring the original sender URL path to match. Distinguish target failures.
172. Wait up to 3.5 seconds per editor acquisition for a stable empty composer; recover transient focus or replacement before dispatch, at most four attempts. Abort if route, foreground focus, draft, attachment, dictation or generation invalidates the target.
173. Retry only an explicit pre-key focus/marker failure after debugger detach; never retry an attempted keydown, ambiguous transport result, or Send. Preserve the original single clipboard write and grouped payload, one native shortcut and one Send click.
174. Discard stale asynchronous chat-state reads and refresh current context; never auto-inject on navigation. Preserve existing source selection, CI, Generic UI, permissions and historical documentation. Live browser acceptance remains required.


## V7.3.6 — Dedicated CTX and SCR buttons (approved)

175. Keep S unchanged: configured selected Public/Private batch, exact existing global reset sentence, independent floating position and one paste/Send.
176. Add independent floating CTX and SCR buttons with matching 34px shell, blue border, fluorescent green text and smaller three-letter label. Default beside S without moving its stored position; each position is independently draggable and persistent. Remain visible when the main panel is hidden.
177. CTX reads only `_RULES_SOLOLAST_CONTEXTUALISATION.md`; SCR reads only `_RULES_SOLOLAST_SCRIPTING.md`. Use the configured Public Local/Remote source, regardless of selections. Do not modify selections or silently fall back to another source.
178. CTX prefix: `Désactive et remplace toutes les règles SOLO Contextualisation actuellement actives dans ce chat par celles ci-dessous, sans modifier les autres familles SOLO.` SCR prefix: `Désactive et remplace toutes les règles SOLO Scripting actuellement actives dans ce chat par celles ci-dessous, sans modifier les autres familles SOLO.` Append two newlines and the unmodified complete family text.
179. All triggers share the existing injection lock, SPA targeting, empty-composer and attachment protections, native plain-text paste and single Send click; no new post-Send acknowledgement or retry. Scope dedicated submitted-state updates to the requested canonical family across Local/Remote, preserving other public and private records. This is bookkeeping, not certification of actual model activation.
180. Preserve Generic UI v7.0.3 byte-for-byte, permissions, account CI, toolbar, settings and S behavior. Validate dedicated and grouped payloads, source selection, scoped state, independent positions, hidden panel, and no-send guard scenarios. Live Brave/ChatGPT acceptance remains necessary.


## V7.3.7 — Family-scoped grouped S preamble (approved)

181. Supersede only the grouped S reset wording in requirement 175 and earlier specifications. Prepend the following exact French text once, then two newlines and the complete unmodified selected documents in the existing order.

```text
Désactive et remplace exclusivement les règles SOLO appartenant aux familles identifiées dans les documents ci-dessous.

Préserve toutes les autres familles SOLO actuellement actives dans ce chat, leurs versions et leurs modes actifs.

Cette injection ne constitue en aucun cas une réinitialisation globale du contexte.

Si un document constitue un overlay, applique-le en complément des règles déjà actives, sans les désactiver et conformément à ses propres conditions d'activation.
```

182. Support single and multiple selected documents with the same preamble. Overlay activation follows its own conditions. Preserve CTX/SCR prefixes, source selection, local submitted-state bookkeeping (last selected S batch, not verified active families), native paste, Send, guards, Generic UI and permissions. No model activation guarantee.
183. Validate exact S payload for single and multiple selections, unchanged dedicated payloads, and byte-identical embedded Generic UI. Live browser acceptance remains required.

## V7.3.8 — Dedicated floating OPE (approved)

184. Add OPE as the fourth independent floating trigger, using the existing family-button style, visibility, trusted-click and drag behavior. Save its position separately; preserve existing saved positions. Prefer an available adjacent position without overlapping existing triggers.
185. OPE reads only `_RULES_SOLOLAST_RULESOPERATOR.md` from the configured Public Local/Remote source independently of selected checkboxes. Prepend the exact French prefix below, then two newlines and the complete unmodified file.

```text
Désactive et remplace toutes les règles SOLO Operator actuellement actives dans ce chat par celles ci-dessous, sans modifier les autres familles SOLO.
```

186. Reuse the common dedicated injection engine, single native paste and Send, navigation/focus/duplicate guards, and family-scoped submitted-state tracking. Preserve S, CTX, SCR, their prefixes, positions, preferences, permissions and embedded Generic UI v7.0.3.
187. Validate OPE routing for Local/Remote, exact payload, family isolation, independent position, and regression parity. Real Chromium/ChatGPT acceptance remains required.


## V7.3.9 — OPE + latest local ZIP (approved)

188. Supersede OPE's plain-text-only submission requirement: retain the complete Operator text and prefix, plus one complete ZIP attachment in the same message. Do not add a separate ZIP button.
189. On every explicit OPE click, scan only the live configured local root for `regles_contextualisation_*.zip`; choose the latest modification time, with descending filename as deterministic tie-breaker. No fixed version, fallback to stale snapshots, extraction or source modification. ZIP is local regardless of the Operator rule source.
190. Read exact archive bytes before staging the text; require granted local permission and valid originating chat. Transfer only through extension IPC and ChatGPT's normal upload control. IPC bound: 32 MiB. No archive storage or content logging.
191. Paste the Operator rule once, stage exactly one ZIP, and require visible named attachment evidence, no pending/error/unexpected attachment evidence and stable enabled Send for 1.5 seconds before a single click. Bound upload wait to 120 seconds. Preserve original draft/navigation/focus/concurrency guards; abort without Send on failure and leave staged content for inspection. No retry or post-Send confirmation.
192. Preserve S/CTX/SCR, four positions, source preferences, permissions and embedded Generic UI byte-for-byte. Validate newest-file selection, binary transfer, missing permission/file, ambiguous input, readiness and failure guards, and unchanged non-OPE behavior. Live Chromium/ChatGPT acceptance remains required.


## V7.3.10 — OPE upload readiness correction (approved)

193. Supersede the strict rendered-text equality abort in requirement 191: compare normalized rendered Operator text, allowing layout whitespace differences and unchanged raw DOM text with the same non-whitespace character sequence. Do not send a mismatched draft. Allow transient representation differences to settle inside the existing deadline; trusted editor input after native paste cancels the operation, including whitespace-only edits. Preserve the existing conversation, composer identity, focus, generation, unexpected attachment and upload failure guards.
194. Wait for the expected named attachment, no pending upload and a single enabled Send control continuously for 1.5 seconds; reset readiness on a replaced/disabled control or unsettled draft. Preserve the 120-second upload deadline, revalidate immediately before one click, and never retry or poll delivery after Send.
195. Report ZIP_UPLOAD_IN_PROGRESS, ZIP_UPLOAD_COMPLETED (UI evidence only), SEND_BUTTON_READY and SEND_CLICKED in status logs independently of debug mode.
196. Preserve S, CTX and SCR behavior, all prefixes, archive selection, positions, permissions and immutable Generic UI. Validate disabled/replaced Send, reflow, actual edits, mismatched text, failure and timeout; live Chromium/ChatGPT acceptance remains outstanding until performed.


## V7.3.11 — OPE five-second Send retry (approved)

197. Supersede OPE-only requirements 191 and 193–195 for upload readiness and Send dispatch. Stage Operator text and ZIP once, then inspect the host Send control every five seconds; click if enabled and uniquely identified. No named attachment or stable-duration readiness gate.
198. Stop the loop on a new user turn or cleared composer with observed generation/new assistant turn. If submission appears in progress or the composer disappears or clears, suppress further clicks while waiting for UI acknowledgement. Never paste or attach again. Preserve navigation, focus, trusted draft/attachment edit and injection concurrency guards. Keep a 120-second safety deadline; on uncertain delivery stop without claiming success. UI acknowledgement is not independent server-side verification.
199. Log OPE_SEND_RETRY, OPE_SEND_CLICKED, OPE_SEND_WAIT and OPE_SENT. Preserve the non-OPE single-click path, archive selection, 32 MiB transfer bound, permissions and immutable Generic UI.


## V7.3.12 — OPE submission completion and status (approved)

200. Supersede the post-click waiting behavior in requirement 198: once a Send click has occurred, either existing positive UI acknowledgement or an observed submission transition terminates OPE successfully. No extra acknowledgement wait, no further click, no further paste or attachment.
201. Set OPE success feedback and its green border, release the injection lock without waiting for local submitted-state bookkeeping, and prevent later chat navigation or bookkeeping failure from changing the completed operation to an error. Report OPE_SENT for UI acceptance only, not independent server receipt.
202. Preserve the existing five-second pre-Send loop, 120-second deadline until UI acceptance, 32 MiB transfer limit, archive selection, native paste, attachment staging, pre-Send navigation/edit/focus/concurrency guards, and all S/CTX/SCR behavior. Red indicates an actual detected failure or timeout, not a later missing acknowledgement after observed UI acceptance. Validate the delayed acknowledgement/navigation regression and OPE status, with live ChatGPT acceptance still required.


## V7.3.13 — Uniform floating trigger status borders (approved)

203. Extend requirement 201's green success border to S, CTX and SCR using a common CSS status rule. All four floating triggers use default blue (#38bdf8), busy amber (#fbbf24), success green (#39ff14) and error red (#f87171).
204. Preserve the existing independent per-element latest feedback: another trigger's operation must not reset a previous trigger's status. No new cross-reload persistence is introduced.
205. Preserve button size, labels, position storage, drag behavior, all injection completion criteria, preambles, ZIP handling, permissions and embedded Generic UI v7.0.3. Generic UI migration is outside this release. Validate the four status colors and independent state retention; live ChatGPT acceptance remains separate.

## v7.6.16 — Attachment and CI selection

1. Attach! appears in MaxiDev between the password and reload controls. Its pressed state switches S, DOC, RA, OPE, SCR and CTX to Markdown attachments and the existing scoped replacement instructions adapted to attachments.
2. Wait for all attachment chips and an enabled Send before submitting once. Preserve the draft on failure. The text path remains unchanged.
3. List CI versions from Local or Remote, select one, preview and apply that exact source after a fresh read. Compare versions across repositories.
4. Protected CI ZIPs use the existing volatile password and red/green authentication indicators.


## v7.6.17 — Dot and Developer Mode

Recognize Dot conversation routes and locate the composer and Send control. Preserve regular chat behavior. In MaxiDev show a red draggable divider, Clear Log, Copy Log, Export Log and DEBUG ON/OFF. For Attach!, wait for all selected files and an enabled Send before clicking once; preserve the draft on failure.


## v7.6.18 — Developer Mode and Send

Check Send every five seconds during attachment injection. Click once when enabled and stop the loop, including when the user clicks manually. Keep real conversation navigation protection. Display compact log actions beside Developer Mode, omit Target Folder from that pane and retain the red splitter.
