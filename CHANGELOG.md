<!--
################################################################################
# DOCUMENT INFORMATION

################################################################################
# Document Name     : CHANGELOG.md
# Document Path     : /CHANGELOG.md
# Project           : NoXoZ SOLO Control Center
# Author            : Bruno DELNOZ / NoXoZ.be
# Email             : bruno.delnoz@protonmail.com
# Version           : V7.6.18
# Date              : 2026-12-29 13:01:35 +0100
# Short Description : Release history — newest first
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

# Changelog

## 7.6.16 — 2026-12-29 12:34:09 +0100

- Add Attach! for scoped Markdown attachment injection.
- List, select, compare and apply versioned CI files with AES-256 support.

## 7.6.15 — 2026-12-22 02:19:37 +0100

- Consolidate all host Markdown documentation and add SECURITY.md and ARCHITECTURE.md.
- Include the blue password button correction in the standard release. Preserve red error feedback and protected-file status.
- Document Windows and Linux installation, privacy and the Generic UI 7.0.3 integration. Retain prior release history.

---

# Historical release notes

The following sections preserve earlier release records. Current behavior is described above.

# CHANGELOG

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

## v7.5.0 — 2026-12-09 03:01:10 +0100 — Public version comparison and DOC

- Canonical family versions, GitHub SOLOLAST paths, compact live Local/Remote comparison and dedicated DOC trigger.
- Normalize header versions in Public Local/Remote and Modes Local; keep Private unchanged.
- Resolve Public Remote list, preview and injection in SOLOLAST/ at a pinned main commit.
- Compare three public aliases live with compact L/R colors and independent failure states.
- Add DOC with local unique alias resolution and additive mode bookkeeping.
- Preserve Generic UI, permissions and existing injection buttons.

## v7.4.2 — 2026-12-09 02:07:41 +0100 — Simplified mode labels

- Display mode labels without the family prefix; preserve alias identity and version metadata.
- Reuse the formatter for future Remote Modes, without enabling remote access.
- Preserve all injection behavior and Generic UI.

## v7.4.1 — 2026-12-09 01:19:11 +0100 — Dedicated Read Aloud trigger

- Add dedicated local RA Read Aloud injection with mode-scoped replacement and independent status/position.
- Read the live local Read Aloud alias independently of Public source and selected checkboxes.
- Preserve unrelated submitted-state records and reuse the existing single native paste/Send path, guards and floating-button style.
- Preserve S, CTX, SCR, OPE, permissions and embedded Generic UI.

## v7.4.0 — 2026-12-09 00:55:44 +0100 — Standalone Modes and SOLOLAST migration

- Public Local and Modes Local use direct Markdown aliases in the selected repository's `SOLOLAST/` directory, excluding mode aliases from Public. Private remains in `.private/`; the OPE ZIP remains at repository root.
- Modes discovers CTX, SCRIPTING and RULESOPERATOR aliases matching `_RULES_SOLOLAST_<FAMILY>_MODE_*.md`. Versions are read from Markdown metadata, never hard-coded. Local/Remote controls are visible; Remote Modes is disabled pending publication and validation.
- S injects selected Public, Private and Modes sources in a single grouped native plain-text message. The preamble replaces only the families and modes provided, preserving unrelated families and modes; activation remains subject to each document's conditions. The combined 20-file limit remains.
- Button Injection selections use the existing persistent storage keys and stable alias filenames. No mode is initially selected unless saved choices already exist. CTX/SCR/OPE use the same local alias directory; OPE ZIP behavior is unchanged.
- CI defaults to live local `SOLOLAST/_CUSTINST_SOLOLAST_CUSTOM_INSTRUCTIONS.md`. The CI tab supports the existing Remote workflow, resolving the new directory first with legacy root fallback only on HTTP 404. Apply rereads the same selected source and requires renewed review if the content changed.
- No new browser permissions; Generic UI v7.0.3 is preserved byte for byte. Public Remote remains on the existing root path until repository migration. Chromium is the reference; Chrome and Brave use the same extension subject to native folder API availability.

## v7.3.13 — 2026-12-04 20:31:28 +0100 — Uniform floating trigger status borders

