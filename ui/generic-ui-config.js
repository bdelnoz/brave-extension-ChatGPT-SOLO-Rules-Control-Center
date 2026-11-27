/*
 * NoXoZ Generic UI - generic-ui-config.js
 * Reusable browser-extension UI shell configuration.
 * NoXoZ SOLO Control Center integration: v5.0.3
 */
(function initNoXoZGenericUIConfig(global) {
  'use strict';
  global.NoXoZGenericUIConfig = Object.freeze({
    storageNamespace: 'noxoz.generic-ui.solo-control-center',
    defaultOpenMode: 'mini',
    safeMargin: 8,
    modes: Object.freeze({
      button: Object.freeze({ resizable: false }),
      mini: Object.freeze({ resizable: true, minWidth: 24, minHeight: 24 }),
      maxiUser: Object.freeze({ resizable: true, defaultWidth: 261, minWidth: 24, minHeight: 24 }),
      maxiDev: Object.freeze({ resizable: true, defaultWidth: 261, minWidth: 24, minHeight: 24 })
    })
  });
}(window));
