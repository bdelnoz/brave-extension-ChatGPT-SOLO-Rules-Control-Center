<!--
################################################################################
# DOCUMENT INFORMATION

################################################################################
# Document Name     : PRIVACY.md
# Document Path     : /PRIVACY.md
# Project           : NoXoZ SOLO Control Center
# Author            : Bruno DELNOZ / NoXoZ.be
# Email             : bruno.delnoz@protonmail.com
# Version           : V7.6.18
# Date              : 2026-12-29 13:01:35 +0100
# Short Description : Privacy and data handling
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
#                     V4.0.0 (2026-10-14) - Document local repository directory-handle storage and local read-only discovery.
#                     V3.0.0 (2026-10-11) - Document desired-state rule filename storage and functional unload behavior.
#                     V2.0.2 (2026-10-11) - Selected-rule blue state and compact one-line metadata.
#                     V2.0.1 (2026-10-11) - Authoritative public SOLO version detection.
#                     V2.0.0 (2026-10-11) - Dynamic public SOLO discovery and Apply.
#                     V1.0.7 (2026-10-11) - Stable account Custom Instructions baseline.
################################################################################
-->

# Privacy and data handling — 7.6.15

- The extension reads the selected local repository with browser-managed permission. Source files are not rewritten. Private rules are read locally.
- Remote public reads use GitHub endpoints. GitHub receives normal network request metadata. Remote rule content is verified against the pinned Git blob metadata where the rule reader applies.
- The password and decrypted previews are held in browser memory during use. The password is not written to extension storage or logs. See SECURITY.md for cleanup boundaries and limitations.
- Explicit injection transfers selected plaintext through the clipboard and into the ChatGPT composer. The clipboard can be replaced and the submitted content is subject to ChatGPT data handling. CI Apply updates account Custom Instructions after confirmation.
- Extension storage retains preferences, folder handles where supported, selection metadata and bounded developer diagnostics. Session storage is used for tab state and logs. Avoid sharing diagnostic logs without reviewing filenames and other context.
- The debugger permission supports the existing native paste workflow. Browser permissions and repository access remain subject to browser and user controls.

---

# Historical release notes

The following sections preserve earlier release records. Current behavior is described above.

## v7.6.9 — Protected modes (2026-12-21 22:48:42 +0100)

- Modes Local/Remote support .md.zip (single Markdown file, WinZip AES-256 AE-1/AE-2, Store or Deflate). Authentication and bounded decompression use local memory only. Locked files remain listed with a red dot; no plaintext fallback. Preview, version comparison and explicit injection use the authenticated Markdown.
- MAXI USER/MAXI DEV display Set Password / Password Set! (blue/white) next to Dev/User, before Reload X. Password entry is an extension-origin dialog; no password is stored or logged. One password per ChatGPT tab document; refresh, close and extension reload clear the in-memory password and decrypted previews. Injection intentionally transfers the selected plaintext to the ChatGPT composer using the existing clipboard pipeline.
- Generic UI 7.0.3 and 7.6.8 Windows/Linux repository permission behavior remain unchanged.

## v7.6.8 — Windows repository permissions (2026-12-21 20:35:06 +0100)

- On Windows only, verify the live read grant 6.5 seconds after closing the repository picker. If the grant was temporary, reopen the selector once for explicit Restore Local Folder Access; choose Allow on every visit if the browser offers it. No permanently open picker tab, no new browser permissions, no filesystem writes.
- Linux selection/restore behavior, Generic UI, injection and version comparison remain unchanged. Actual persistent access depends on browser support and user consent; no retry loop if the browser does not grant persistent access.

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

Comparison accesses only the three canonical public aliases using existing read access; it does not persist contents, send prompts, modify files, or change account settings. DOC reads the chosen local document creation mode only after explicit user action. Existing permissions and Generic UI remain unchanged.

## v7.4.2 — Simplified mode labels (previous release)

Display-only label change; no changes to source access, stored identities, injection, permissions or data handling.

## v7.4.1 — Dedicated RA trigger (previous release)

RA reads only the Read Aloud alias from the existing authorized local repository and submits its contents to the current ChatGPT composer when clicked. The existing per-chat modes submission record and independent button position storage are reused; no new permissions, external destinations or automatic injection.

## v7.4.0 — SOLOLAST directory and standalone modes (previous release)

