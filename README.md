<!--
################################################################################
# DOCUMENT INFORMATION

################################################################################
# Document Name     : README.md
# Document Path     : /README.md
# Project           : NoXoZ SOLO Control Center
# Author            : Bruno DELNOZ / NoXoZ.be
# Email             : bruno.delnoz@protonmail.com
# Version           : V7.6.18
# Date              : 2026-12-29 13:01:35 +0100
# Short Description : NoXoZ SOLO Control Center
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
#                     V7.2.0 - Sequential LOAD/RELOAD, response correlation and diagnostics (historical).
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
#                      V4.0.1 (2026-10-14) - Fix local picker by using extension-owned page and persistent IndexedDB bridge.
#                     V4.0.0 (2026-10-14) - Add persistent local repository folder selection and local public SOLO rule discovery.
#                     V3.0.0 (2026-10-11) - Add desired-state public SOLO synchronization with functional unload/deactivation and compact Maxi wording/layout.
#                     V2.0.2 (2026-10-11) - Selected-rule blue state and compact one-line metadata.
#                     V2.0.1 (2026-10-11) - Authoritative public SOLO version detection.
#                     V2.0.0 (2026-10-11) - Dynamic public SOLO discovery and Apply.
#                     V1.0.7 (2026-10-11) - Stable account Custom Instructions baseline.
################################################################################
-->

# NoXoZ SOLO Control Center — 7.6.15

Chromium extension for Brave and Chrome on Windows and Linux. It manages SOLO rule discovery, version comparison, preview and explicit injection into ChatGPT, plus Custom Instructions management.

## Current behavior

- Public rules and modes use SOLOLAST locally or the configured GitHub repository remotely. Private rules use the live local SOLO_rules_private directory. Custom Instructions have a separate fetch and apply workflow.
- Plain Markdown and authenticated WinZip AES-256 Markdown ZIPs are supported. A red dot indicates a locked archive and a green dot indicates successful decryption. Set Password and Password Set! use blue with white text. A failed authentication displays a red password button.
- The password is held temporarily per ChatGPT tab document. Refreshing or closing the page, closing the browser or reloading the extension clears the session. See SECURITY.md for limitations.
- The existing floating S, CTX, SCR, OPE, RA and DOC actions remain available. OPE ZIP attachment is a separate workflow.

## Documentation

Read INSTALL.md for setup, ARCHITECTURE.md for component boundaries, SPECIFICATIONS.md for behavior, SECURITY.md and PRIVACY.md for data handling, and CHANGELOG.md for history. Generic UI remains at 7.0.3.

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

Public and local standalone modes display CTX, SCRIPT or OP followed by the version from their header. Public Remote lists and injects aliases from GitHub `SOLOLAST/`, pinned to one commit per operation. Compare Local / Remote appears below either Public List button, reads each of the three aliases live and displays compact L/R columns: green for equal/newer, red for older, orange for unavailable; a known version with unavailable counterpart is neutral. It compares version numbers, not file contents. DOC is an independent floating button that resolves one local CTX document-creation mode alias, injects only its complete Markdown and requests its activation, preserving all other modes. Missing or ambiguous DOC aliases stop injection. No remote Modes support in v7.5.0 (enabled in v7.6.0); no Generic UI changes.

## v7.4.2 — Simplified mode labels (previous release)

Mode lists show labels such as MODE READ ALOUD and MODE TESTING PLAN, without CONTEXTUALISATION, SCRIPTING or RULESOPERATOR prefixes. Version metadata remains visible. Canonical filenames, selection and injection are unchanged. The shared formatter also supports future remote mode lists; Remote Modes remains disabled.

## v7.4.1 — Dedicated RA trigger (previous release)

RA is the fifth independent floating trigger. It reads the live local Read Aloud alias and sends it alone with a mode-specific replacement and activation preamble. It preserves unrelated families, modes, stored checkbox selections and existing positions. RA uses the existing native plain-text paste, single Send, shared status colors and separately saved drag position. Remote mode support remains disabled.

