<!--
Document Name: SECURITY.md
Project: NoXoZ SOLO Control Center
Version: 7.6.18
Date: 2026-12-29 13:01:35 +0100
-->

# Security — NoXoZ SOLO Control Center 7.6.18

## Protected Markdown

The extension reads a single Markdown entry from a WinZip AES-256 ZIP. The reader supports AE-1 and AE-2, Store and Deflate, with bounded archive and output sizes. It derives keys using PBKDF2-HMAC-SHA1 and verifies the password verifier and HMAC-SHA1 authentication code before decrypting. AE-1 also checks the CRC. Unsupported or damaged archives are rejected. An authentication failure can indicate an incorrect password or damaged data.

## Password lifecycle

Set Password opens an extension-origin dialog with masked input. The password is sent to the originating ChatGPT tab document and held temporarily in its isolated content script. The background worker receives it for protected operations. It is not saved in local or session storage and is not intentionally logged. One password is shared across protected SOLO files for that tab document.

Clearing or changing the password resets protected statuses and decrypted previews. Page hide or refresh, tab or browser close, and extension reload end the session. Enter the password again when needed. JavaScript strings and browser internals cannot be securely erased on demand. Byte buffers are cleared where practical, and garbage collection controls remaining copies. A compromised browser or machine can expose memory.

## Status and disclosure

The password button is blue with white text when empty or set, and red with white text after a ZIP authentication or format failure. Protected files show red while locked and green after successful decryption. Check both the password and archive if authentication fails.

Decrypted Markdown exists in memory for preview or injection. Explicit injection puts plaintext on the clipboard and into the ChatGPT composer. Sending it or applying Custom Instructions discloses it to the destination service. Clipboard history, browser extensions, operating-system tools and account settings can retain data outside the extension's control. Keep the device and browser trusted and use a strong unique password.

## Boundaries

The extension performs read-only repository access. GitHub authentication is not used to decrypt ZIPs. AES protection does not hide archive filenames or guarantee secrecy after decryption. No password recovery mechanism is provided.

## Attachments and Custom Instructions

Attach! uploads decrypted Markdown to the current ChatGPT conversation after explicit activation. The same volatile password unlocks protected CI files. Applying a selected CI updates the signed-in account after confirmation and fresh source verification. Neither passwords nor decrypted CI are stored by the extension. Uploading or applying content discloses it to ChatGPT.


## v7.6.17 — Dot and Developer Mode

Attachment sending waits for the selected files to be visible without upload progress or errors and for Send to be enabled. On timeout the draft is preserved. The ZIP password lifecycle remains unchanged. Developer logs must not include passwords or rule contents.


## v7.6.18 — Developer Mode and Send

Attachment polling stops after a manual or automatic Send click. Actual conversation changes still stop injection. The volatile password lifecycle is unchanged.