- Public Local and Modes Local use direct Markdown aliases in the selected repository's `SOLOLAST/` directory, excluding mode aliases from Public. Private remains in `.private/`; the OPE ZIP remains at repository root.
- Modes discovers CTX, SCRIPTING and RULESOPERATOR aliases matching `_RULES_SOLOLAST_<FAMILY>_MODE_*.md`. Versions are read from Markdown metadata, never hard-coded. Local/Remote controls are visible; Remote Modes is disabled pending publication and validation.
- S injects selected Public, Private and Modes sources in a single grouped native plain-text message. The preamble replaces only the families and modes provided, preserving unrelated families and modes; activation remains subject to each document's conditions. The combined 20-file limit remains.
- Button Injection selections use the existing persistent storage keys and stable alias filenames. No mode is initially selected unless saved choices already exist. CTX/SCR/OPE use the same local alias directory; OPE ZIP behavior is unchanged.
- CI defaults to live local `SOLOLAST/_CUSTINST_SOLOLAST_CUSTOM_INSTRUCTIONS.md`. The CI tab supports the existing Remote workflow, resolving the new directory first with legacy root fallback only on HTTP 404. Apply rereads the same selected source and requires renewed review if the content changed.
- No new browser permissions; Generic UI v7.0.3 is preserved byte for byte. Public Remote remains on the existing root path until repository migration. Chromium is the reference; Chrome and Brave use the same extension subject to native folder API availability.


## v7.3.13 — Uniform floating trigger status borders (previous release)

Only shared floating-trigger status presentation changes. The existing per-button feedback is kept in the current page elements; no new persistent status storage, data collection, logging, external destination or permissions.

## v7.3.12 — OPE submission completion and status (previous release)

OPE no longer waits for a later acknowledgement after observing a post-click submission transition. Local bookkeeping remains separate from UI completion. No new data collection, storage, destination or permissions. UI evidence does not certify server receipt.

## v7.3.11 — OPE five-second Send retry (previous release)

OPE may retry the normal Send control every five seconds; text and ZIP are staged once. No new destination, permission, content logging or storage. Stops on submission transition/evidence or 120-second deadline. UI evidence does not certify server receipt.

## v7.3.10 — OPE upload readiness (previous release)

Only OPE pre-Send UI readiness checks changed. No new data source, storage, permissions, external destination or content logging. The phase logs contain readiness states, not the rule text or ZIP contents.

## v7.3.9 — OPE + latest local ZIP (previous release)

An explicit OPE click now reads the newest matching complete ZIP from the selected local root and attaches it to the current ChatGPT message. The entire archive, including any private files or confidential material it contains, is transferred to ChatGPT through its normal upload UI. No extraction, GitHub upload, additional external destination, archive persistence in extension storage or new permission is introduced. Use OPE only when the selected archive is authorized for this conversation. Failed uploads may leave a staged attachment; nothing is automatically removed or resent. S, CTX and SCR retain their existing behavior.

## v7.3.8 — Dedicated floating OPE (previous release)

OPE reads only the canonical public Operator rule from the existing configured Local/Remote source. No additional permissions, external destinations or private-file access are introduced. Only the Operator submitted-state record is replaced; unrelated records and grouped selection preferences are preserved. OPE stores its own position locally.

## v7.3.7 — Family-scoped grouped S preamble (previous release)

Only the model-facing S instruction changes: it asks for family-scoped replacement, preservation of other rules and conditional overlay application rather than a global reset. Existing data sources, permissions, clipboard handling and submission bookkeeping are unchanged. No model activation or deletion guarantee is implied.

## v7.3.6 — Dedicated floating CTX and SCR (previous release)

Dedicated CTX and SCR clicks read only the named public SOLOLAST file from the configured Local/Remote source. No private files or other families are included. Each explicitly requested family-only replacement preserves unrelated submitted-state records. Other than position preferences, no new storage or permissions are introduced. Existing clipboard, temporary debugger and user-triggered Send behavior remains unchanged.

## v7.3.5 — SPA-safe Button Injection (previous release)

Select rules once, hide the main panel and click green S in each current chat. The sender document and live route are checked instead of comparing the original sender URL with the current SPA URL. A stable empty editor is acquired with bounded pre-key focus recovery. No automatic paste or Send retry after a key attempt; no background-tab injection. The clipboard and temporary debugger permissions/notification remain unchanged. Live Brave/ChatGPT acceptance is required.

## v7.3.4 — Generic UI v7.0.3 (UI baseline)

- The original Generic UI archive is embedded byte-for-byte at `ui/NoXoZ_GENERIC_UI_v7.0.3.zip`; all three runtime modules and its specification/README are extracted unchanged. `solo-ui-config.js` and the SOLO content script implement the host integration.
- Four display modes; toolbar Hide/Show remembers the mode and geometry. First opening is MINI; idle refresh restores a visible panel only with VIS ON. VIS is OFF by default. Reload X retains its one-shot restoration. Session state is tab-specific; geometry and preferences remain in extension local storage.
- Generic headers, VIS, navigation, support, eight resize grips, independent panes and persistent Developer splitter. Developer Clear/Copy/Export Log and Target Folder Pick/Clear operate on host data. Clear forgets the stored folder handle/snapshot only, not filesystem contents.
- The independent green S, V7.3.3 grouped native paste/Send, CI and browser permissions are unchanged. No multi-page background injection job exists; navigation guards remain active. Browser acceptance remains to be tested.
- This current UI section supersedes earlier UI descriptions; all historical release documentation is retained.



