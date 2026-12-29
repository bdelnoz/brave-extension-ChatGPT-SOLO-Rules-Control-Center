<!--
Document Name: ARCHITECTURE.md
Project: NoXoZ SOLO Control Center
Version: 7.6.18
Date: 2026-12-29 13:01:35 +0100
-->

# Architecture — NoXoZ SOLO Control Center 7.6.18

## Components

- manifest.json declares the Manifest V3 service worker, content scripts, host access and browser permissions.
- content-solo.js owns the ChatGPT panel, selection, preview, comparison presentation, per-document password state and injection coordination.
- background.js handles GitHub reads, local directory access, version comparison, CI operations and browser automation requests.
- aes-mode-zip.js performs bounded authenticated WinZip AES-256 decoding in the extension worker.
- local-repo-picker.html and local-repo-picker.js own the extension-origin directory picker and permission workflow.
- mode-password.html, mode-password.js and mode-password.css implement the masked password dialog.
- solo-style.css and solo-ui-config.js provide host styling and configuration. ui/ contains the unchanged Generic UI 7.0.3 runtime and reference ZIP.

## Data flow

1. The user selects a local repository or a remote source. Local access uses a browser-managed directory handle. Windows permission recovery is scoped to the existing Windows path.
2. The content script requests listing or content from the worker. Remote public files are read from a pinned GitHub commit; rule blob size and SHA are checked.
3. Protected files are authenticated and decrypted in memory using the tab's temporary password. The worker returns status metadata or requested plaintext. Locked files remain visible.
4. The content script displays status and coordinates explicit preview, comparison or injection. CI Apply uses the authenticated ChatGPT session after user confirmation. OPE ZIP attachment has its own path.
5. Preferences and handles may persist in extension storage or IndexedDB. Passwords are not persisted. See SECURITY.md and PRIVACY.md for boundaries.

## Platform boundary

The extension targets Chromium on Windows and Linux. Browser permission behavior depends on the browser and user grant. Generic UI 7.0.3 remains independent of host functionality.

## v7.6.16 — Attachment and CI flow

The content script stages the existing scoped prompt and Markdown files in the ChatGPT composer. The background worker discovers CI versions in the dedicated repository directory or the SOLOLAST fallback and rereads the selected source before applying it. AES authentication remains in the existing ZIP reader.


## v7.6.17 — Dot and Developer Mode

Dot routes share the guarded composer, native paste and attachment workflow. The Developer pane uses the Generic UI splitter with host styling and per-tab session log storage. DEBUG controls filter detailed messages while standard events remain available in MaxiDev.


## v7.6.18 — Developer Mode and Send

Attachment Send polling checks the host control every five seconds and observes manual clicks. The Developer header exposes compact log actions and omits Target Folder controls.
