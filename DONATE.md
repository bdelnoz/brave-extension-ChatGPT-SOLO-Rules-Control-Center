<!--
################################################################################
# DOCUMENT INFORMATION

################################################################################
# Document Name     : DONATE.md
# Document Path     : /DONATE.md
# Project           : NoXoZ SOLO Control Center
# Author            : Bruno DELNOZ / NoXoZ.be
# Email             : bruno.delnoz@protonmail.com
# Version           : V7.6.18
# Date              : 2026-12-29 13:01:35 +0100
# Short Description : Support link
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
#                     V4.0.0 (2026-10-14) - Synchronize release metadata with V4.0.0.
#                     V3.0.0 (2026-10-11) - Synchronize release metadata with V3.0.0.
#                     V2.0.2 (2026-10-11) - Selected-rule blue state and compact one-line metadata.
#                     V2.0.1 (2026-10-11) - Authoritative public SOLO version detection.
#                     V2.0.0 (2026-10-11) - Dynamic public SOLO discovery and Apply.
#                     V1.0.7 (2026-10-11) - Stable account Custom Instructions baseline.
################################################################################
-->

# Support NoXoZ SOLO Control Center — 7.6.15

The extension retains its existing support link in the interface. Support is optional and has no effect on rule access, password handling or injection. Refer to README.md for the current release and PRIVACY.md for data handling.

---

# Historical release notes

The following sections preserve earlier release records. Current behavior is described above.

# Support This Project

The extension keeps the same optional Stripe support link used by the reference NoXoZ extensions.

- Maxi User: Support button in the footer.
- Maxi Developer: Support button remains available with the Developer log area.
- Mini: compact Support button at the bottom.

The donation destination is unchanged in V4.0.0. The extension does not process or store payment information.


## v7.6.2 — Repository layout migration (2026-12-09 18:56:56 +0100)

The current repository layout is authoritative for v7.6.2 and supersedes older path references below.

- Public rules and mode aliases remain directly in `SOLOLAST/`, locally and on GitHub. CI is explicitly excluded from Public discovery, public rule download, Button Injection and local picker/snapshot rule discovery; it remains accessible through the dedicated CI workflow only.
- Private rules are read directly from `SOLO_rules_private/` with live local read access. No remote private access, recursive traversal, or automatic transmission.
- Local CI reads `SOLOLAST/_RULES_SOLOLAST_CUSTOM_INSTRUCTIONS.md`. Remote CI uses the same path in the GitHub Contents API and RAW/Blob links; the obsolete root fallback is removed. Fresh preview and pre-Apply verification remain unchanged.
- Do not discover duplicate versioned files under `SOLO_rules_main/`, `SOLO_rules_sub/`, `SOLO_rules_custom-instructions/`, or historical directories. S, CTX, SCR, OPE, RA, DOC and both comparison workflows keep their source selection and alias resolution behavior. OPE continues to attach the latest matching ZIP from the live local repository root.
- Preserve stored selections, existing security boundaries, all permissions and Generic UI v7.0.3. No GitHub mutations.

## v7.6.1 — Numbered SOLOLAST aliases (2026-12-09 03:20:18 +0100)

Resolve numbered RA/DOC aliases dynamically in SOLOLAST, exclude generic document mode, preserve selections across renumbering. RA targets READ_ALOUD; DOC targets DOCUMENT_CREATION_PDF_DOCX_MD and never DOCUMENT_CREATION_GENERIC. The optional numeric prefix is not a version. Local and GitHub use the same aliases and no root fallback. Existing unnumbered selections resolve uniquely to their current alias; ambiguities fail closed.

## v7.6.0

Enable GitHub Remote modes, independent source selection, live mode comparison and source-aware RA/DOC.

## Release v7.6.16

This release includes attachment injection and versioned Custom Instructions management.


## v7.6.17 — Dot and Developer Mode

Support links and behavior remain unchanged.


## v7.6.18 — Developer Mode and Send

Support behavior remains unchanged.