# Privacy and data handling

> V7.3.4 injection behavior (unchanged from V7.3.3): configure Public (Local or Remote) and Private (live local) in Button Injection, then click the green S. One reset prefix, one grouped native plain-text paste, one Send. Manual Injection and standalone Modes are retired. Completion is the single Send click, without delivery confirmation. Earlier workflow descriptions are historical; see the V7.3.3 section.


## v7.0.0 — Selective SOLO Context Reset (current)

Every explicit green S click with a non-empty selection sends one selective logical RESET + LOAD request in the current chat. The model is asked to deactivate all earlier user-loaded SOLO Public (Local and Remote), Private rules and Modes, including untracked versions and unselected families, before loading only the current local Button Injection selection. No old SOLO version may be used as a fallback if loading fails. All non-SOLO conversation and project context, validated decisions, files, memory, other-chat context and account Custom Instructions must be preserved; higher-priority instructions remain authoritative. This is not physical context deletion and does not free context capacity. The extension never deletes chat history or changes account settings as part of Button Injection.

After positive delivery confirmation, the per-chat requested-state record replaces all previous SOLO selections (including clearing Remote and empty categories); this is not proof of functional reset or activation. Manual selections, Button Injection preferences, UI geometry, existing delivery checks, attachment limits and Manual Apply remain unchanged. An empty selection still sends nothing. A failed or unconfirmed delivery does not update the record and is never automatically retried. Existing V6.0.5 complete-reading requirements remain in force, subject to the new selective reset semantics. Live ChatGPT validation is required.

> **Current v6.0.4 behavior:** Button Injection replaces Auto Inject. Existing stored selections are retained. No automatic injection on new chats, startup, refresh or navigation. Only the floating green S triggers the selected batch; Manual Apply remains independent. Earlier automatic-injection descriptions are historical and superseded.

## v6.0.0 — Historical local and automatic behavior (v6.0.0)

Auto Inject is opt-in per file/category and initially off. Public, Private and Modes selections are stored as local filenames, not private content. The extension keeps the read-only directory handle in extension IndexedDB. Private listing opens only matching direct `.private/` files for metadata; selected private contents are read transiently for Apply/Auto Inject and attached to ChatGPT. They are not written to extension storage or included in the public release. The user's selection authorizes transmission to ChatGPT (including private files); ChatGPT's own retention and account settings apply. A different repository clears automatic preferences. Existing public/mode snapshots may contain selected public/mode text locally, but snapshots are never used for Auto Inject or repeated RELOAD. No remote private access or new external endpoints. Public Remote and account CI retain the existing GitHub read-only operations and account CI session behavior. Historical v5 statements below that say Private is reserved or no automatic action occurs are superseded by this section.

## Previous release reference (v5.x)

The remaining sections retain historical descriptions; the current release section above takes precedence.

NoXoZ SOLO Control Center is currently a personal-use extension with no telemetry.

## GitHub

- GitHub access is read-only HTTPS GET against the public `bdelnoz/regles_contextualisation` repository.
- Account Custom Instructions and public rule discovery use GitHub APIs to resolve current public objects/commits instead of trusting a stale cached RAW alias.
- No pushes, commits, merges, issues, deletes or other GitHub writes are performed.
- No `.private/` file, local repository path, ChatGPT token, cookie or account identifier is sent to GitHub.

## ChatGPT account Custom Instructions

- Account changes occur only after explicit user actions.
- The extension uses the active ChatGPT session; credentials are not hard-coded.
- A runtime session token may be used transiently by the compatibility path but is never stored, logged, exported or sent to GitHub.
- Custom Instructions text is not added to DEBUG logs.

## Public SOLO state synchronization

- The extension discovers and validates selected public rules from GitHub.
- Apply sends a user-visible request into the current ChatGPT conversation containing public rule metadata and immutable public GitHub source links for rules that need loading.
- Deselected rules are named in the current-chat request so ChatGPT is explicitly instructed to stop applying them for future replies.
- Functional unload does not erase or alter historical messages.
- An existing unsent ChatGPT draft is never overwritten.

## Local storage and logs

