<!--
################################################################################
# DOCUMENT INFORMATION

################################################################################
# Document Name     : PRIVACY.md
# Document Path     : /PRIVACY.md
# Project           : NoXoZ SOLO Control Center
# Author            : Bruno DELNOZ / NoXoZ.be
# Email             : bruno.delnoz@protonmail.com
# Version           : V6.0.3
# Date              : 2026-11-27
# Short Description : Privacy and data handling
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
#                     V4.0.0 (2026-10-14) - Document local repository directory-handle storage and local read-only discovery.
#                     V3.0.0 (2026-10-11) - Document desired-state rule filename storage and functional unload behavior.
#                     V2.0.2 (2026-10-11) - Selected-rule blue state and compact one-line metadata.
#                     V2.0.1 (2026-10-11) - Authoritative public SOLO version detection.
#                     V2.0.0 (2026-10-11) - Dynamic public SOLO discovery and Apply.
#                     V1.0.7 (2026-10-11) - Stable account Custom Instructions baseline.
################################################################################
-->

# Privacy and data handling

## v6.0.0 — Current local and automatic behavior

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