- Uniform floating trigger status borders for S, CTX, SCR and OPE; preserve independent feedback, injection behavior and Generic UI.
- Replace the OPE-only success CSS selector with shared S and family-button selectors. Keep default blue, busy amber and error red.
- Preserve the existing per-button status lifetime, geometry, injection logic, permissions and immutable Generic UI v7.0.3.

## v7.3.12 — 2026-12-04 19:28:46 +0100 — OPE submission completion and status

- Finish OPE immediately on an observed post-Send submission transition, release the lock and show a green success border.
- Remove the additional acknowledgement wait after the existing submission-transition signal; log OPE_SENT and complete before deferred bookkeeping.
- Preserve pre-Send five-second checks, the 120-second deadline, native paste, ZIP handling, navigation/edit guards, permissions and S/CTX/SCR.

## v7.3.11 — 2026-12-04 19:07:18 +0100 — OPE five-second Send retry

- Replace OPE attachment-name readiness gate with five-second Send retries and stop on submission UI evidence; preserve other triggers.
- Stage the payload once. Retry only an enabled Send on the original draft; stop on UI acknowledgement or suppress further clicks when a submission transition is observed.
- Keep the 120-second safety deadline and trusted edit/navigation safeguards. No new permissions or changes to S, CTX or SCR.

## v7.3.10 — 2026-12-04 18:59:55 +0100 — OPE upload readiness

- Fix OPE upload wait across draft DOM whitespace/reflow; require stable enabled Send and preserve all other triggers.
- Wait for temporary draft representation differences to settle without allowing a changed draft to be sent; cancel trusted editor edits.
- Require the same uniquely identified enabled Send control for 1.5 seconds, then recheck before one click; retain the 120-second deadline.
- Add explicit status logs for upload progress, UI completion, ready Send and click. No new permissions or post-Send confirmation.

## v7.3.9 — 2026-12-04 17:59:41 +0100 — OPE + latest local ZIP

- Attach latest local versioned ZIP to the OPE message before its single Send; preserve S, CTX, SCR and Generic UI.
- Resolve the newest matching root archive by modification time on every OPE click; keep its exact bytes and require live read permission.
- Stage the ZIP in the normal ChatGPT file input after native paste; wait for named attachment and stable ready Send control, or stop without sending.
- No fifth button, new permissions, remote archive access or automatic retry.

## v7.3.8 — 2026-12-04 09:40:36 +0100 — Dedicated floating OPE

- Add dedicated floating OPE Operator injection with independent position; preserve S, CTX, SCR and Generic UI.
- Route OPE exclusively to `_RULES_SOLOLAST_RULESOPERATOR.md` with the Operator-only prefix and existing configured Public source.
- Preserve existing positions and choose a free default position for OPE; reuse existing drag, paste, Send and submitted-state handling.

## v7.3.7 — 2026-12-04 08:32:27 +0100 — Family-scoped grouped S preamble

- Replace only the grouped S preamble with the approved family-scoped, overlay-aware instruction; preserve CTX/SCR and runtime behavior.
- The new instruction appears once before the complete selected documents. No changes to dedicated prefixes, selection, submission bookkeeping, native paste, Send, UI or permissions.

## v7.3.6 — 2026-12-04 07:23:54 +0100 — Dedicated family injection

- Added independently draggable floating CTX and SCR buttons using the existing S style and configured Public source.
- Each sends one complete canonical family with an explicit family-only replacement prefix, preserving other families in submitted-state tracking.
- Existing S selection, reset prefix, native injection engine, permissions and Generic UI v7.0.3 remain unchanged.

## v7.3.5 — 2026-12-02 16:18:23 +0100 — SPA-safe Button Injection

- Fix SPA chat targeting and bounded pre-paste composer/focus recovery; preserve single native paste and Send.
- Validate the original top-frame document ID and live route; report specific target failures.
- Reacquire a stable empty composer and recover focus before dispatch only; discard stale navigation state.
- Preserve the exact grouped payload, draft/attachment/navigation guards, one Send click, immutable Generic UI and permissions.

## v7.3.4 — 2026-12-02 15:50:50 +0100 — Generic UI v7.0.3