- `chrome.storage.local` stores non-sensitive UI geometry/mode, a short-lived Reload X one-shot restore marker, and the filenames of public SOLO rules last applied through the extension for a given ChatGPT conversation path.
- No public rule file body is persisted as active-state data.
- Developer logs are memory-only and active only in Maxi Developer. They are exported only when **Copy Log** or **Save Log** is explicitly used.
- The selected local repository directory handle is persisted in IndexedDB; no native full path is available to store.
- No persistent audit trail exists in V4.0.0.


## Local repository access

- The local repository is accessed only after an explicit **Select Local Repository Folder** action.
- The extension requests read access only. It does not modify, create, rename or delete local repository files.
- A `FileSystemDirectoryHandle` is stored in browser IndexedDB so the selected repository can be reused.
- Chromium does not expose the full native filesystem path through this API; the extension displays only the selected root directory name.
- Local public-rule listing reads only root files whose names begin with `_RULES_SOLOLAST_`.
- Local file bodies are used only in memory for version detection in V4.0.0 and are not sent to GitHub or ChatGPT by the local-list feature.
- Browser permission can return to `prompt` after a restart; any permission re-request occurs only from an explicit user action.

## External links

- GitHub SOLO opens the public rules repository.
- Support/Donate opens the existing Stripe donation page.

## V4.0.1 extension-origin local repository access

The selected directory handle is kept inside extension-origin IndexedDB. The extension background service worker reads root-level public SOLO filenames and file content for local version detection. Only filenames and metadata return to the ChatGPT content script. No local source contents are uploaded by the local listing workflow. The `webkitdirectory` fallback stores a metadata-only snapshot locally if native directory handles are unsupported.


## V4.0.2 local picker privacy behavior

The directory drag-and-drop fallback enumerates only the selected root's immediate entries and only opens files with names beginning `_RULES_SOLOLAST_`. It never recursively walks `.private` or `.git`, never uploads local files, and retains only filenames, metadata and detected versions in local extension storage. A snapshot is not a persistent directory permission.

## Local file attachments (v4.0.3)

Only public root-level rules explicitly selected in the local list are read for Apply and attached to the current signed-in ChatGPT conversation. This sends the selected content to ChatGPT as the user requested, but never to GitHub. Local directory selection remains read-only; `.private/` content is never enumerated. The extension does not upload other repository files.

## V5.0.0 remote attachment privacy

On a user click, Remote Download and Apply downloads only the selected public `_RULES_SOLOLAST_*` .md files from public GitHub via HTTPS GET, then uploads those public file bytes to the active ChatGPT conversation as attachments. No private local files, arbitrary repository subdirectories, tokens or session cookies are sent to GitHub. Local selected rules remain subject to explicit local Apply; Private tab is disabled/reserved and never accesses `.private/`.

## v5.0.1 — Local draft handling

- When requested, the extension appends SOLO application instructions to the current ChatGPT message and uploads only user-selected public SOLO `.md` files.
- It does not transmit the existing draft to any separate external endpoint, does not store draft contents in extension storage, and does not interrupt an active recording.
- Window position/size and rule-set filenames (not draft contents) remain in local browser storage.


## v6.0.4 — Floating trigger

The floating button stores only its screen position in extension local storage. It explicitly applies the existing local Button Injection preferences to the current ChatGPT conversation. No additional remote endpoint, browser permission or private content storage is introduced.

As of v6.0.4, selecting files does not authorize automatic transmission. Only clicking the green S or a manual Apply sends selected files. New-chat detection and automatic injection have been removed.

## V7.2.3 diagnostics

Developer-only in-memory logs include conversation route, request ID, selected filenames, versions, sizes, UTF-8 hashes, prompt length, phase timings and parsed status codes. Per-chat last-report metadata records the request ID, status and file results, not rule text or free-form model notes. No new permissions or remote service. Review metadata before sharing logs.

## V7.2.4 diagnostics preference

Advanced grouped logging is opt-in (OFF by default). Only the boolean preference is newly persisted. OFF prevents new advanced trace entries; prior in-memory log entries remain available until the session resets. Standard Developer logs and existing per-chat report metadata are unchanged.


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

## v7.6.16 — Attachments and CI

Attach! explicitly uploads selected Markdown to ChatGPT. CI previews and decryption remain in memory; applying a CI sends its text to the signed-in ChatGPT account.


## v7.6.17 — Dot and Developer Mode

Developer logs remain in extension session storage per tab and are not transmitted by the logging panel. Export Log saves a local copy on request. Attachments and prompts are sent to ChatGPT only through the selected injection workflow.


## v7.6.18 — Developer Mode and Send

Developer log buttons remain local controls. Export Log saves a copy only when requested. Target Folder controls have been removed from the Developer pane.