## v7.4.0 — SOLOLAST directory and standalone modes (previous release)

- Public Local and Modes Local use direct Markdown aliases in the selected repository's `SOLOLAST/` directory, excluding mode aliases from Public. Private remains in `.private/`; the OPE ZIP remains at repository root.
- Modes discovers CTX, SCRIPTING and RULESOPERATOR aliases matching `_RULES_SOLOLAST_<FAMILY>_MODE_*.md`. Versions are read from Markdown metadata, never hard-coded. Local/Remote controls are visible; Remote Modes was disabled in v7.4.0; enabled in v7.6.0.
- S injects selected Public, Private and Modes sources in a single grouped native plain-text message. The preamble replaces only the families and modes provided, preserving unrelated families and modes; activation remains subject to each document's conditions. The combined 20-file limit remains.
- Button Injection selections use the existing persistent storage keys and stable alias filenames. No mode is initially selected unless saved choices already exist. CTX/SCR/OPE use the same local alias directory; OPE ZIP behavior is unchanged.
- CI defaults to live local `SOLOLAST/_CUSTINST_SOLOLAST_CUSTOM_INSTRUCTIONS.md`. The CI tab supports the existing Remote workflow, resolving the new directory first with legacy root fallback only on HTTP 404. Apply rereads the same selected source and requires renewed review if the content changed.
- No new browser permissions; Generic UI v7.0.3 is preserved byte for byte. Public Remote remains on the existing root path until repository migration. Chromium is the reference; Chrome and Brave use the same extension subject to native folder API availability.


## v7.3.13 — Uniform floating trigger status borders (previous release)