- The original Generic UI archive is embedded byte-for-byte at `ui/NoXoZ_GENERIC_UI_v7.0.3.zip`; all three runtime modules and its specification/README are extracted unchanged. `solo-ui-config.js` and the SOLO content script implement the host integration.
- Four display modes; toolbar Hide/Show remembers the mode and geometry. First opening is MINI; idle refresh restores a visible panel only with VIS ON. VIS is OFF by default. Reload X retains its one-shot restoration. Session state is tab-specific; geometry and preferences remain in extension local storage.
- Generic headers, VIS, navigation, support, eight resize grips, independent panes and persistent Developer splitter. Developer Clear/Copy/Export Log and Target Folder Pick/Clear operate on host data. Clear forgets the stored folder handle/snapshot only, not filesystem contents.
- The independent green S, V7.3.3 grouped native paste/Send, CI and browser permissions are unchanged. No multi-page background injection job exists; navigation guards remain active. Browser acceptance remains to be tested.
- This current UI section supersedes earlier UI descriptions; all historical release documentation is retained.


## v7.3.3 — 2026-12-02 15:31:01 +0100 — Immediate Send completion

- Disabled the 45-second post-Send acknowledgement and retained its code in comments. Completion means one Send click, not verified delivery.
- Save attempted selections without blocking injection completion; preserve conversation identity safeguards and log bookkeeping limitations separately.
- Preserve native grouped paste, pre-Send guards, no retry, source selection, CI, permissions and UI.

## v7.3.2 — 2026-12-02 15:23:28 +0100 — Send acknowledgement

- Fix false-negative delivery detection when the host does not expose a countable user turn: recognize semantic turn containers and use composer clearing plus new generation or assistant-turn evidence as a fallback.
- Latch UI acknowledgement, bind blank-chat promotion once, and distinguish post-acknowledgement state-save failures from unconfirmed Send. Log signal changes and acknowledgement method without exposing rule text.
- Retain the single grouped native paste, single Send, selection order, attachment guards, read-only sources, CI, permissions, DEBUG default and no automatic retry. UI acknowledgement does not certify server persistence or activation.

## v7.3.1 — 2026-12-02 14:50:36 +0100 — Unified Button Injection

- Removed Manual Injection, standalone Modes and obsolete injection implementations.
- Combined selected Public and Private rules in one grouped send, preserving explicit public source and read-only preview.
- Added alternative user-message selector and timestamped Send attempt status; no automatic retry.
- Preserved CI, UI display levels, DEBUG control, permissions and prior release history.

## v7.3.0 — 2026-12-02 14:20:58 +0100 — Grouped plain-text rule Apply

- All existing rule Apply entrypoints share one grouped native plain-text sender. Read every selected source before touching the composer; preserve independent selections, immutable remote GET and Download and Apply preview.
- Build one payload: the exact reset sentence `supprime toutes les regles de ce context et applique celles ci dessous`, two newlines, then the unmodified complete Markdown files separated by two newlines. Public CTX, Scripting and Operator come first in that order; remaining files retain their existing relative order. No technical prompt or deliberate attachments.
- Write the grouped text to the clipboard once and dispatch one native Ctrl+Shift+V keydown/keyup pair, without the redundant explicit `PasteAndMatchStyle` editing command. Click Send once; no sequential messages or response wait. Retain the disabled `VERIFY_PASTE` code, existing composer/attachment/navigation guards and no automatic retry.
- Confirm one new user turn using the existing opening anchor and store all submitted selections together; this does not certify complete delivery or model activation. Developer DEBUG remains OFF by default and logs stay timestamped. Browser debugger permission and its notification remain unchanged; clipboard content is replaced. Live Brave/ChatGPT behavior and maximum supported grouped size remain unverified.

## v7.2.9 — 2026-12-02 12:16:28 +0100 — Unified plain-text Apply

- Route floating S, Remote Apply Selected / Download and Apply, and all local rule Apply actions to one sequential native text engine. Preserve independent selections and Remote preview.
- Disable full VERIFY_PASTE and exact pre-send equality by commenting the original code. Preserve the native paste path, attachment rejection and single Send click.
- Confirm delivery via a new user turn and opening-text anchor; wait for its response. Store submitted selections by source. No technical prompt or intentional attachment.
- DEBUG defaults OFF; no permission changes. Exact pasted text and live browser operation are not independently certified.

## v7.2.8 — 2026-12-02 12:00:13 +0100 — Developer DEBUG control

