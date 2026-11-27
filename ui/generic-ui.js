/*
 * NoXoZ Generic UI - generic-ui.js
 * Reusable display-state helpers. Contains no ChatGPT export logic.
 * Modes: BUTTON <-> MINI <-> MAXI USER <-> MAXI DEV.
 */
(function initNoXoZGenericUI(global) {
  'use strict';
  const cfg = global.NoXoZGenericUIConfig || { safeMargin: 8, modes: {} };
  const ORDER = Object.freeze(['button', 'mini', 'maxiUser', 'maxiDev']);

  function logicalMode(state) {
    if (state?.mode === 'button') return 'button';
    if (state?.mode === 'mini') return 'mini';
    if (state?.mode === 'maxi') return state?.dev ? 'maxiDev' : 'maxiUser';
    return 'mini';
  }

  function applyLogicalMode(state, mode) {
    if (!state || !ORDER.includes(mode)) return state;
    if (mode === 'button') { state.mode = 'button'; state.dev = false; }
    else if (mode === 'mini') { state.mode = 'mini'; state.dev = false; }
    else if (mode === 'maxiUser') { state.mode = 'maxi'; state.dev = false; }
    else if (mode === 'maxiDev') { state.mode = 'maxi'; state.dev = true; }
    return state;
  }

  function next(mode) {
    const i = ORDER.indexOf(mode);
    return i >= 0 && i < ORDER.length - 1 ? ORDER[i + 1] : null;
  }

  function previous(mode) {
    const i = ORDER.indexOf(mode);
    return i > 0 ? ORDER[i - 1] : null;
  }

  function storageKey(mode) {
    return ORDER.includes(mode) ? mode : 'mini';
  }

  function defaultSize(mode, viewportWidth, viewportHeight) {
    if (mode !== 'maxiUser' && mode !== 'maxiDev') return null;
    const spec = cfg.modes?.[mode] || {};
    const safe = Number(cfg.safeMargin || 8);
    const minWidth = Number(spec.minWidth || 248);
    const width = Math.max(minWidth, Math.min(Number(spec.defaultWidth || 274), viewportWidth - safe * 2));
    // First initialization uses all useful vertical space while staying inside viewport.
    const height = Math.max(260, viewportHeight - safe * 2);
    return { width: Math.round(width), height: Math.round(height) };
  }

  function defaultPosition(widgetWidth, widgetHeight, viewportWidth, viewportHeight) {
    const safe = Number(cfg.safeMargin || 8);
    return {
      left: safe,
      top: Math.max(safe, Math.round(viewportHeight - widgetHeight - safe))
    };
  }

  function clampPosition(pos, widgetWidth, widgetHeight, viewportWidth, viewportHeight) {
    const safe = Number(cfg.safeMargin || 8);
    const maxLeft = Math.max(safe, viewportWidth - widgetWidth - safe);
    const maxTop = Math.max(safe, viewportHeight - widgetHeight - safe);
    return {
      left: Math.max(safe, Math.min(Number(pos?.left) || safe, maxLeft)),
      top: Math.max(safe, Math.min(Number(pos?.top) || safe, maxTop))
    };
  }

  global.NoXoZGenericUI = Object.freeze({
    ORDER, logicalMode, applyLogicalMode, next, previous, storageKey,
    defaultSize, defaultPosition, clampPosition
  });
}(window));