All four floating triggers use the same status border colors: ready/default blue (#38bdf8), busy amber (#fbbf24), success green (#39ff14), and error red (#f87171). Each trigger retains its own latest feedback while its element exists; another trigger does not reset it. Success means Send clicked for S/CTX/SCR and UI submission transition or positive acknowledgement for OPE. This is not a server delivery guarantee. The injection engines, positions, dimensions and embedded Generic UI v7.0.3 are unchanged. The shared floating-button presentation remains host-specific in this release, pending separate Generic UI work.

## v7.3.12 — OPE submission completion and status (previous release)

OPE completes as soon as the existing post-click submission transition or positive acknowledgement is observed. Its border turns green and the injection lock is released; subsequent navigation cannot retroactively fail that operation. Five-second Send checks, text/ZIP staging, pre-Send safeguards and the 120-second deadline remain unchanged. UI acceptance is not independent server receipt. S, CTX and SCR are unchanged. Live ChatGPT acceptance remains required.

## v7.3.11 — OPE five-second Send retry (previous release)

OPE stages text and ZIP once, then checks Send every five seconds and clicks when enabled. No named-file chip or 1.5-second stability gate. Stops on UI submission evidence; suppresses additional clicks after a submission transition, and stops on timeout (120 seconds), navigation or trusted edits. S, CTX and SCR remain single-click. Live ChatGPT acceptance remains required.

## v7.3.10 — OPE upload readiness (previous release)

OPE waits for the named ZIP, absence of upload-progress/error signals, unchanged Operator content and the same enabled Send button for 1.5 seconds. Layout-only whitespace and transient DOM rendering differences no longer immediately abort the upload wait. Trusted editor edits still cancel the operation. Status logs report ZIP_UPLOAD_IN_PROGRESS, ZIP_UPLOAD_COMPLETED (UI evidence), SEND_BUTTON_READY and SEND_CLICKED. The 120-second limit and 32 MiB transfer bound remain. S, CTX and SCR are unchanged. Live ChatGPT validation is still required.

## v7.3.9 — OPE + latest local ZIP (previous release)

OPE now sends its complete Operator rule as native plain text together with one complete local ZIP attachment in the same message. The configured Public Local/Remote rule source is unchanged; the ZIP is always local. Each click scans only the selected live repository root for `regles_contextualisation_*.zip`, selects the most recently modified matching file (filename descending breaks exact timestamp ties), and reads its original bytes. No version is hard-coded. OPE waits for the named attachment and stable ready Send control before one Send click; a missing, unreadable, rejected or unconfirmed ZIP stops the operation. Existing draft protection and no automatic retry remain. The IPC transfer limit is 32 MiB and the pre-Send upload wait is 120 seconds. Four buttons remain; S, CTX and SCR do not attach ZIPs. Real ChatGPT UI acceptance remains required.

## v7.3.8 — Dedicated floating OPE (previous release)

OPE is a fourth independently draggable floating button, available with the main panel hidden. It injects only `_RULES_SOLOLAST_RULESOPERATOR.md` from the configured Public Local/Remote source, independently of checkboxes, with the exact Operator-only replacement prefix in `SPECIFICATIONS.md`. It preserves unrelated submitted-state records and shares the existing single native paste/Send engine, styling and safeguards. Existing button positions are preserved; OPE defaults to an available position near them and saves its own position. No new permissions or Generic UI changes.

## v7.3.7 — Family-scoped grouped S preamble (previous release)

The grouped S button now prepends the exact approved family-scoped instruction below, once per selected batch. It requests preservation of all other active SOLO families, versions and modes; overlays follow their own activation conditions. This is a model-facing request, not a guarantee of application. CTX and SCR retain their original dedicated prefixes. Existing S submission bookkeeping still records the last selected batch; it is not an authoritative inventory of active model rules. All other behavior remains unchanged.

```text
Désactive et remplace exclusivement les règles SOLO appartenant aux familles identifiées dans les documents ci-dessous.

Préserve toutes les autres familles SOLO actuellement actives dans ce chat, leurs versions et leurs modes actifs.

Cette injection ne constitue en aucun cas une réinitialisation globale du contexte.

Si un document constitue un overlay, applique-le en complément des règles déjà actives, sans les désactiver et conformément à ses propres conditions d'activation.
```

## v7.3.6 — Dedicated floating CTX and SCR (previous release)

The independent floating S remains the configured grouped Public/Private injection. CTX injects only `_RULES_SOLOLAST_CONTEXTUALISATION.md`; SCR injects only `_RULES_SOLOLAST_SCRIPTING.md`. Both use the current Public Local/Remote source, regardless of checkbox selection. Each adds its own family-only replacement sentence and preserves all other family submission records. The three 34px triggers remain visible with the main panel hidden, can be dragged separately, and remember their positions. The original S position is retained; new buttons default beside S (on the left if the right edge is occupied). All share the existing single native plain-text paste, single Send and navigation/focus guards. No new permissions or Generic UI changes. Earlier release descriptions are historical.

## v7.3.5 — SPA-safe Button Injection (previous release)

Select rules once, hide the main panel and click green S in each current chat. The sender document and live route are checked instead of comparing the original sender URL with the current SPA URL. A stable empty editor is acquired with bounded pre-key focus recovery. No automatic paste or Send retry after a key attempt; no background-tab injection. The clipboard and temporary debugger permissions/notification remain unchanged. Live Brave/ChatGPT acceptance is required.

## v7.3.4 — Generic UI v7.0.3 (UI baseline)

- The original Generic UI archive is embedded byte-for-byte at `ui/NoXoZ_GENERIC_UI_v7.0.3.zip`; all three runtime modules and its specification/README are extracted unchanged. `solo-ui-config.js` and the SOLO content script implement the host integration.
- Four display modes; toolbar Hide/Show remembers the mode and geometry. First opening is MINI; idle refresh restores a visible panel only with VIS ON. VIS is OFF by default. Reload X retains its one-shot restoration. Session state is tab-specific; geometry and preferences remain in extension local storage.
- Generic headers, VIS, navigation, support, eight resize grips, independent panes and persistent Developer splitter. Developer Clear/Copy/Export Log and Target Folder Pick/Clear operate on host data. Clear forgets the stored folder handle/snapshot only, not filesystem contents.
- The independent green S, V7.3.3 grouped native paste/Send, CI and browser permissions are unchanged. No multi-page background injection job exists; navigation guards remain active. Browser acceptance remains to be tested.
- This current UI section supersedes earlier UI descriptions; all historical release documentation is retained.



# NoXoZ SOLO Control Center — v7.6.15

> Historical V7.3.4 injection behavior (superseded by V7.4.0): configure Public (Local or Remote) and Private (live local) in Button Injection, then click the green S. One reset prefix, one grouped native plain-text paste, one Send. Manual Injection and standalone Modes are retired. Completion is the single Send click, without delivery confirmation. Earlier workflow descriptions are historical; see the V7.3.3 section.


## v7.0.0 — Selective SOLO Context Reset (grouped baseline)

Every explicit green S click with a non-empty selection sends one selective logical RESET + LOAD request in the current chat. The model is asked to deactivate all earlier user-loaded SOLO Public (Local and Remote), Private rules and Modes, including untracked versions and unselected families, before loading only the current local Button Injection selection. No old SOLO version may be used as a fallback if loading fails. All non-SOLO conversation and project context, validated decisions, files, memory, other-chat context and account Custom Instructions must be preserved; higher-priority instructions remain authoritative. This is not physical context deletion and does not free context capacity. The extension never deletes chat history or changes account settings as part of Button Injection.

After positive delivery confirmation, the per-chat requested-state record replaces all previous SOLO selections (including clearing Remote and empty categories); this is not proof of functional reset or activation. Manual selections, Button Injection preferences, UI geometry, existing delivery checks, attachment limits and Manual Apply remain unchanged. An empty selection still sends nothing. A failed or unconfirmed delivery does not update the record and is never automatically retried. Existing V6.0.5 complete-reading requirements remain in force, subject to the new selective reset semantics. Live ChatGPT validation is required.

> **Current v6.0.4 behavior:** Button Injection replaces Auto Inject. Existing stored selections are retained. No automatic injection on new chats, startup, refresh or navigation. Only the floating green S triggers the selected batch; Manual Apply remains independent. Earlier automatic-injection descriptions are historical and superseded.

## v6.0.4 — Floating current-chat Button Injection (historical; cumulative behavior superseded by v7.0.0)

The blue browser-toolbar S still toggles the main panel. A separate 34 × 34 px dark-blue square with a fluorescent green S stays visible on supported ChatGPT pages even while that panel is hidden. Drag it to any reachable position; its independent position survives refresh, Reload X and browser restart. First use defaults to the upper-right safe corner. A drag never applies rules. A click explicitly reads the latest selected Public, Private and Modes files from the live local repository and attaches/sends them in one message to the current chat, including an existing conversation. It authorizes RELOAD and leaves other active rules and manual/Button Injection selections unchanged. Existing draft and attachments are preserved; the combined 20-file ceiling applies. An ambiguous chat, changed draft, active dictation, missing live permission or concurrent Apply blocks the operation. Status feedback is visible near the floating button even when the panel is hidden. Automatic new-chat detection and automatic injection are removed. Existing selections are retained as Button Injection preferences. Opening or refreshing a chat never triggers injection. No new browser permission or companion extension is needed.

## v6.0.3 — New-chat transition verification (previous)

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


## v6.0.5 — Enhanced Button Injection Protocol

The floating green S sends the approved complete eight-section loading prompt with the selected live local files and dynamic metadata. It requests sequential full-text reading, functional activation and a per-file report. This is a request to the model, not a guarantee of context capacity, retention or compliance. Existing submission bookkeeping does not independently verify activation. Manual Apply and all UI behavior remain unchanged.

## v7.2.3 — Grouped Reload and Compact Reporting

One green S click sends all selected live local Markdown files together, with the V7.0.0 selective reset protocol. The model is asked for one final compact table only. Advanced Maxi Developer diagnostics distinguish upload, actual delivery, generation and model-declared results. No automatic retries or sequential messages. A missing or malformed report is unconfirmed, not proof of failure or activation. Actual model compliance and retention are not guaranteed.

## v7.2.4 — Advanced Logging (historical injection workflow)

Maxi Developer provides an Advanced Logging ON/OFF dropdown. Default OFF, saved in local extension storage. OFF suppresses detailed grouped-injection traces while ordinary status/errors, delivery confirmation, SHA256 metadata and final-report analysis continue unchanged. Existing logs remain available through Copy Log and Save Log.


## V7.2.5 — Sequential plain-text Button Injection (historical)

- An explicit green S click reads the selected live local files in selection order (public CTX, Scripting, Operator, then the existing Private and Modes categories). One full file per user message, never concatenate files, never intentionally upload a Markdown attachment.
- The first message briefly requests a selective SOLO reset while preserving non-SOLO context; later messages activate additional selected rules without resetting the rules injected earlier in the sequence. Each message contains a short activation instruction, a unique delivery-correlation ID and the original full file text. No loading protocol, special result marker or mandatory report table.
- Use a synthetic text/plain paste event with a guarded editor text-insertion fallback only when the composer is still empty. The OS clipboard is unchanged. This is not a trusted native Ctrl+Shift+V event. Stop if the host stages an attachment, changes/truncates the text, or the complete text cannot be verified in the composer. Preserve staged content.
- Confirm each new user message and wait for its assistant response to settle before sending the next file; no model-content test, report parsing, retry, or additional reset message. The submitted-state record reflects only confirmed messages, not model activation. Require an empty composer; stop on navigation, dictation, competing turns, or timeout. No automatic resend.
- Manual Apply, Remote/CI, existing selection preferences, Developer logging option, Generic UI, permissions and package structure remain unchanged. Actual ChatGPT paste handling and rule application require user validation.

## V7.2.6 — Native plain-text Button Injection (historical)

- Green S uses the exact sentence `supprime toutes les regles de ce context et applique celles ci dessous` followed by two line breaks and the complete first Markdown corpus. Subsequent messages contain only the complete selected corpus, with no reset sentence, correlation ID, extra activation prompt or result contract.
- Native Chromium Ctrl+Shift+V uses the browser debugger input command `PasteAndMatchStyle` and the OS clipboard. New permissions: `clipboardWrite` and `debugger`. Clipboard content is replaced with the current rule text and is not read or restored; the browser may display a debugging warning. The debugger attaches only to the focused originating ChatGPT tab for the paste and is detached in `finally`. No synthetic paste or attachment fallback is used by green S.
- Full composer text and absence of attachment chips are checked before sending. Confirm the new user turn against the actual submitted text (ignoring terminal newlines removed by the host), not an injected request ID; wait for its response to settle before the next corpus. Stop on mismatch, navigation, loss of focus during paste, timeout or staged attachment. No automatic resend. The local diagnostic ID remains local. Model activation and live ChatGPT large-paste behavior are not independently verified.
- Manual Apply, Remote/CI, existing preferences, UI, local file selection order, advanced logging and package structure remain unchanged.


## V7.2.7 — Post-paste Send correction (historical)

- Preserve the native Ctrl+Shift+V command and exact payload; only the editor verification accepts equivalent CRLF and non-breaking-space rendering, nested block boundaries and the existing terminal-newline allowances. Never accept partial matches or collapse indentation. Allow up to 12 seconds for the editor to settle.
- Resolve a unique enabled, visible Send button scoped to the current composer, prioritizing its exact host test ID; reject ambiguity and dictation controls. Click once after complete verification, then correlate the new user turn and await its response before the next corpus. No automatic resend.
- Distinguish clipboard, native paste, verification, Send readiness, delivery and response phases; log lengths and first-difference offsets without logging rule text. Native debugger errors identify their phase; detach failures stop the sequence. Browser debugging warning remains possible; no new permissions.
- Manual Apply, exact first-message reset prefix, subsequent raw messages, local selection, UI and package layout are unchanged. Native live ChatGPT operation is not certified by local tests.

## V7.2.8 — Developer DEBUG control (historical)

- Replace the Advanced Logging control with a single DEBUG ON/OFF selector in Maxi Developer. OFF suppresses all new DEBUG-level panel entries, including ordinary DEBUG messages and detailed injection traces. INFO, STATUS, WARNING and ERROR continue with the same timestamp format in both states.
- ON enables detailed diagnostics immediately. The new global DEBUG preference defaults to OFF even on upgrade, persists in local extension storage and synchronizes across tabs. The prior advanced-only preference is left untouched but no longer used. Existing session log entries, Copy Log and Save Log remain available; switching OFF does not clear history.
- No change to rule text, native paste, Send verification, response waiting, permissions, browser debugger operation, Manual Apply, Remote/CI or Generic UI. The switch controls Developer-panel logging, not Chromium's native debugger notification or independent service-worker console diagnostics. No live Brave/ChatGPT injection claim.


## V7.2.9 — Unified rule Apply (historical)

- Floating green S, public Remote Apply Selected / Download and Apply, and local Public, Private and Modes Apply share the same sequential plain-text engine. Their selection controls remain independent. Remote reads fresh immutable Markdown bytes via the existing GitHub GET service; Download and Apply retains its preview. No GitHub writes.
- First message: `supprime toutes les regles de ce context et applique celles ci dessous`, two newlines, then the complete first file. Each following message contains only the next complete Markdown. No concatenation, technical prompt, model-facing identifier or deliberate rule attachment. Every nonempty Apply resets the previous rule selection globally; an empty selection sends nothing.
- The user-approved native clipboard/debugger paste path is unchanged. Chromium may show its debugger notification; this is unrelated to Developer DEBUG, which defaults OFF. The clipboard is replaced. Full `VERIFY_PASTE` and the repeated exact pre-send equality gate are commented out; no full-text validation blocks Send. Empty composer, attachments, chat changes, dictation and ambiguous Send controls remain guarded.
- Confirmation uses one new user turn and a short normalized opening-text anchor rather than full DOM equality, then waits for the assistant response before the next file. Cumulative bookkeeping distinguishes remote/local/private/modes; it records submissions, not certified model activation. No automatic retry. No independent proof of complete text, absence of duplicated content, or actual activation. Native live Brave/ChatGPT validation is still required.


## V7.3.0 — Grouped plain-text rule Apply (historical)

- All existing rule Apply entrypoints share one grouped native plain-text sender. Read every selected source before touching the composer; preserve independent selections, immutable remote GET and Download and Apply preview.
- Build one payload: the exact reset sentence `supprime toutes les regles de ce context et applique celles ci dessous`, two newlines, then the unmodified complete Markdown files separated by two newlines. Public CTX, Scripting and Operator come first in that order; remaining files retain their existing relative order. No technical prompt or deliberate attachments.
- Write the grouped text to the clipboard once and dispatch one native Ctrl+Shift+V keydown/keyup pair, without the redundant explicit `PasteAndMatchStyle` editing command. Click Send once; no sequential messages or response wait. Retain the disabled `VERIFY_PASTE` code, existing composer/attachment/navigation guards and no automatic retry.
- Confirm one new user turn using the existing opening anchor and store all submitted selections together; this does not certify complete delivery or model activation. Developer DEBUG remains OFF by default and logs stay timestamped. Browser debugger permission and its notification remain unchanged; clipboard content is replaced. Live Brave/ChatGPT behavior and maximum supported grouped size remain unverified.


## V7.3.1 — Unified Button Injection (historical)

- Public Local or Remote source is selected explicitly and persisted; existing Button Injection preferences migrate to Local by default. Private files are always read from the live local `.private/` folder.
- Public CTX, Scripting and Operator, then selected Private files, are included in a single message; no standalone Modes.
- Manual Apply controls and unused legacy injection engines are removed. Remote preview remains read-only, with no separate Send. Account Custom Instructions and panel display modes remain separate and unchanged.
- All selected sources must be read successfully before the clipboard is touched. One native Ctrl+Shift+V and one Send; no automatic retry. Delivery requires a matching new user turn; a missing turn remains unconfirmed. Chromium debugger permissions and clipboard replacement remain unchanged.
- DEBUG defaults to OFF. Standard timestamped status/error logs remain available in Maxi Developer. Private contents are not cached or fetched through GitHub.


## V7.3.2 — Send acknowledgement (historical; superseded by V7.3.3)

- Preserve the V7.3.1 unified Public/Private Button Injection workflow, exact grouped payload, native shortcut and single Send.
- A matching new user turn remains direct UI evidence. When the user turn is not detectable, a cleared current composer plus a newly observed generation control or new assistant turn acknowledges submission. Neither signal alone suffices. Unexpected visible user turns prevent fallback confirmation.
- Acknowledgement is latched so generation completion cannot invalidate it. Save submitted-state bookkeeping only for the same conversation; a new conversation must acquire its ID. No response-content parsing, automatic retry or wait for generation completion.
- The timestamped STATUS reports the acknowledgement method; DEBUG reports signal transitions only, never the rule text. The 45-second bound is retained for genuinely unconfirmed sends. A storage or identity failure after acknowledgement is distinct from an unconfirmed Send. UI signals do not prove exact text integrity, server persistence or rule activation. Live host validation is still required.


## V7.3.3 — Immediate Send completion (retained)

- One grouped native plain-text paste and one Send click. Retain the pre-Send composer, attachment, navigation and unique enabled Send checks.
- Disable post-Send delivery confirmation and its 45-second timeout. Preserve the previous acknowledgement code as comments. Display `SOLO: N rules submitted — Send clicked.` immediately after the click; no automatic retry or wait for generation. This reports an attempted submission, not verified delivery, content integrity, persistence or model activation.
- Store the attempted selection for the originating conversation independently of injection completion. For a blank chat, bounded asynchronous conversation-ID bookkeeping (up to 15 seconds) does not block the UI or examine delivery signals. Cancel or skip storage if navigation is ambiguous, a newer submission supersedes it, or no conversation ID becomes available. Report storage limitations separately, without treating them as Send failures.
- Preserve the unified Public Local/Remote and Private Button Injection, read-only source access, CI behavior, DEBUG OFF default, timestamps, permissions and UI. No new network calls. Live Brave/ChatGPT behavior requires user validation.

## v7.6.16 — Attach! and Custom Instructions

In MaxiDev, use Attach! between Password Set and Reload X to switch S, DOC, RA, OPE, SCR and CTX to Markdown attachments with their existing replacement prompts. Turn it off for the existing text workflow. Upload errors leave the draft unsent. OPE retains its repository archive.

In CI, choose Local or Remote, list Custom Instructions, select one version and apply it. Compare Local / Remote displays available versions. Versioned files are discovered in SOLO_rules_custom-instructions, with SOLOLAST as a fallback. AES-256 ZIPs use the existing password button and red/green status dots.


## v7.6.17 — Dot and Developer Mode

In MaxiDev, Developer Mode has a draggable red divider, Clear Log, Copy Log, Export Log and DEBUG ON/OFF. Dot conversations use the same text and attachment injection controls as regular chats.


## v7.6.18 — Developer Mode and Send

Attach! checks the host Send control every five seconds and stops after a click, including a manual click. Developer Mode has compact Clear Log, Copy Log and Export Log buttons beside its title. Target Folder is absent from the Developer panel.