- Replace the Advanced Logging control with a single DEBUG ON/OFF selector in Maxi Developer. OFF suppresses all new DEBUG-level panel entries, including ordinary DEBUG messages and detailed injection traces. INFO, STATUS, WARNING and ERROR continue with the same timestamp format in both states.
- ON enables detailed diagnostics immediately. The new global DEBUG preference defaults to OFF even on upgrade, persists in local extension storage and synchronizes across tabs. The prior advanced-only preference is left untouched but no longer used. Existing session log entries, Copy Log and Save Log remain available; switching OFF does not clear history.
- No change to rule text, native paste, Send verification, response waiting, permissions, browser debugger operation, Manual Apply, Remote/CI or Generic UI. The switch controls Developer-panel logging, not Chromium's native debugger notification or independent service-worker console diagnostics. No live Brave/ChatGPT injection claim.

## v7.2.7 — 2026-12-02 10:16:45 +0100 — Post-paste Send correction

- Preserve the native Ctrl+Shift+V command and exact payload; only the editor verification accepts equivalent CRLF and non-breaking-space rendering, nested block boundaries and the existing terminal-newline allowances. Never accept partial matches or collapse indentation. Allow up to 12 seconds for the editor to settle.
- Resolve a unique enabled, visible Send button scoped to the current composer, prioritizing its exact host test ID; reject ambiguity and dictation controls. Click once after complete verification, then correlate the new user turn and await its response before the next corpus. No automatic resend.
- Distinguish clipboard, native paste, verification, Send readiness, delivery and response phases; log lengths and first-difference offsets without logging rule text. Native debugger errors identify their phase; detach failures stop the sequence. Browser debugging warning remains possible; no new permissions.
- Manual Apply, exact first-message reset prefix, subsequent raw messages, local selection, UI and package layout are unchanged. Native live ChatGPT operation is not certified by local tests.

## v7.2.6 — 2026-12-02 09:02:32 +0100 — Native plain-text Button Injection

- Green S uses the exact sentence `supprime toutes les regles de ce context et applique celles ci dessous` followed by two line breaks and the complete first Markdown corpus. Subsequent messages contain only the complete selected corpus, with no reset sentence, correlation ID, extra activation prompt or result contract.
- Native Chromium Ctrl+Shift+V uses the browser debugger input command `PasteAndMatchStyle` and the OS clipboard. New permissions: `clipboardWrite` and `debugger`. Clipboard content is replaced with the current rule text and is not read or restored; the browser may display a debugging warning. The debugger attaches only to the focused originating ChatGPT tab for the paste and is detached in `finally`. No synthetic paste or attachment fallback is used by green S.
- Full composer text and absence of attachment chips are checked before sending. Confirm the new user turn against the actual submitted text (ignoring terminal newlines removed by the host), not an injected request ID; wait for its response to settle before the next corpus. Stop on mismatch, navigation, loss of focus during paste, timeout or staged attachment. No automatic resend. The local diagnostic ID remains local. Model activation and live ChatGPT large-paste behavior are not independently verified.
- Manual Apply, Remote/CI, existing preferences, UI, local file selection order, advanced logging and package structure remain unchanged.

## v7.2.5 — 2026-12-02 08:30:50 +0100 — Sequential plain-text injection

- An explicit green S click reads the selected live local files in selection order (public CTX, Scripting, Operator, then the existing Private and Modes categories). One full file per user message, never concatenate files, never intentionally upload a Markdown attachment.
- The first message briefly requests a selective SOLO reset while preserving non-SOLO context; later messages activate additional selected rules without resetting the rules injected earlier in the sequence. Each message contains a short activation instruction, a unique delivery-correlation ID and the original full file text. No loading protocol, special result marker or mandatory report table.
- Use a synthetic text/plain paste event with a guarded editor text-insertion fallback only when the composer is still empty. The OS clipboard is unchanged. This is not a trusted native Ctrl+Shift+V event. Stop if the host stages an attachment, changes/truncates the text, or the complete text cannot be verified in the composer. Preserve staged content.
- Confirm each new user message and wait for its assistant response to settle before sending the next file; no model-content test, report parsing, retry, or additional reset message. The submitted-state record reflects only confirmed messages, not model activation. Require an empty composer; stop on navigation, dictation, competing turns, or timeout. No automatic resend.
- Manual Apply, Remote/CI, existing selection preferences, Developer logging option, Generic UI, permissions and package structure remain unchanged. Actual ChatGPT paste handling and rule application require user validation.

## v7.2.4 — 2026-11-27 — Optional Advanced Logging

- Add an ON/OFF dropdown exclusively in Maxi Developer. Default OFF; preference persists locally and synchronizes across tabs.
- OFF suppresses detailed GROUP trace output and associated log rendering, not ordinary logs, SHA256, delivery checks or model-report analysis. Existing logs remain available.
- Grouped injection, compact final report and all other functionality unchanged.

## v7.2.3 — 2026-11-27 — Grouped Reload and Compact Reporting

- Restore the V7.0.0 one-message grouped selective reset and live local attachments. No per-file exchanges or final reset message.
- Add exact request-ID delivery correlation, bounded response observation and compact per-file table analysis; never auto-resend.
- Ask for one final table only, with actual version, reading percentage, control, activation and concise anomalies; do not skip checks.
- Add Maxi Developer phase logs, file metadata and UTF-8 hashes, attachment readiness, prompt metadata, delivery and declared results.
- Preserve manual Apply, Generic UI, local selection, storage keys and package structure. Live model behavior still requires validation.

## v7.2.0 — 2026-11-27 — Reliable SOLO Reload & Advanced Diagnostics

- One live local Markdown file per correlated LOAD/RELOAD turn, with explicit per-file model result and final selective reset. Preserve prior selected versions on reported replacement failure where possible.
- Confirm delivery by exact request ID at the start of the new user message; log generation separately and allow longer bounded delivery/response waits. No blind resend.
- Keep a per-chat fingerprint/result journal, reconcile delayed responses and retry only unresolved declared failures on an explicit click for an identical unfinished batch.
- Add Developer-only phase timings, file metadata, UTF-8 SHA256, upload, prompt, delivery, response excerpts and reported activation diagnostics.
- Block Button Injection when the composer contains a draft or attachments; retain Manual Apply semantics, Generic UI, permissions, green S and local selections.
- Preserve existing documentation history, .gitignore and ZIP exclusion of .docs/. Model activation remains a declaration, and real ChatGPT validation remains outstanding.

## v7.0.0 — 2026-11-27 — Selective SOLO Context Reset

- Replace cumulative green S injection with selective logical reset of all previously user-loaded SOLO rules and modes, then load only the currently selected local attachments. Preserve all non-SOLO context and account settings.
- Replace the confirmed per-chat requested-state record instead of merging it; clear old Remote and unselected local categories. Do not equate message delivery with model activation.
- Preserve the complete-reading protocol, Manual Apply, Generic UI, existing permissions, local selections, 20-file limit and ZIP packaging. No physical context deletion or new automatic trigger.

## v6.0.5 — 2026-11-27 — Enhanced Button Injection Protocol

- Add the approved eight-section English local loading protocol exclusively to floating Button Injection. Require complete sequential textual retrieval, functional activation, internal controls and honest per-file reporting.
- Preserve dynamic request ID, category, filename, version and byte count. No changes to manual Apply, upload/send engine, UI, permissions or storage behavior.
- Existing active-state bookkeeping remains a submission record, not proof of model activation; no response parser is introduced in this release.

## v6.0.4 — 2026-11-27 — Explicit floating Button Injection

- Add an independent draggable fluorescent green S on a blue square; keep it visible when the blue toolbar S hides the panel.
- Persist its own position, clamp to the viewport, distinguish clicks from drag gestures and expose operation status beside the button.
- Apply selected live local Public, Private and Modes files to the explicitly displayed chat, without relying on new-chat detection. Authorize repeat LOAD/RELOAD, preserve other active rules and existing draft/attachments; enforce the combined 20-file limit and scoped composer/navigation checks.
- Remove automatic new-chat monitoring and injection; retain stored selections under the Button Injection label. Preserve manual Apply, Generic UI, existing permissions and Remote GitHub. Exclude `.docs/`.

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


## v7.6.18 — 2026-12-29 13:01:35 +0100

Fix attachment Send polling and manual Send handling; compact Developer log actions and remove Target Folder from Developer Mode.

## v7.6.17 — 2026-12-29 12:51:25 +0100

Support Dot composer and attachment Send readiness; restore resizable Developer logs and DEBUG controls.

## v7.6.16 — 2026-12-29 12:32

Add Attach! injection and versioned Custom Instructions listing, comparison and AES-256 selection. The existing text path remains available.
