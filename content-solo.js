/*
################################################################################
# SCRIPT INFORMATION
################################################################################
# Script Name       : content-solo.js
# Script Path       : /content-solo.js
# Project           : NoXoZ SOLO Control Center
# Author            : Bruno DELNOZ / NoXoZ.be
# Email             : bruno.delnoz@protonmail.com
# Version           : V7.6.18
# Date              : 2026-12-29 13:01:35 +0100
# Description       : 3-mode floating UI; account CI, GitHub public SOLO state sync, plus persistent local-repository public SOLO discovery.
# Changelog         : V7.6.18 - Fix attachment Send polling and manual Send handling; compact Developer log actions and remove Target Folder from Developer Mode.
#                     V7.6.17 - Support Dot composer and attachment Send readiness; restore resizable Developer logs and DEBUG controls.
#                     V7.6.16 - Add Attach! injection and versioned Custom Instructions listing, comparison and AES-256 selection.
#                     V7.6.15 - Consolidated documentation and security architecture; blue password button.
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
#                     V6.0.4 - Add independent draggable fluorescent-S current-chat Button Injection trigger.
#                     V6.0.3 - Verify logical new-chat transitions with reused SPA composers; add waiting diagnostics.
#                     V6.0.2 - New-chat composer isolation and 20-file attachment ceiling.
#                     V6.0.1 - Restore visible rule checkboxes; no injection logic change.
#                     V6.0.0 - Local Public/Private/Modes and independent Button Injection / manual RELOAD.
#                     V5.0.3 - Align compact arrow navigation with Export reference, expose reliable Mini edge/corner resizing and correct toolbar mode transitions.
#                     V5.0.2 - Integrate supplied Generic UI shell, four display levels, per-mode geometry and Reload X state restoration.
#                     V5.0.1 - Non-destructive composer Apply; hidden-on-refresh Mini toolbar open; persisted geometry and smaller Maxi resizing.
#                     V5.0.0 - Maxi tabs Public/Private/Custom Instructions; Local/Remote selection; remote GitHub download and attachment-based Apply.
#                     V4.0.3 - Local public-rule checkboxes, Select All/Clear/Apply; selected files attached to current chat; local apply/unload state.
#                     V4.0.2 - Support safe local folder drag/drop and file snapshots; preserve existing Maxi controls.
#                     V4.0.1 - Extension-origin folder picker and IndexedDB bridge.
#                     V4.0.0 - Add persistent local repository folder selection and local public SOLO rule discovery without DNS/GitHub network dependency.
#                     V3.0.0 - Add functional rule unload/deactivation state sync, clearer Maxi labels and tighter top spacing.
#                     V2.0.2 - Add explicit selected-rule blue state and compact one-line rule metadata.
#                     V2.0.1 - Correct displayed public SOLO versions from authoritative rule metadata.
#                     V2.0.0 - Dynamic _RULES_SOLOLAST_* discovery, multi-select and current-chat Apply; Developer-only logging.
#                     V1.0.7 - Reload page after verified CI update; fetch SOLOLAST through GitHub Contents API by current blob SHA.
#                     V1.0.6 - Fix false-positive CI verification; require both server CI fields and overwrite fallback.
#                     V1.0.5 - Allow server-normalized trailing line breaks and read-back verification; fix DEBUG startup version.
#                     V1.0.4 - Surface authenticated 401 fallback results; preserve all UI.
#                     V1.0.3 - Session-authenticated CI PATCH and read-back; compact right-aligned Maxi modes.
#                     V1.0.2 - Always use latest SOLOLAST, Export-aligned reload, ephemeral DEBUG, chevron window toggle.
#                     V1.0.1 - Fix toolbar toggle and invalidated contexts, expose fresh CI version, DEBUG log controls and full Reload Ext.
#                     V1.0.0 - First clean personal-use POC.
################################################################################
*/
(() => {
  'use strict';
  if (window.__NOXOZ_SOLO_V600__) return;
  window.__NOXOZ_SOLO_V600__ = true;

  const VERSION = '7.6.18';
  const REPO_URL = 'https://github.com/bdelnoz/regles_contextualisation';
  const DONATE_URL = 'https://donate.stripe.com/6oUdRbfsifpQ8DzbbWfQI00';
  const RAW_URL = 'https://github.com/bdelnoz/regles_contextualisation/blob/main/SOLOLAST/_RULES_SOLOLAST_CUSTOM_INSTRUCTIONS.md';
  const PUBLIC_RULE_PREFIX = '_RULES_SOLOLAST_';
  const CI_ALIAS_NAME = '_RULES_SOLOLAST_CUSTOM_INSTRUCTIONS.md';
  const STORAGE_KEY = 'noxoz_solo_control_center_v103_ui'; // Keep validated geometry across upgrades.
  const ACTIVE_RULES_KEY_PREFIX = 'noxoz_solo_active_public_rules_v300:';
  const ACTIVE_LOCAL_RULES_KEY_PREFIX = 'noxoz_solo_active_local_rules_v403:';
  const ROOT_ID = 'noxoz-solo-rc-root';
  const generic = window.NoXoZGenericUI;
  const genericConfig = window.NoXoZGenericUIConfig;
  if (!generic || !genericConfig) throw new Error('NoXoZ Generic UI modules were not loaded.');
  const VIEWPORT_MARGIN = Number(genericConfig.safeMargin) || 8;
  const MODES = generic.ORDER;
  const DEFAULTS = {
    displayMode: 'mini', view:'user', size:'mini', collapsed:false, alwaysVisible:false, developerSplit:0.55,
    mainTab:'public', publicSource:'local', modesSource:'local', ciSource:'local',
    geometry: {
      button: {x:null,y:null,w:80,h:34},
      mini: {x:null,y:null,w:126,h:null},
      maxiUser: {x:null,y:null,w:261,h:null},
      maxiDev: {x:null,y:null,w:261,h:null}
    }
  };
  const ui = structuredClone(DEFAULTS);
  let panelVisible = false;
  const events = []; // Per-tab browser session; survives page reload, not extension/browser restart.
  let logWrites=Promise.resolve(), logRestored=false;
  async function restoreLogs(){
    try{
      const result=await messageAsync({type:'SOLO_LOG_GET'});
      if(!result?.ok||!Array.isArray(result.lines))throw new Error(result?.error||'Invalid log history.');
      events.unshift(...result.lines.filter(l=>typeof l==='string'));
      if(events.length>500)events.splice(0,events.length-500);
    }catch(e){console.warn('[SOLO DEBUG] Log restore failed:',e.message);}
    finally{logRestored=true;}
  }
  function persistLogs(){
    if(!logRestored)return Promise.resolve(false);
    const lines=events.slice();
    logWrites=logWrites.catch(()=>false).then(async()=>{
      const result=await messageAsync({type:'SOLO_LOG_SET',lines});
      if(!result?.ok)throw new Error(result?.error||'Log save not acknowledged.');
      return true;
    }).catch(e=>{console.warn('[SOLO DEBUG] Log persistence failed:',e.message);return false;});
    return logWrites;
  }
  const ci = {items:[],selected:null,comparison:[],listSource:null,generation:0,text: null, url: RAW_URL, fetchedAt: null, busy: false, sourceVersion: null, cacheAge: null};
  const publicRules = {items: [], active: new Set(), activeContextKey: null, busy: false, listedAt: null, commitSha: null};
  const remotePreview = {items: [], busy: false};
  const comparison={busy:false,rows:[],generation:0}, modeComparison={busy:false,rows:[],generation:0};
  const remoteModes={items:[],busy:false,listedAt:null,commitSha:null};
  const modePreview={items:[],busy:false};
  const localRepo = {handle: null, name: null, permission: 'unknown', items: [], active:new Set(), activeContextKey:null, busy: false, listedAt: null};
  const LOCAL_GROUPS = ['public','private','modes'];
  const MODE_NAME = /^_RULES_SOLOLAST_(?:CONTEXTUALISATION|SCRIPTING|RULESOPERATOR)_MODE_[A-Z0-9_]+\.md(?:\.zip)?$/;
  const isProtectedMode=name=>typeof name==='string'&&/^_RULES_(?:SOLOLAST_|PRIVATE_|SOLO\d+_CUSTOM_INSTRUCTIONS)[^/\\]*\.md\.zip$/i.test(name);
  const modeMarkdownName=name=>isProtectedMode(name)?name.slice(0,-4):name;
  let modePassword=''; // Only this isolated content-script document; never storage.
  let passwordEpoch=0, passwordFailed=false;
  function clearModeSecrets(password=''){
    modePassword=password;passwordFailed=false;passwordEpoch++;
    modePreview.items=[];remotePreview.items=[];if(ci.protected){ci.text=null;ci.protected=false;ci.selected=null;}ci.items=[];ci.comparison=[];ci.listSource=null;modeComparison.generation++;modeComparison.rows=[];modeComparison.busy=false;
    for(const group of [localGroups.public,localGroups.private,localGroups.modes,publicRules,remoteModes])group.items=group.items.map(r=>isProtectedMode(r.name)?{...r,decrypted:false,version:null,error:password?'List again to unlock.':'Password required. Use Set Password.'}:r);
  }
  window.addEventListener('pagehide',()=>{clearModeSecrets();render();});
  function protectedDot(parent,decrypted=false){
    const dot=el('span','solo-protected-dot',null,parent);
    dot.dataset.state=decrypted?'unlocked':'locked';
    dot.title=decrypted?'AES-256 ZIP decrypted':'AES-256 ZIP locked';
    dot.setAttribute('aria-label',dot.title);
  }
  async function openModePassword(){
    try{const reply=await messageAsync({type:'SOLO_OPEN_MODE_PASSWORD'});if(!reply?.ok)throw new Error('Could not open password dialog.');}
    catch(e){status(e.message,'error');}
  }
  const READ_ALOUD_MODE_NAME = /^_RULES_SOLOLAST_CONTEXTUALISATION_MODE_(?:\d+_)?READ_ALOUD\.md$/;
  const DOCUMENT_MODE_NAME = /^_RULES_SOLOLAST_CONTEXTUALISATION_MODE_(?:\d+_)?(?:(?:(?:CREATION|PRODUCTION|GENERATION)_(?:DE_|DES_)?)?(?:DOCUMENTS?|DOCUMENTAIRE|DOCUMENTATION|BUREAUTIQUE)(?:_(?:CREATION|PRODUCTION|GENERATION|PDF|MARKDOWN|DOCX|WORD|MD|ET|AND|DE|DES|FORMATS?|BUREAUTIQUES?))*|DOCUMENT_CREATION_PDF_DOCX_MD|CREATION_(?:PDF|MARKDOWN|DOCX|WORD)(?:_(?:PDF|MARKDOWN|DOCX|WORD|MD|ET|AND))*)\.md$/;
  function publicSelectionName(name,available){
    if(available.includes(name))return name;
    const matches=available.filter(n=>modeMarkdownName(n)===modeMarkdownName(name)&&(!isProtectedMode(name)||isProtectedMode(n)));
    return matches.length===1?matches[0]:name;
  }
  const modeAliasIdentity=name=>MODE_NAME.test(modeMarkdownName(name))?modeMarkdownName(name).replace(/_MODE_\d+_/,'_MODE_'):null;
  const dedicatedModeMatches=(family,name)=>(family==='RA'?READ_ALOUD_MODE_NAME:DOCUMENT_MODE_NAME).test(modeMarkdownName(name));
  function modeSelectionName(name,available){
    if(available.includes(name))return name;
    const candidates=available.filter(candidate=>modeAliasIdentity(candidate)===modeAliasIdentity(name)&&(!isProtectedMode(name)||isProtectedMode(candidate)));
    return candidates.length===1?candidates[0]:name;
  }
  const localGroups = {public:localRepo,private:{items:[],active:new Set(),busy:false},modes:{items:[],active:new Set(),busy:false}};
  const MAX_RULE_SELECTION=20;
  const autoCount=config=>LOCAL_GROUPS.reduce((n,c)=>n+config[c].length,0);
  const AUTO_KEY='noxoz_solo_auto_inject_v600';
  const FLOAT_ID='noxoz-solo-inject-floating';
  const FLOAT_POS_KEY='noxoz.solo.floatingInject.position.v1';
  let floatingButton, floatingNotice, floatingPosition, floatingNoticeTimer;
  let floatingRunning=false;
  let attachEnabled=false; // Per-document preference; no attachment or secret is persisted.
  // Dedicated buttons share the same injection lock; their positions are independent of S.
  const FAMILY_INJECTION=Object.freeze({
    CTX:Object.freeze({name:'_RULES_SOLOLAST_CONTEXTUALISATION.md',prefix:'Deactivate and replace all SOLO Contextualization rules currently active in this chat with the rules below, without modifying any other SOLO rule families.'}),
    SCR:Object.freeze({name:'_RULES_SOLOLAST_SCRIPTING.md',prefix:'Deactivate and replace all SOLO Scripting rules currently active in this chat with the rules below, without modifying any other SOLO rule families.'}),
    OPE:Object.freeze({name:'_RULES_SOLOLAST_RULESOPERATOR.md',prefix:'Deactivate and replace all SOLO Operator rules currently active in this chat with the rules below, without modifying any other SOLO rule families.'}),
    RA:Object.freeze({category:'modes',prefix:'Deactivate and replace exclusively the previous versions of the SOLO Read Aloud mode with the rules below. Activate this mode alongside the already active families and other modes, without modifying their versions or activation states.'}),
    DOC:Object.freeze({category:'modes',prefix:'Deactivate and replace exclusively the previous versions of the SOLO PDF, Markdown and DOCX Document Creation mode with the rules below. Activate this mode alongside the already active families and other modes, without modifying their versions or activation states.'})
  });
  const familyButtons=new Map(),familyPositions=new Map();
  let floatingNoticeAnchor=null;
  const familyPositionKey=family=>`noxoz.solo.floatingInject.${family}.position.v1`;
  const CATEGORY_ACTIVE_KEY='noxoz_solo_category_active_v600:';
  const PUBLIC_AUTO_NAMES=['_RULES_SOLOLAST_CONTEXTUALISATION.md','_RULES_SOLOLAST_SCRIPTING.md','_RULES_SOLOLAST_RULESOPERATOR.md'];
  let autoConfig={public:[],private:[],modes:[],publicSource:'local',modesSource:'local'};
  let injectionBusy=false, autoSaving=false, categoryContext=null;
  let statusText = 'Ready';
  let statusKind = 'ready';
  let root, content, statusArea, logOutput;
  let writingLayout = false;

  const clamp = (v, min, max) => Math.max(min, Math.min(v, max));
  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
  const stamp = () => new Date().toLocaleTimeString('en-GB', {hour12:false});
  const isMini = () => ui.displayMode === 'mini';
  const isButton = () => ui.displayMode === 'button';
  const isDev = () => ui.displayMode === 'maxiDev';
  const isMaxi = () => ui.displayMode === 'maxiUser' || ui.displayMode === 'maxiDev';
  const geo = () => ui.geometry[generic.storageKey(ui.displayMode)];
  const debugActive = () => isDev();
  // Global Developer DEBUG filter. Standard logs remain timestamped in both states.
  // New key: the former advanced-only setting cannot silently enable global DEBUG.
  const ADVANCED_LOG_KEY = 'noxoz_solo_debug_logging_v1';
  let advancedLogging = false;
  const advancedDebugActive = () => debugActive() && advancedLogging;
  async function loadAdvancedLogging() {
    try { advancedLogging = (await chrome.storage.local.get(ADVANCED_LOG_KEY))[ADVANCED_LOG_KEY] === true; }
    catch (e) { advancedLogging = false; line(`DEBUG preference unavailable: ${e.message}`, 'WARN'); }
  }
  function refreshDebugButtons(){
    root?.querySelectorAll('[data-solo-debug-value]').forEach(button=>{
      const active=button.dataset.soloDebugValue===(advancedLogging?'on':'off');
      button.setAttribute('aria-pressed',String(active));
      button.classList.toggle('is-active',active);
    });
  }
  function renderAdvancedLogging(parent) {
    const group=el('div','solo-advanced-log-setting',null,parent);
    el('span','','DEBUG',group);
    for(const value of ['on','off']){
      const button=el('button','solo-debug-toggle',value.toUpperCase(),group);
      button.type='button';button.dataset.soloDebugValue=value;
      button.addEventListener('click',async event=>{
        event.stopPropagation();
        const previous=advancedLogging,requested=value==='on';
        advancedLogging=requested;refreshDebugButtons();
        try{await chrome.storage.local.set({[ADVANCED_LOG_KEY]:requested});line(`DEBUG ${requested?'ON':'OFF'}.`,'INFO');}
        catch(e){advancedLogging=previous;refreshDebugButtons();line(`Could not save DEBUG preference: ${e.message}`,'WARN');}
      });
    }
    refreshDebugButtons();
    group.querySelectorAll('[data-solo-debug-value]').forEach(button=>{
      const active=button.dataset.soloDebugValue===(advancedLogging?'on':'off');
      button.setAttribute('aria-pressed',String(active));button.classList.toggle('is-active',active);
    });
  }
  const line = (message, severity = 'INFO') => {
    // Developer diagnostics exist only while Maxi Developer is active.
    // User and Mini modes do not silently accumulate a hidden DEBUG history.
    if (!debugActive()) return;
    // DEBUG OFF filters only newly emitted DEBUG entries; keep previous history.
    if (severity === 'DEBUG' && !advancedLogging) return;
    const formatted = `${stamp()} [${severity === 'WARN' ? 'WARNING' : severity}] ${message}`;
    events.push(formatted);
    while(events.length>500||events.join('\n').length>250000)events.shift();
    void persistLogs();
    if (severity === 'ERROR') console.error('[SOLO DEBUG]', formatted);
    else if (severity === 'WARN') console.warn('[SOLO DEBUG]', formatted);
    else console.debug('[SOLO DEBUG]', formatted);
    if (logOutput) {logOutput.textContent = events.join('\n'); logOutput.scrollTop = logOutput.scrollHeight;}
  };
  const status = (text, kind = 'ready') => {
    statusText = text;
    statusKind = kind;
    if (statusArea) { statusArea.textContent = `Status: ${text}`; statusArea.dataset.kind = kind; }
    line(text, kind === 'error' ? 'ERROR' : kind === 'warning' ? 'WARN' : 'STATUS');
  };
  const el = (tag, cls, text, parent) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    if (parent) parent.appendChild(n);
    return n;
  };
  const btn = (label, title, callback, parent, cls = '') => {
    const b = el('button', `solo-btn ${cls}`, label, parent);
    b.type = 'button';
    b.title = title || label;
    b.addEventListener('click', event => {event.stopPropagation(); callback(event);});
    b.addEventListener('pointerdown', event => event.stopPropagation());
    return b;
  };
  const linkButton = (label, title, url, parent, cls='') => {
    const a = el('a', `solo-btn solo-link ${cls}`, label, parent);
    a.title = title;
    a.href = url;
    a.rel = 'noopener noreferrer';
    a.target = '_blank';
    a.addEventListener('pointerdown', ev => ev.stopPropagation());
    return a;
  };
  // Save the complete UI shell atomically; the namespace belongs exclusively to SOLO.
  const saveLayout = async () => {
    try {
      await chrome.storage.local.set({[STORAGE_KEY]: {
        displayMode:ui.displayMode,view:ui.view,size:ui.size,
        mainTab:ui.mainTab,publicSource:ui.publicSource,ciSource:ui.ciSource,
        geometry:structuredClone(ui.geometry), alwaysVisible:ui.alwaysVisible, developerSplit:ui.developerSplit
      }});
      await messageAsync({type:'SOLO_UI_TAB_SET',mode:ui.displayMode,visible:panelVisible});
    } catch (e) { line(`Could not persist layout: ${e.message}`, 'WARN'); }
  };
  const geometryValid = (incoming, dest) => {
    if (!incoming || typeof incoming !== 'object') return;
    for (const field of ['x','y','w','h']) {
      if (Number.isFinite(incoming[field])) dest[field] = incoming[field];
    }
  };
  const loadLayout = async () => {
    try {
      const data = (await chrome.storage.local.get(STORAGE_KEY))[STORAGE_KEY];
      if (!data || typeof data !== 'object') return;
      if (['public','private','modes','ci'].includes(data.mainTab)) ui.mainTab = data.mainTab;
      if (['local','remote'].includes(data.publicSource)) ui.publicSource = data.publicSource;
      if (['local','remote'].includes(data.ciSource)) ui.ciSource=data.ciSource;
      if (data.geometry) {
        for (const mode of MODES) geometryValid(data.geometry[mode],ui.geometry[mode]);
      } else {
        // Migrate pre-v5.0.2 saved positions, without sharing User and Developer afterwards.
        geometryValid(data.mini,ui.geometry.mini);
        geometryValid(data.user,ui.geometry.maxiUser);
        geometryValid(data.developer,ui.geometry.maxiDev);
      }
      if (MODES.includes(data.displayMode)) assignMode(data.displayMode);
      ui.alwaysVisible=data.alwaysVisible===true;
      if(typeof data.developerSplit==='number' && Number.isFinite(data.developerSplit))ui.developerSplit=clamp(data.developerSplit,0.15,0.85);
    } catch (e) {line(`Layout defaults in use: ${e.message}`, 'WARN');}
  };
  const bounds = () => ({w:Math.max(30,window.innerWidth),h:Math.max(30,window.innerHeight)});
  const minHeight = mode => Number(genericConfig.modes?.[mode]?.minHeight) || 24;
  const initializeGeometry = () => {
    const m = geo(), b = bounds(), mode = ui.displayMode;
    if (mode === 'maxiUser' || mode === 'maxiDev') {
      const d = generic.defaultSize(mode,b.w,b.h);
      if (!Number.isFinite(m.w)) m.w = d.width;
      if (!Number.isFinite(m.h)) m.h = d.height;
    }
    if (!Number.isFinite(m.x) || !Number.isFinite(m.y)) {
      if (!panelVisible) return;
      const r=root.getBoundingClientRect();
      const w = r.width || m.w || 126;
      const h = r.height || m.h || (mode==='button'?26:220);
      const position=generic.defaultPosition(w,h,b.w,b.h);
      if (!Number.isFinite(m.x)) m.x=position.left;
      if (!Number.isFinite(m.y)) m.y=position.top;
    }
  };
  const setGeometry = () => {
    if (!root) return;
    const mode=ui.displayMode,m=geo(),b=bounds();
    root.classList.toggle('solo-button',isButton());
    root.classList.toggle('solo-mini',isMini());
    root.classList.toggle('solo-developer',isDev());
    root.classList.toggle('solo-maxi',isMaxi());
    root.classList.toggle('solo-hidden',!panelVisible);
    root.classList.toggle('cgx-mode-button',isButton());
    root.classList.toggle('cgx-mode-mini',isMini());
    root.classList.toggle('cgx-mode-maxi',isMaxi());
    root.classList.toggle('cgx-dev',isDev());
    const safeW=Math.max(24,b.w-2*VIEWPORT_MARGIN),safeH=Math.max(24,b.h-2*VIEWPORT_MARGIN);
    const defaultWidth = mode==='button'?80:(mode==='mini'?126:261);
    const width=mode==='button'?Math.min(80,safeW):generic.clampSize(mode,{width:m.w??defaultWidth,height:m.h??safeH},b.w,b.h).width;
    // MINI defaults to its natural content height; after manual resize it is fixed.
    let height=null;
    if (mode==='maxiUser'||mode==='maxiDev') height=generic.clampSize(mode,{width,height:m.h??safeH},b.w,b.h).height;
    else if (mode==='mini' && Number.isFinite(m.h)) height=clamp(m.h,Math.min(minHeight(mode),safeH),safeH);
    m.w=width;
    if (height!==null) m.h=height;
    Object.assign(root.style,{width:`${width}px`,height:height===null?'auto':`${height}px`});
    // Prevent forced geometry snapshots while hidden and allow bottom-left first use.
    if (!panelVisible) {
      root.style.left=`${Number.isFinite(m.x)?m.x:VIEWPORT_MARGIN}px`;
      root.style.top=`${Number.isFinite(m.y)?m.y:VIEWPORT_MARGIN}px`;
      return;
    }
    initializeGeometry();
    const measured=root.getBoundingClientRect();
    const actualHeight=height ?? Math.min(safeH,Math.max(24,measured.height));
    const pos=generic.clampPosition({left:m.x,top:m.y},measured.width||width,actualHeight,b.w,b.h);
    m.x=pos.left;m.y=pos.top;
    Object.assign(root.style,{left:`${m.x}px`,top:`${m.y}px`});
  };
  const uiProxy = () => ({mode:ui.size,dev:isDev(),alwaysVisible:ui.alwaysVisible,visible:panelVisible});
  function assignMode(mode) {
    const proxy=uiProxy();generic.applyLogicalMode(proxy,mode);
    ui.displayMode=generic.logicalMode(proxy);ui.view=proxy.dev?'developer':'user';ui.size=proxy.mode;
  }
  const setDisplayMode = mode => {
    if (!MODES.includes(mode)||mode===ui.displayMode) return;
    assignMode(mode);line(`Display level changed to ${mode}`, 'DEBUG');render();void saveLayout();
  };
  function genericActions(event) {
    const action=event.target.closest('[data-action]')?.dataset.action;
    if (!action) return;
    event.stopPropagation();
    switch(action){
      case 'toggle-av': {const proxy=uiProxy();ui.alwaysVisible=generic.toggleVisibilityPreference(proxy);render();void saveLayout();break;}
      case 'mode-down': setDisplayMode(generic.previous(ui.displayMode));break;
      case 'mode-up': setDisplayMode(generic.next(ui.displayMode));break;
      case 'toggle-dev': setDisplayMode(isDev()?'maxiUser':'maxiDev');break;
      case 'reload': void reloadExtension();break;
      case 'pick-folder': void selectLocalRepositoryFolder();break;
      case 'clear-folder': void clearLocalRepositoryFolder();break;
      case 'clear-log': events.length=0;if(logOutput)logOutput.textContent='';void persistLogs();break;
      case 'copy-log': void copyLogs();break;
      case 'export-log': void saveLogs();break;
    }
  }
  const createTop = () => {
    if (isButton()) {
      const shell=el('div','cgx-button-shell',null,root);shell.dataset.drag='true';
      btn('S','SOLO Control Center - compact button',()=>setDisplayMode('mini'),shell,'solo-button-exp cgx-button-exp');
      shell.insertAdjacentHTML('beforeend',generic.visibilityButton(uiProxy(),'button')+'<button type="button" class="noxoz-ui-arrow" data-action="mode-up" title="Expand BUTTON to MINI">&gt;</button>');
    } else if(isMini()) {
      const head=el('div','cgx-header',null,root);head.dataset.drag='true';
      head.innerHTML='<div class="cgx-title-row"><div class="cgx-mini-title cgx-title" title="SOLO Control Center">SOLO Control</div>'+generic.visibilityButton(uiProxy(),'mini')+'</div>'+generic.navControls('mini');
    }
  };
  const statusBar = (parent, mini=false) => {
    statusArea = el('div',mini?'solo-status solo-status-mini cgx-status':'solo-status cgx-status',`Status: ${statusText}`,parent);
    statusArea.dataset.kind = statusKind;
  };
  const addDonate = parent => parent.insertAdjacentHTML('beforeend',generic.supportButton(ui.displayMode));
  const addAttribution = parent => parent.insertAdjacentHTML('beforeend',generic.miniFooter(VERSION));

  // Shared display-only formatter for local and future remote mode lists.
  // Keep the canonical alias intact for lookup, selection and injection.
  const modeDisplayName = name => MODE_NAME.test(modeMarkdownName(name))
    ? modeMarkdownName(name).replace(/^_RULES_SOLOLAST_(?:CONTEXTUALISATION|SCRIPTING|RULESOPERATOR)_/, '').replace(/\.md$/, '').replaceAll('_',' ')
    : null;
  const displayRuleName = name => modeDisplayName(name) ?? (name.startsWith(PUBLIC_RULE_PREFIX)
    ? modeMarkdownName(name).slice(PUBLIC_RULE_PREFIX.length).replace(/\.[^.]+$/u, '')
    : name);
  const humanBytes = bytes => bytes >= 1024 ? `${Math.round(bytes / 1024)} KB` : `${bytes} B`;

  let blankStateId = crypto.randomUUID();
  const statePath = () => conversationPath() || `/__solo_new__/${blankStateId}`;
  const chatContextKey = () => {
    try {
      const url = new URL(location.href);
      return `${ACTIVE_RULES_KEY_PREFIX}${url.origin}${statePath()}`;
    } catch {
      return `${ACTIVE_RULES_KEY_PREFIX}${location.origin}${statePath()}`;
    }
  };

  async function loadActiveRulesForCurrentChat() {
    const key = chatContextKey();
    try {
      const localKey = `${ACTIVE_LOCAL_RULES_KEY_PREFIX}${location.origin}${statePath()}`;
      const stored = await chrome.storage.local.get([key,localKey]);
      if(chatContextKey()!==key)return false;
      publicRules.activeContextKey=localRepo.activeContextKey=key;
      publicRules.active = new Set(Array.isArray(stored[key]) ? stored[key].filter(name => typeof name === 'string' && name.startsWith(PUBLIC_RULE_PREFIX) && name !== CI_ALIAS_NAME) : []);
      localRepo.active = new Set(Array.isArray(stored[localKey]) ? stored[localKey].filter(name => typeof name === 'string' && name.startsWith(PUBLIC_RULE_PREFIX) && name !== CI_ALIAS_NAME) : []);
      line(`Loaded public/local SOLO active state: ${publicRules.active.size}/${localRepo.active.size} rule(s).`, 'DEBUG');
    } catch (error) {
      if(chatContextKey()!==key)return false;
      publicRules.active = new Set();
      localRepo.active = new Set();
      line(`Could not load active SOLO state: ${error.message}`, 'WARN');
    }
    return chatContextKey()===key;
  }

  async function ensureActiveRulesContext() {
    const key = chatContextKey();
    if (key === publicRules.activeContextKey) return;
    if(!await loadActiveRulesForCurrentChat())return;
    await restoreLocalRepository();
    if(chatContextKey()===key)line('Chat context changed; public SOLO active-state baseline reloaded.', 'DEBUG');
  }

  // Directory handles belong to the extension origin, not ChatGPT's page origin.
  // The background script and the dedicated extension-owned picker manage
  // IndexedDB and filesystem access; this content script renders only metadata.
  async function restoreLocalRepository() {
    try {
      const result = await messageAsync({type:'SOLO_LOCAL_REPO_STATUS'});
      if (!result?.ok) throw new Error(result?.error || 'Local repository status is unavailable.');
      localRepo.name = result.name || null;
      localRepo.permission = result.permission || 'unknown';
      localRepo.handle = result.name ? {kind:'directory'} : null; // UI state only; never a real FS handle.
      if (result.name) line(`Local repository status: ${result.name}; permission=${localRepo.permission}.`, 'DEBUG');
    } catch (error) {
      localRepo.permission='unknown';
      line(`Local repository status failed: ${error.message}`, 'WARN');
    }
  }

  async function selectLocalRepositoryFolder() {
    if(folderClearing)return;
    try {
      status('Opening secure extension folder selector...','busy');
      const result = await messageAsync({type:'SOLO_OPEN_LOCAL_REPO_PICKER'});
      if (!result?.ok) throw new Error(result?.error || 'Could not open local repository folder selector.');
      status('Select your local repository in the extension folder selector.','ready');
    } catch (error) {
      status(`Local repository selection failed: ${error.message}`,'error');
    }
  }

  let folderClearing=false;
  async function clearLocalRepositoryFolder(){
    if(folderClearing||injectionBusy||floatingRunning||LOCAL_GROUPS.some(c=>localGroups[c].busy)){status('Wait until the current local operation finishes.','warning');return;}
    folderClearing=true;
    try {
      const result=await messageAsync({type:'SOLO_LOCAL_REPO_CLEAR'});
      if(!result?.ok)throw new Error(result?.error||'Could not clear repository selection.');
      localRepo.name=null;localRepo.handle=null;localRepo.permission='none';if(ci.source==='local')ci.text=null;
      for(const group of Object.values(localGroups))group.items=[];
      resetComparison();
      status('Local repository selection cleared. No source files modified.','success');render();
    }catch(error){status(`Clear repository failed: ${error.message}`,'error');}
    finally{folderClearing=false;}
  }

  function localDisplayName(name) {
    return modeDisplayName(name) ?? modeMarkdownName(name).replace(/^_RULES_SOLOLAST_|^_RULES_PRIVATE_SOLO\d+_/,'').replace(/\.md$/i,'').replaceAll('_',' ');
  }
  function sanitizeAuto(value) {
    const result={public:[],private:[],modes:[],publicSource:value?.publicSource==='remote'?'remote':'local',modesSource:value?.modesSource==='remote'?'remote':'local'};
    const valid=n=>typeof n==='string'&&(n.endsWith('.md')||isProtectedMode(n))&&!/[\\/]/.test(n)&&n.length<=180;
    for(const category of LOCAL_GROUPS) if(Array.isArray(value?.[category])) {
      result[category]=[...new Set(value[category].filter(n=>valid(n)&&(category==='modes'?MODE_NAME.test(modeMarkdownName(n)):category==='public'?n.startsWith(PUBLIC_RULE_PREFIX)&&modeMarkdownName(n)!==CI_ALIAS_NAME&&!n.includes('_MODE_'):n.startsWith('_RULES_PRIVATE_'))))];
    }
    // Migrate any selected public mode aliases into the independent Modes category.
    if(Array.isArray(value?.public))result.modes=[...new Set([...result.modes,...value.public.filter(n=>valid(n)&&MODE_NAME.test(modeMarkdownName(n)))])];
    return result;
  }
  async function loadAutoConfig() {
    autoConfig=sanitizeAuto((await chrome.storage.local.get(AUTO_KEY))[AUTO_KEY]);
    ui.publicSource=autoConfig.publicSource;ui.modesSource=autoConfig.modesSource;
  }
  async function setAutoRule(category,name,checked) {
    if(autoSaving) return;
    autoSaving=true;
    try {
      await loadAutoConfig();
      const available=category==='modes'?(autoConfig.modesSource==='remote'?remoteModes.items:localGroups.modes.items).map(r=>r.name):category==='public'?(autoConfig.publicSource==='remote'?publicRules.items:localGroups.public.items).map(r=>r.name):[];
      const next=new Set(autoConfig[category].map(n=>category==='modes'?modeSelectionName(n,available):category==='public'?publicSelectionName(n,available):n));
      if(checked) next.add(name); else next.delete(name);
      const value=sanitizeAuto({...autoConfig,[category]:[...next]});
      if(checked && autoCount(value)>MAX_RULE_SELECTION)throw new Error(`Maximum ${MAX_RULE_SELECTION} files across Public, Private and Modes. Deselect another file first.`);
      await chrome.storage.local.set({[AUTO_KEY]:value});
      autoConfig=value;
      status('Button Injection selection saved.','success');
    } catch(e) {status(`Button Injection preferences could not be saved: ${e.message}`,'error');}
    finally {autoSaving=false;render();}
  }
  function renderAutoSection(parent,category) {
    const section=el('div','solo-auto-section',null,parent);
    el('div','solo-section-label',`BUTTON INJECTION — ${category==='public'?autoConfig.publicSource.toUpperCase():category.toUpperCase()+' '+(category==='modes'?autoConfig.modesSource.toUpperCase():'LOCAL')} (${autoCount(autoConfig)}/${MAX_RULE_SELECTION})`,section);
    const items=category==='public'&&autoConfig.publicSource==='remote'?publicRules.items:category==='modes'&&autoConfig.modesSource==='remote'?remoteModes.items:localGroups[category].items;
    const selected=category==='modes'?autoConfig.modes.map(n=>modeSelectionName(n,items.map(r=>r.name))):category==='public'?autoConfig.public.map(n=>publicSelectionName(n,items.map(r=>r.name))):autoConfig[category];
    const names=category==='public'?sortPublic([...new Set([...PUBLIC_AUTO_NAMES.map(n=>publicSelectionName(n,items.map(r=>r.name))),...items.map(r=>r.name),...selected])]):[...new Set([...items.map(r=>r.name),...selected])];
    if(!names.length) el('p','solo-hint','List files from the selected source to configure Button Injection.',section);
    for(const name of names) {
      const row=el('label','solo-auto-row',null,section);
      const check=el('input','solo-rule-check',null,row);
      check.type='checkbox';check.checked=selected.includes(name);check.disabled=autoSaving;
      check.addEventListener('change',()=>void setAutoRule(category,name,check.checked));
      const text=el('span','',localDisplayName(name),row);text.title=name;
      const metadata=(category==='public'&&autoConfig.publicSource==='remote'?publicRules.items:category==='modes'&&autoConfig.modesSource==='remote'?remoteModes.items:localGroups[category].items).find(r=>r.name===name);
      if(isProtectedMode(name))protectedDot(text,metadata?.decrypted===true);
      if(metadata){const info=el('span','solo-rule-meta',`${metadata.error?'Locked':metadata.version||'unknown'} · ${humanBytes(metadata.size||0)}`,row);if(metadata.error)info.title=metadata.error;}
    }
    el('div','solo-hint','Click the floating green S to send all selected Public, Private and Modes files together: one native Ctrl+Shift+V and one Send. Public and Modes each use their selected source; Private is always local. Keep this tab focused; the clipboard is replaced. Local files require live folder access. CTX, SCR and OPE each inject only their own public family from the same Local/Remote source, independently of checkboxes. RA and DOC inject and activate their modes from the selected Modes source independently of checkboxes.',section);
  }
  async function loadCategoryActive() {
    const key=chatContextKey();
    if(categoryContext===key)return;
    const record=conversationPath()?(await chrome.storage.local.get(CATEGORY_ACTIVE_KEY+location.origin+conversationPath()))[CATEGORY_ACTIVE_KEY+location.origin+conversationPath()]:null;
    if(chatContextKey()!==key)return false; // Discard stale asynchronous state; the monitor refreshes the new chat.
    for(const category of LOCAL_GROUPS.filter(c=>c!=='public')) {
      const group=localGroups[category];group.active=new Set(Array.isArray(record?.[category])?record[category]:[]);
    }
    categoryContext=key;return true;
  }
  async function listLocalCategory(category='public') {
    const group=localGroups[category];if(group.busy||folderClearing)return;
    group.busy=true;status(`Listing local ${category} SOLO files...`,'busy');
    try {
      await loadCategoryActive();
      const result=await messageAsync({type:'SOLO_LOCAL_REPO_LIST',category});
      if(!result?.ok)throw new Error(result?.error||'Local listing failed.');
      localRepo.name=result.name||localRepo.name;localRepo.handle=localRepo.name?{kind:'directory'}:null;
      localRepo.permission=result.permission||'granted';
      group.items=result.items||[];
      group.listedAt=new Date().toISOString();
      const locked=group.items.filter(r=>r.protected&&r.error);status(locked.length?`Local ${category}: ${group.items.length} file(s). ${locked.length} protected mode(s): ${locked[0].error}`:`Local ${category}: ${group.items.length} file(s) · ${localRepo.permission==='snapshot'?'snapshot, reselect for fresh files':'live'}.`,locked.length?'warning':'success');
    } catch(e){status(`Local ${category} listing failed: ${e.message}`,'error');}
    finally{group.busy=false;render();}
  }
  function renderLocalPublicRules(parent){renderLocalCategory(parent,'public');}
  function renderLocalCategory(parent,category){
    const group=localGroups[category], label=category==='modes'?'SOLO Modes':`${category==='public'?'Public':'Private'} SOLO Rules`;
    el('div','solo-section-label',`LOCAL ${label.toUpperCase()}`,parent);
    btn('Select Local Repository Folder','Select or restore read access to the local repository root',selectLocalRepositoryFolder,parent,'solo-secondary solo-wide');
    el('div','solo-hint',localRepo.name?`Selected local repo: ${localRepo.name} · ${localRepo.permission}`:'No local repository selected yet.',parent);
    const listButton=btn(`List ${label} from Local Repo`,'Read matching files from the selected local repository',()=>void listLocalCategory(category),parent,'solo-primary solo-wide');
    listButton.disabled=group.busy;
    if(category!=='private')renderComparison(parent,category);
    if(category==='modes')renderModePreview(parent,'local');
    renderAutoSection(parent,category);
  }

  function renderPublicRules(parent) {
    el('div','solo-section-label','PUBLIC SOLO RULES',parent);
    const listButton=btn('List Public SOLO Rules from GitHub','Discover public aliases in GitHub SOLOLAST/',listPublicRules,parent,'solo-primary solo-wide');
    listButton.disabled=publicRules.busy;
    renderComparison(parent);
    const hint = el('div','solo-hint','Live GitHub Contents API · SOLOLAST/',parent);
    hint.title = REPO_URL;
    if (!publicRules.items.length) el('p','solo-hint solo-guidance','List current public SOLOLAST files to see live metadata.',parent);
    const preview=btn('Preview Selected Public Rules','Read selected public files from GitHub without injecting',previewSelectedPublicRules,parent,'solo-secondary solo-wide');
    preview.disabled=publicRules.busy||injectionBusy||!autoConfig.public.length;
    for (const rule of remotePreview.items) {
      const detail=el('details','solo-remote-rule-preview',null,parent);
      const summary=el('summary','',`${displayRuleName(rule.name)} · ${rule.version||'unknown'} · ${humanBytes(rule.size)}`,detail);if(isProtectedMode(rule.name))protectedDot(summary,rule.decrypted===true);
      el('pre','solo-rule-snippet',(rule.content||'').slice(0,1700),detail);
    }
  }
  function renderRemoteModes(parent){
    el('div','solo-section-label','REMOTE SOLO MODES',parent);
    const list=btn('List SOLO Modes from GitHub','Discover mode aliases in GitHub SOLOLAST/',listRemoteModes,parent,'solo-primary solo-wide');
    list.disabled=remoteModes.busy;
    renderComparison(parent,'modes');
    el('div','solo-hint','Live GitHub Contents API · SOLOLAST/',parent);
    renderModePreview(parent,'remote');
    renderAutoSection(parent,'modes');
  }
  function renderModePreview(parent,source){
    const preview=btn('Preview Selected Modes','Read selected modes without injecting',()=>previewSelectedModes(source),parent,'solo-secondary solo-wide');
    preview.disabled=remoteModes.busy||localGroups.modes.busy||modePreview.busy||injectionBusy||!autoConfig.modes.length;
    for(const rule of modePreview.items){
      const detail=el('details','solo-remote-rule-preview',null,parent);
      const summary=el('summary','',`${displayRuleName(rule.name)} · ${rule.version||'unknown'} · ${humanBytes(rule.size)}`,detail);if(isProtectedMode(rule.name))protectedDot(summary,rule.decrypted===true);
      el('pre','solo-rule-snippet',(rule.content||'').slice(0,1700),detail);
    }
  }
  async function listRemoteModes(){
    if(remoteModes.busy)return;
    remoteModes.busy=true;remoteModes.items=[];remoteModes.commitSha=null;modePreview.items=[];
    status('Listing remote SOLO modes…','busy');render();
    try{
      const result=await messageAsync({type:'SOLO_LIST_PUBLIC_RULES',category:'modes'});
      if(!result?.ok)throw new Error(result?.error||'Mode listing failed.');
      remoteModes.items=result.rules;remoteModes.commitSha=result.commitSha;remoteModes.listedAt=result.fetchedAt;
      const locked=result.rules.filter(r=>r.protected&&r.error);status(locked.length?`Remote SOLO modes listed: ${result.rules.length}. ${locked.length} protected mode(s): ${locked[0].error}`:`Remote SOLO modes listed: ${result.rules.length}.`,locked.length?'warning':'success');
    }catch(e){status('Remote mode listing failed: '+e.message,'error');}
    finally{remoteModes.busy=false;render();}
  }
  async function previewSelectedModes(source='remote'){
    if(remoteModes.busy||localGroups.modes.busy||modePreview.busy||injectionBusy)return;
    modePreview.busy=true;modePreview.items=[];
    try{
      const result=await messageAsync({type:source==='local'?'SOLO_PREPARE_LOCAL_RULES':'SOLO_DOWNLOAD_PUBLIC_RULES',category:'modes',names:[...autoConfig.modes]});
      if(!result?.ok)throw new Error(result?.error||'Mode preview failed.');
      modePreview.items=result.rules;status('Mode preview ready; nothing injected.','success');
    }catch(e){status('Remote mode preview failed: '+e.message,'error');}
    finally{modePreview.busy=false;render();}
  }
  async function selectModesSource(source){
    if(!['local','remote'].includes(source)||autoSaving||injectionBusy)return;
    autoSaving=true;
    try{await loadAutoConfig();modePreview.items=[];const next={...autoConfig,modesSource:source};await chrome.storage.local.set({[AUTO_KEY]:next});autoConfig=next;ui.modesSource=source;status(`Button Injection modes source: ${source}.`,'success');}
    catch(e){status('Modes source preference failed: '+e.message,'error');}
    finally{autoSaving=false;render();}
  }
  function resetComparison(){for(const state of [comparison,modeComparison]){state.generation++;state.rows=[];state.busy=false;}}
  function versionComponents(version){
    const match=String(version||'').match(/^(?:CTX|SCRIPT|OP|CI)(\d+(?:\.\d+)*)$/);
    return match?match[1].split('.').map(Number):null;
  }
  function comparisonColors(local,remote){
    const l=versionComponents(local),r=versionComponents(remote);
    if(!l||!r)return {local:l?'neutral':'unavailable',remote:r?'neutral':'unavailable',result:'unavailable'};
    let order=0;
    for(let i=0;i<Math.max(l.length,r.length);i++){order=(l[i]||0)-(r[i]||0);if(order)break;}
    return order===0?{local:'current',remote:'current',result:'equal'}:order>0?{local:'current',remote:'older',result:'local-newer'}:{local:'older',remote:'current',result:'remote-newer'};
  }
  function renderComparison(parent,category='public'){
    const comparison=category==='modes'?modeComparison:publicComparison();
    const button=btn('Compare Local / Remote',category==='modes'?'Compare live version headers of all modes':'Compare live version headers of CTX, SCRIPT and OP',()=>void compareVersions(category),parent,'solo-secondary solo-wide solo-compare-button');
    button.disabled=comparison.busy||folderClearing;
    if(!comparison.rows.length)return;
    const box=el('div','solo-compare-box',null,parent);
    const head=el('div','solo-compare-row solo-compare-head',null,box);
    el('span','',category==='modes'?'Mode':'Family',head);el('span','','L',head).title='Local';el('span','','R',head).title='Remote';
    for(const row of comparison.rows){
      const label=localDisplayName(row.name);
      const colors=comparisonColors(row.local?.version,row.remote?.version);
      const line=el('div','solo-compare-row',null,box);
      const compareName=el('span','solo-compare-name',label,line);if(row.local?.protected||row.remote?.protected)protectedDot(compareName,[row.local,row.remote].filter(v=>v?.protected).every(v=>v.decrypted===true));
      for(const side of ['local','remote']){
        const value=row[side],kind=colors[side];
        const node=el('span','solo-compare-version',value?.version||'N/A',line);
        node.dataset.kind=kind;
        node.title=value?.error||({current:colors.result==='equal'?'Same version':'Newer version',older:'Older version',neutral:'Other source unavailable',unavailable:'Version unavailable'}[kind]);
        node.setAttribute('aria-label',(side==='local'?'Local':'Remote')+' '+node.textContent+' — '+node.title);
      }
    }
  }
  function publicComparison(){return comparison;}
  async function compareVersions(category='public'){
    const comparison=category==='modes'?modeComparison:publicComparison();
    if(comparison.busy||folderClearing)return;
    const generation=++comparison.generation;
    comparison.busy=true;comparison.rows=[];status('Comparing live Local / Remote versions…','busy');render();
    try{
      const result=await messageAsync({type:category==='modes'?'SOLO_COMPARE_MODE_VERSIONS':'SOLO_COMPARE_PUBLIC_VERSIONS'});
      if(generation!==comparison.generation)return;
      if(!result?.ok||!Array.isArray(result.rows))throw new Error(result?.error||'Comparison unavailable.');
      comparison.rows=result.rows;
      if(!result.rows.length){status(result.localError||result.remoteError?'No mode versions available: '+[result.localError,result.remoteError].filter(Boolean).join(' / '):'No modes found on either source.','warning');return;}
      const outcomes=result.rows.map(row=>comparisonColors(row.local?.version,row.remote?.version).result);
      const errors=[...new Set([result.localError,result.remoteError,...result.rows.flatMap(row=>[row.local?.error,row.remote?.error])].filter(Boolean))];
      if(errors.length)line('Comparison details: '+errors.join(' | '),'WARN');
      status((result.localError||result.remoteError||outcomes.includes('unavailable'))?'Comparison incomplete — source/version unavailable.':outcomes.every(x=>x==='equal')?'Local / Remote versions match.':'Local / Remote version differences found.',!result.localError&&!result.remoteError&&outcomes.every(x=>x==='equal')?'success':'warning');
    }catch(e){if(generation===comparison.generation)status('Version comparison failed: '+e.message,'error');}
    finally{if(generation===comparison.generation){comparison.busy=false;render();}}
  }
  async function previewSelectedPublicRules(){
    if(publicRules.busy||injectionBusy)return;
    publicRules.busy=true;remotePreview.items=[];
    try{const result=await messageAsync({type:'SOLO_DOWNLOAD_PUBLIC_RULES',names:sortPublic(autoConfig.public)});
      if(!result?.ok)throw new Error(result?.error||'Preview failed.');
      remotePreview.items=result.rules;status('Public rule preview ready; nothing injected.','success');
    }catch(e){status(`Public preview failed: ${e.message}`,'error');}
    finally{publicRules.busy=false;render();}
  }

  // Browser-like top-level Maxi tabs. Only the selected panel is rendered;
  // CI and both public source selectors remain available.
  function selectMainTab(name) {
    if (!['public','private','modes','ci'].includes(name)) return;
    ui.mainTab = name;
    line(`Maxi tab selected: ${name}.`,'DEBUG');
    render();
    saveLayout();
  }
  async function selectPublicSource(source){
    if(!['local','remote'].includes(source)||autoSaving||injectionBusy)return;
    autoSaving=true;
    try{await loadAutoConfig();const next={...autoConfig,publicSource:source};await chrome.storage.local.set({[AUTO_KEY]:next});autoConfig=next;ui.publicSource=source;status(`Button Injection public source: ${source}.`,'success');}
    catch(e){status(`Public source preference failed: ${e.message}`,'error');}
    finally{autoSaving=false;render();}
  }
  function renderMaxiTabs(parent) {
    const bar = el('div','solo-tab-bar',null,parent);
    bar.setAttribute('role','tablist');
    const tabs = [['public','Public'],['private','Private'],['modes','Modes'],['ci','CI']];
    for (const [id,label] of tabs) {
      const b = btn(label,`Open ${label} tab`,()=>selectMainTab(id),bar,`solo-tab${ui.mainTab===id?' solo-tab-current':''}`);
      b.setAttribute('role','tab');
      b.setAttribute('aria-selected',ui.mainTab===id?'true':'false');
      b.setAttribute('aria-controls',`solo-pane-${id}`);
    }
    const pane=el('section','solo-tab-pane',null,parent);
    pane.id=`solo-pane-${ui.mainTab}`;
    pane.setAttribute('role','tabpanel');
    if (ui.mainTab==='ci') renderAccountCI(pane);
    else if (ui.mainTab==='public') {
      el('div','solo-section-label','PUBLIC SOLO RULES',pane);
      const sources=el('div','solo-source-switch',null,pane);
      sources.setAttribute('role','group');
      sources.setAttribute('aria-label','Public SOLO rule source');
      for (const source of ['local','remote']) {
        const b=btn(source==='local'?'Local':'Remote',`Select ${source} rule source`,()=>selectPublicSource(source),sources,`solo-source-btn${ui.publicSource===source?' solo-source-current':''}`);
        b.setAttribute('aria-pressed',ui.publicSource===source?'true':'false');
      }
      if (ui.publicSource==='local') renderLocalPublicRules(pane);
      else {renderAutoSection(pane,'public');renderPublicRules(pane);}
    } else if(ui.mainTab==='modes'){
      const sources=el('div','solo-source-switch',null,pane);
      sources.setAttribute('role','group');sources.setAttribute('aria-label','Modes source');
      for(const source of ['local','remote']){
        const b=btn(source==='local'?'Local':'Remote',`Select ${source} mode source`,()=>void selectModesSource(source),sources,`solo-source-btn${ui.modesSource===source?' solo-source-current':''}`);
        b.setAttribute('aria-pressed',ui.modesSource===source?'true':'false');
      }
      if(ui.modesSource==='remote')renderRemoteModes(pane);else renderLocalCategory(pane,'modes');
    } else renderLocalCategory(pane,ui.mainTab);
  }

  function contentSection(parent) {
    renderMaxiTabs(parent);
    const row = el('div','solo-actions',null,parent);
    btn('About','About this release',toggleAbout,row,'solo-secondary');
    linkButton('GitHub SOLO','Open public SOLO rules on GitHub',REPO_URL,row,'solo-secondary');
    const about = el('div','solo-about',null,parent);
    about.id = 'noxoz-solo-about';
    about.hidden = true;
    about.textContent = `NoXoZ SOLO Control Center v${VERSION}. Maxi tabs: Public (Local/Remote), Private, Modes (Local/Remote) and Custom Instructions. All selected SOLO rules use one grouped Button Injection. GitHub reads are read-only; Private always uses live local files.`;
  }

  function renderAccountCI(parent) {
    el('div','solo-section-label','ACCOUNT CUSTOM INSTRUCTIONS',parent);
    const sources=el('div','solo-source-switch',null,parent);
    for(const source of ['local','remote']){
      const b=btn(source==='local'?'Local':'Remote','Select CI source',()=>{
        if(ci.busy)return;
        ui.ciSource=source;ci.generation++;ci.text=null;ci.selected=null;ci.items=[];ci.listSource=null;
        saveLayout();render();
      },sources,'solo-source-btn'+(ui.ciSource===source?' solo-source-current':''));
      b.setAttribute('aria-pressed',String(ui.ciSource===source));b.disabled=ci.busy;
    }
    if(ui.ciSource==='local'){
      btn('Select Local Repository Folder','Select or restore repository root',selectLocalRepositoryFolder,parent,'solo-secondary solo-wide');
      el('div','solo-hint',localRepo.name?'Selected local repo: '+localRepo.name:'No local repository selected yet.',parent);
    }
    const list=btn('List Custom Instructions from '+(ui.ciSource==='local'?'Local':'Remote')+' Repo','List CI versions from the selected repository',()=>void listCI(),parent,'solo-primary solo-wide');
    list.disabled=ci.busy;
    const compare=btn('Compare Local / Remote','Compare available CI versions',()=>void compareCIVersions(),parent,'solo-secondary solo-wide solo-compare-button');
    compare.disabled=ci.busy;
    if(ci.comparison.length){
      const box=el('div','solo-compare-box',null,parent);
      const head=el('div','solo-compare-row solo-compare-head',null,box);
      el('span','','CI',head);el('span','','L',head);el('span','','R',head);
      for(const row of ci.comparison){
        const line=el('div','solo-compare-row',null,box);
        const name=el('span','solo-compare-name',row.name,line);
        if(row.local?.protected||row.remote?.protected)protectedDot(name,[row.local,row.remote].filter(x=>x?.protected).every(x=>x.decrypted));
        const colors=comparisonColors(row.local?.version,row.remote?.version);
        for(const side of ['local','remote']){
          const n=el('span','solo-compare-version',row[side]?.version||'N/A',line);
          n.dataset.kind=colors[side];n.title=row[side]?.error||side;
        }
      }
    }
    if(ci.listSource===ui.ciSource){
      const box=el('div','solo-auto-section',null,parent);
      for(const item of ci.items){
        const label=el('label','solo-rule-check',null,box);
        label.className='solo-auto-row';const check=el('input','solo-rule-check',null,label);check.type='checkbox';check.checked=ci.selected===item.name;check.disabled=ci.busy||!!item.error;
        el('span','',item.name+(item.version?' · '+item.version:''),label);
        label.title=item.error||item.name;
        if(item.protected)protectedDot(label,item.decrypted===true);
        check.addEventListener('change',()=>{if(check.checked)void selectCI(item.name);else{ci.selected=null;ci.text=null;render();}});
      }
      if(!ci.items.length)el('div','solo-hint','No Custom Instructions found.',box);
    }
    if(ci.text&&ci.selected){
      const stampText=ci.fetchedAt?new Date(ci.fetchedAt).toLocaleTimeString('en-GB',{hour12:false}):'now';
      el('div','solo-section-label',`PREVIEW · ${ci.sourceVersion||'version unknown'} · ${ci.text.length} chars · ${stampText}`,parent);
      const area=el('textarea','solo-preview',null,parent);area.value=ci.text;area.readOnly=true;
      area.setAttribute('aria-label','Selected Custom Instructions preview');
      const row=el('div','solo-actions',null,parent);
      const apply=btn('Apply Custom Instruction','Apply selected CI to the ChatGPT account',applyCI,row,'solo-primary');apply.disabled=ci.busy;
      btn('Copy CI','Copy selected Custom Instructions',copyCI,row,'solo-secondary');
    }else el('p','solo-hint solo-guidance','List and select a Custom Instruction to preview or apply it.',parent);
  }
  async function listCI(){
    if(ci.busy)return;
    ci.busy=true;ci.text=null;ci.selected=null;ci.items=[];ci.listSource=null;const source=ui.ciSource;
    status('Listing '+source+' Custom Instructions…','busy');render();
    try{
      const result=await messageAsync({type:'SOLO_LIST_CI',source});
      if(!result?.ok)throw new Error(result?.error||'CI listing failed.');
      ci.items=result.items;ci.listSource=source;
      const locked=ci.items.filter(x=>x.protected&&!x.decrypted).length;
      status(`${source} CI: ${ci.items.length} file(s), ${locked} locked.`,locked?'warning':'success');
    }catch(e){status('CI listing failed: '+e.message,'error');}
    finally{ci.busy=false;render();}
  }
  async function selectCI(name){
    if(ci.busy)return;
    ci.busy=true;ci.selected=name;ci.text=null;const source=ui.ciSource;
    status('Reading selected CI…','busy');render();
    try{
      const result=await messageAsync({type:'SOLO_GET_CI',source,name});
      if(!result?.ok)throw new Error(result?.error||'Selected CI unavailable.');
      Object.assign(ci,{text:result.text,source,sourceVersion:result.sourceVersion,protected:result.protected,fetchedAt:result.fetchedAt});
      status('CI selected: '+(ci.sourceVersion||name),'success');
    }catch(e){ci.selected=null;status('CI selection failed: '+e.message,'error');}
    finally{ci.busy=false;render();}
  }
  async function compareCIVersions(){
    if(ci.busy)return;
    ci.busy=true;ci.comparison=[];status('Comparing CI versions…','busy');render();
    try{
      const result=await messageAsync({type:'SOLO_COMPARE_CI'});
      if(!result?.ok)throw new Error(result?.error||'CI comparison failed.');
      ci.comparison=result.rows;
      status(result.errors?.length?'CI comparison incomplete: '+result.errors.join('; '):'CI comparison ready.',result.errors?.length?'warning':'success');
    }catch(e){status('CI comparison failed: '+e.message,'error');}
    finally{ci.busy=false;render();}
  }

  function renderMini() {
    const body = el('div','solo-mini-body noxoz-ui-mini-scroll',null,root);
    btn('Update Custom Instructions','Fetch the latest account Custom Instructions from selected CI source',fetchCI,body,'solo-primary solo-wide');
    if (ci.text) {
      btn('Apply CI','Update account CI automatically via signed-in session',applyCI,body,'solo-primary solo-wide');
      btn('Copy CI','Copy Custom Instructions',copyCI,body,'solo-wide');
    }
    const total=LOCAL_GROUPS.reduce((n,c)=>n+autoConfig[c].length,0);
    btn(`Button Injection: ${total?total+' selected':'OFF'}`,'Open Button Injection settings',()=>{ui.mainTab='public';setDisplayMode('maxiUser');},body,'solo-secondary solo-wide');
    statusBar(body,true);
    addAttribution(body);
    addDonate(body);
  }
  function renderMaxi() {
    root.innerHTML=generic.maxiLayout(generic.header(uiProxy(),{name:'SOLO Control Center',version:VERSION}),'','',isDev(),ui.developerSplit);
    const modeButton=root.querySelector('[data-action="toggle-dev"]');
    if(modeButton){
      modeButton.classList.add('solo-mode-toggle');
      const passwordButton=el('button','cgx-head-btn solo-password-btn',modePassword?'Password Set!':'Set Password');
      passwordButton.type='button';passwordButton.dataset.state=passwordFailed?'error':modePassword?'set':'empty';passwordButton.title=passwordFailed?'ZIP decryption failed. Check the password or archive.':'Manage the protected SOLO password for this tab';
      passwordButton.addEventListener('click',event=>{event.stopPropagation();void openModePassword();});
      passwordButton.addEventListener('pointerdown',event=>event.stopPropagation());
      passwordButton.setAttribute('aria-pressed',String(!!modePassword));
      passwordButton.disabled=ci.busy||injectionBusy||modePreview.busy||localGroups.modes.busy||remoteModes.busy||modeComparison.busy;
      modeButton.insertAdjacentElement('afterend',passwordButton);
      if(isDev()){
        const attach=el('button','cgx-head-btn solo-attach-btn','Attach!');
        attach.type='button';attach.setAttribute('aria-pressed',String(attachEnabled));
        attach.title='Attach selected Markdown files instead of pasting their content';
        attach.disabled=injectionBusy||floatingRunning;
        attach.addEventListener('pointerdown',event=>event.stopPropagation());
        attach.addEventListener('click',event=>{event.stopPropagation();attachEnabled=!attachEnabled;render();});
        passwordButton.insertAdjacentElement('afterend',attach);
      }
    }
    const user=root.querySelector('.noxoz-ui-user-pane');statusBar(user);
    content=el('div','solo-content',null,user);contentSection(content);addDonate(content);
    if(isDev()) {
      const dev=root.querySelector('.noxoz-ui-dev-pane');
      const box=el('div','cgx-dev-box',null,dev);box.insertAdjacentHTML('beforeend',generic.developerHeader());
      renderAdvancedLogging(box);
      logOutput=el('pre','solo-dev-log cgx-logs',events.join('\n'),box);
    }
  }
  function render() {
    if (!root) return;
    const scroll=generic.captureScroll(root);
    root.replaceChildren();root.className='noxoz-solo-floating';
    root.classList.toggle('solo-hidden',!panelVisible);
    statusArea=null;logOutput=null;
    if(isButton()||isMini())createTop();
    if(isMini()){renderMini();root.insertAdjacentHTML('beforeend',generic.resizeHandles());}
    else if(isMaxi())renderMaxi();
    setGeometry();generic.restoreScroll(root,scroll);
  }

  function toggleAbout() {
    const panel = root.querySelector('#noxoz-solo-about');
    if (!panel) return;
    panel.hidden = !panel.hidden;
    line(panel.hidden?'About hidden':'About displayed');
  }
  function messageAsync(message) {
    const protectedRequest=['SOLO_COMPARE_MODE_VERSIONS','SOLO_COMPARE_PUBLIC_VERSIONS','SOLO_LOCAL_REPO_LIST','SOLO_LIST_PUBLIC_RULES','SOLO_DOWNLOAD_PUBLIC_RULES','SOLO_PREPARE_LOCAL_RULES','SOLO_GET_CI','SOLO_APPLY_CI_SESSION','SOLO_LIST_CI','SOLO_COMPARE_CI'].includes(message.type);
    const epoch=passwordEpoch;
    if(protectedRequest)message={...message,password:modePassword};
    return new Promise((resolve,reject) => {
      try {
        chrome.runtime.sendMessage(message, result => {
          const error = chrome.runtime.lastError;
          if (error) return reject(new Error(error.message));
          if(protectedRequest&&epoch!==passwordEpoch)return reject(new Error('Password session changed. Retry the mode operation.'));
          if(protectedRequest&&modePassword){
            const errors=[result?.error,...(result?.items||[]).map(r=>r.error),...(result?.rules||[]).map(r=>r.error),...(result?.rows||[]).flatMap(r=>[r.local?.error,r.remote?.error])].filter(Boolean);
            const failed=errors.some(e=>/Incorrect password or damaged protected mode ZIP|Invalid or unsupported AES-256 mode ZIP/i.test(e));
            const unlocked=result?.decrypted===true||[...(result?.items||[]),...(result?.rules||[]),...(result?.rows||[]).flatMap(r=>[r.local,r.remote])].some(r=>r?.decrypted===true);
            if((failed||unlocked)&&passwordFailed!==failed){
              passwordFailed=failed;
              if(failed)status('ZIP decryption failed. Check the password or archive.','error');
              const button=root?.querySelector('.solo-password-btn');
              if(button){button.dataset.state=failed?'error':'set';button.title=failed?'ZIP decryption failed. Check the password or archive.':'Manage the protected SOLO password for this tab';}
            }
          }
          resolve(result);
        });
      } catch (e) { reject(e); }
    });
  }
  async function fetchCI() {
    if (ci.busy) return;
    ci.busy = true;
    // Fail closed: never leave a previously fetched CI preview eligible for Apply
    // when a newer fetch is underway or has failed.
    ci.text = null;
    ci.sourceVersion = null;
    ci.fetchedAt = null;
    ci.cacheAge = null;
    const source=ui.ciSource;
    status('Fetching latest '+source+' CI...','busy');
    render();
    try {
      line('Reading current CI from '+source+' source.', 'DEBUG');
      const result = await messageAsync({type:'SOLO_GET_CI',source});
      if (!result?.ok) throw new Error(result?.error || 'No response from background worker.');
      ci.text = result.text;ci.protected=result.protected===true;
      ci.source=source;
      ci.url = result.url;
      ci.fetchedAt = result.fetchedAt;
      const parsed = ci.text.match(/(?:CUSTOM INSTRUCTIONS\s+SOLO|\bCI)\s*0*(\d{1,5})\b/i);
      ci.sourceVersion = result.sourceVersion || (parsed ? `CI${parsed[1].padStart(3,'0')}` : null);
      ci.cacheAge = result.cacheAge || null;
      const sourceSha = result.sourceSha ? result.sourceSha.slice(0,12) : 'n/a';
      line(`Fetched ${ci.text.length} characters from current SOLOLAST source; version=${ci.sourceVersion || 'unknown'}, blob=${sourceSha}, fetched=${ci.fetchedAt}`, 'DEBUG');
      // SOLOLAST is the authority, regardless of the historical CI revision
      // number. A new fetch replaces any older preview, including rollbacks.
      status(`CI loaded: ${ci.sourceVersion || 'version unknown'} · preview before replacement`, 'success');
      render();
    } catch (error) { status(`CI fetch failed: ${error.message}`,'error');render(); }
    finally {ci.busy = false;}
  }
  async function listPublicRules() {
    if (publicRules.busy) return;
    await ensureActiveRulesContext();
    publicRules.busy = true;
    publicRules.items = [];
    remotePreview.items = [];
    publicRules.commitSha = null;
    status('Listing current public SOLO rules...','busy');
    render();
    try {
      const result = await messageAsync({type:'SOLO_LIST_PUBLIC_RULES'});
      if (!result?.ok) throw new Error(result?.error || 'No response from GitHub rule discovery.');
      publicRules.items = result.rules;
      publicRules.listedAt = result.fetchedAt;
      publicRules.commitSha = result.commitSha;
      line(`Public rule discovery: ${result.rules.length} file(s), commit=${String(result.commitSha || '').slice(0,12)}.`, 'DEBUG');
      for (const rule of result.rules) line(`Rule listed: ${rule.name}, version=${rule.version || 'unknown'}, blob=${String(rule.sha || '').slice(0,12)}, bytes=${rule.size}.`, 'DEBUG');
      const locked=result.rules.filter(r=>r.protected&&r.error);status(locked.length?`Public SOLO rules listed. ${locked.length} locked: ${locked[0].error}`:`Public SOLO rules listed: ${result.rules.length}.`,locked.length?'warning':'success');
    } catch (error) {
      publicRules.items = [];
      publicRules.commitSha = null;
      status(`Public SOLO list failed: ${error.message}`,'error');
    } finally {
      publicRules.busy = false;
      render();
    }
  }

  function findChatComposer() {
    const selectors = [
      '#prompt-textarea',
      '[data-testid="prompt-textarea"]',
      'div[contenteditable="true"][data-lexical-editor="true"]',
      'div.ProseMirror[contenteditable="true"]',
      'textarea[placeholder*="Message" i]',
      'textarea[placeholder*="Ask" i]',
      'textarea[placeholder*="Envoyer" i]'
    ];
    for (const selector of selectors) {
      for (const node of document.querySelectorAll(selector)) {
        if (!visible(node) || root?.contains(node) || node.closest('[role="dialog"]')) continue;
        return node;
      }
    }
    if(isDotRoute()){
      const scope=document.querySelector('main,[role="main"]')||document;
      const candidates=[...scope.querySelectorAll('textarea,[contenteditable="true"][role="textbox"],[contenteditable="true"]')]
        .filter(n=>visible(n)&&!root?.contains(n)&&!n.closest('[role="dialog"],nav,aside')&&!n.parentElement?.closest('[contenteditable="true"]'));
      if(candidates.length===1)return candidates[0];
    }
    return null;
  }

  const composerText = node => {
    if (!node) return '';
    if (node instanceof HTMLTextAreaElement || node instanceof HTMLInputElement) return node.value || '';
    return node.innerText || node.textContent || '';
  };

  function dictationInProgress() {
    const active = document.querySelectorAll('[data-state="recording"],[data-testid*="recording"],[aria-label*="Stop dictation" i],[aria-label*="Stop recording" i],[aria-label*="Arrêter la dictée" i]');
    return [...active].some(node => visible(node) && !root?.contains(node));
  }

  function isDotRoute(){return /^\/dots\/[^/]+(?:\/.*)?$/.test(location.pathname);}
  function conversationPath(){return (/^\/(?:.*\/)?c\/[^/]+\/?$/.test(location.pathname)||isDotRoute())?location.pathname.replace(/\/$/,''):null;}
  function blankRoute(path=location.pathname){return path==='/' || /^\/g\/g-[^/]+(?:\/project)?\/?$/.test(path);}
  function chatMessages(){return document.querySelectorAll('[data-message-author-role="user"],[data-message-author-role="assistant"]').length;}
  function composerArea(composer){
    if(!composer)return null;
    const form=composer.closest('form');if(form)return form;
    if(isDotRoute()){
      let node=composer.parentElement;
      for(let i=0;node&&i<7&&!node.matches('main,[role="main"],body');i++,node=node.parentElement){
        if(node.querySelector('button[data-testid="send-button"],button[aria-label="Send message" i],button[aria-label="Send" i],button[aria-label="Envoyer" i]'))return node;
      }
    }
    return composer.parentElement?.parentElement||null;
  }
  function composerAttachments(composer){
    const area=composerArea(composer);
    if(!area)return [];
    // Prefer specific per-file chips, not the enclosing attachment list or upload button.
    const chips=[...area.querySelectorAll('[data-testid="attachment"],[data-testid*="file-chip"],[data-testid*="file-item"],[data-testid*="attachment-item"],[data-testid*="attachment-chip"]')].filter(n=>!n.contains(composer)&&visible(n));
    const leaves=chips.filter(n=>!chips.some(other=>other!==n&&n.contains(other)));
    const remove=[...area.querySelectorAll('button[aria-label*="Remove file" i],button[aria-label*="Remove attachment" i],button[aria-label*="Supprimer le fichier" i],button[aria-label*="Supprimer la pièce jointe" i],button[data-testid*="remove-attachment"]')].filter(visible);
    return [...leaves,...remove.filter(n=>!leaves.some(chip=>chip.contains(n)))];
  }
  function sortPublic(names){return [...names].sort((a,b)=>{const rank=n=>{const i=PUBLIC_AUTO_NAMES.indexOf(modeMarkdownName(n));return i<0?99:i;};return rank(a)-rank(b)||a.localeCompare(b);});}
  let latestSubmission=0;
  async function storeFloatingPlans(plans,originPath,sameChat,family=null){
    const path=originPath;
    const confirmed=()=>path&&conversationPath()===path&&sameChat();
    if(!confirmed())throw new Error('Send clicked; chat identity unavailable. No submitted-state record saved.');
    const base=location.origin+path,key=CATEGORY_ACTIVE_KEY+base,localKey=ACTIVE_LOCAL_RULES_KEY_PREFIX+base,remoteKey=ACTIVE_RULES_KEY_PREFIX+base;
    const saved=await chrome.storage.local.get([key,localKey,remoteKey]);
    if(!confirmed())throw new Error('Send clicked; chat changed before saving submitted state.');
    // V7.3.3: the clicked Send replaces the submitted selection for this chat.
    // Submission bookkeeping only: it does not certify model reset, reading or activation.
    const selected=Object.fromEntries([...LOCAL_GROUPS,'remote'].map(category=>[category,[]]));
    for(const plan of plans)selected[plan.category]=[...new Set(plan.names)];
    // S retains its original full replacement. A dedicated injection replaces
    // only its canonical public family, even when switching Local/Remote.
    // RA is additive: replace only the same mode alias and preserve all other records.
    if(family){
      const target=FAMILY_INJECTION[family].name;
      const isMode=FAMILY_INJECTION[family].category==='modes';
      for(const [category,storageKey] of [['public',localKey],['remote',remoteKey]]){
        const previous=Array.isArray(saved[storageKey])?saved[storageKey]:[];
        selected[category]=[...new Set([...previous.filter(name=>modeMarkdownName(name)!==target),...selected[category]])];
      }
      selected.private=Array.isArray(saved[key]?.private)?saved[key].private:[];
      const previousModes=Array.isArray(saved[key]?.modes)?saved[key].modes:[];
      selected.modes=isMode?[...new Set([...previousModes.filter(name=>!dedicatedModeMatches(family,name)),...selected.modes])]:previousModes;
    }
    const record={...(saved[key]||{}),private:selected.private,modes:selected.modes};
    const update=family&&FAMILY_INJECTION[family].category==='modes'?{[key]:record}:family?{[localKey]:selected.public,[remoteKey]:selected.remote}:{[localKey]:selected.public,[remoteKey]:selected.remote,[key]:record};
    await chrome.storage.local.set(update);
    if(!confirmed())return;
    // Keep Button Injection preferences; only the submitted-state baseline changes.
    for(const category of LOCAL_GROUPS)localGroups[category].active=new Set(selected[category]);
    publicRules.active=new Set(selected.remote);
    publicRules.activeContextKey=localRepo.activeContextKey=categoryContext=chatContextKey();
  }
  function floatingFeedback(text,kind='ready',button=floatingButton){
    status(text,kind);
    if(!button)return;
    floatingNoticeAnchor=button;
    button.dataset.kind=kind;
    button.title=text;
    button.setAttribute('aria-busy',kind==='busy'?'true':'false');
    if(floatingNotice){
      floatingNotice.textContent=text;floatingNotice.dataset.kind=kind;floatingNotice.hidden=false;placeFloatingNotice();
      clearTimeout(floatingNoticeTimer);
      if(kind!=='busy')floatingNoticeTimer=setTimeout(()=>{floatingNotice.hidden=true;},6000);
    }
  }
  // A turn may be represented by its article, its message, or both. Count only
  // the outermost semantic turn; do not assume the host's surrounding layout.
  const groupTurns=role=>{
    const nodes=[...document.querySelectorAll(`[data-message-author-role="${role}"],[data-turn="${role}"],[data-testid="${role}-message"]`)].filter(n=>!root?.contains(n));
    return nodes.filter(n=>!nodes.some(other=>other!==n&&other.contains(n)));
  };
  const groupUsers=()=>groupTurns('user');
  // V7.3.2 post-Send acknowledgement helper (disabled in V7.3.3).
  // const groupAssistants=()=>groupTurns('assistant');
  const groupBusy=()=>[...document.querySelectorAll('button[data-testid="stop-button"],button[data-testid="stop-generating-button"],button[aria-label*="Stop generating" i],button[aria-label*="Stop streaming" i],button[aria-label*="Stop responding" i],button[aria-label*="Stop response" i],button[aria-label*="Arrêter la génération" i],button[aria-label*="Arrêter la réponse" i]')].some(visible);
  async function groupHash(text){
    const bytes=new TextEncoder().encode(text),digest=await crypto.subtle.digest('SHA-256',bytes);
    return [...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,'0')).join('');
  }
  function plainSendControl(area){
    // Prefer the actual host Send control, never dictation or other Send-like buttons.
    const buttons=[...area.querySelectorAll('button[data-testid="send-button"],button[aria-label],button[title]')].filter(n=>visible(n)&&!root?.contains(n));
    const exact=buttons.filter(n=>n.getAttribute('data-testid')==='send-button');
    const candidates=exact.length?exact:buttons.filter(n=>/^(?:send(?: message| prompt)?|envoyer(?: le message)?)$/i.test((n.getAttribute('aria-label')||n.getAttribute('title')||'').trim()));
    const ready=candidates.filter(n=>n.isConnected&&!n.disabled&&n.getAttribute('aria-disabled')!=='true');
    return {button:ready.length===1?ready[0]:null,candidates:candidates.length,ready:ready.length};
  }
  async function pastePlainRule(text,bindEmpty,guard,trace=()=>{},phase=()=>{}){
    // Before native dispatch only: recover a replaced editor or transient focus.
    // A native key attempt or ambiguous result is never retried.
    let clipboardWritten=false;
    for(let attempt=1;attempt<=4;attempt++){
      phase('FOCUS');
      const composer=await bindEmpty();
      const token=crypto.randomUUID();
      const focus=()=>{
        guard('empty');
        if(!document.hasFocus()||document.visibilityState!=='visible')throw new Error('ChatGPT tab must remain focused for native paste.');
        composer.focus();
        if(composer.isContentEditable){
          const selection=window.getSelection(),range=document.createRange();
          range.selectNodeContents(composer);range.collapse(false);selection.removeAllRanges();selection.addRange(range);
        }
        return document.activeElement===composer;
      };
      try{
        if(!focus()){trace(`FOCUS recovery ${attempt}/4`);await sleep(110);continue;}
        composer.setAttribute('data-noxoz-native-paste',token);
        if(!clipboardWritten){
          phase('CLIPBOARD');await navigator.clipboard.writeText(text);clipboardWritten=true;trace(`CLIPBOARD written chars=${text.length}`);
        }
        // Re-resolve on SPA/editor replacement before any key dispatch.
        if(findChatComposer()!==composer||!composer.isConnected){trace(`COMPOSER recovery ${attempt}/4`);await sleep(110);continue;}
        if(!focus()){trace(`FOCUS recovery after clipboard ${attempt}/4`);await sleep(110);continue;}
        phase('NATIVE_PASTE');trace('NATIVE_PASTE requested (temporary Chromium debugger)');
        const result=await messageAsync({type:'SOLO_NATIVE_PLAIN_PASTE',href:location.href,token});
        if(!result?.ok){
          if(result?.retryable===true&&attempt<4){trace(`PRE_KEY recovery ${attempt}/4: ${result.error}`,'WARN');await sleep(110);continue;}
          throw new Error(result?.error||'Native Ctrl+Shift+V failed.');
        }
        trace('NATIVE_PASTE acknowledged');
        // Allow the native editor transaction to settle; do not compare text lengths.
        phase('PASTE_SETTLE');await sleep(600);guard('staged');return;
      }finally{if(composer.getAttribute('data-noxoz-native-paste')===token)composer.removeAttribute('data-noxoz-native-paste');}
    }
    throw new Error('Composer focus or identity could not be recovered before native paste. Nothing sent.');
  }
  /* V7.3.2 delivery evidence retained for reference; disabled by user request.
  function plainDeliveryMatches(node,text){
    if(!node)return false;
    const normalize=value=>String(value??'').replace(/\s+/g,' ').trim();
    const expected=normalize(text),anchor=expected.slice(0,200);
    if(!anchor)return false;
    const candidates=[node,...node.querySelectorAll('[data-testid="user-message"],.whitespace-pre-wrap')];
    return candidates.some(n=>[n.innerText,n.textContent].some(v=>typeof v==='string'&&normalize(v).slice(0,anchor.length+256).includes(anchor)));
  }
  // Positive UI acknowledgement, not server-side or complete-text verification.
  // Capture the baseline immediately before the single Send. A disappearing
  // composer alone, or a generation control alone, is insufficient.
  function plainDeliveryEvidence(before,text){
    const users=groupUsers(),delta=users.length-before.userCount;
    const matching=delta===1&&plainDeliveryMatches(users.at(-1),text);
    const current=findChatComposer();
    const cleared=!!current&&current.isConnected&&!composerText(current).trim()&&!composerAttachments(current).length;
    const busy=groupBusy(),assistantCount=groupAssistants().length;
    if(busy)before.stopObserved=true;
    if(assistantCount>before.assistantCount)before.assistantObserved=true;
    // An unexpected visible user turn must never be treated as our submission.
    // An unmatched single turn may still be rendering, so wait rather than fail early.
    const conflict=delta>1||(delta===1&&!matching);
    const method=matching?'USER_TURN':!conflict&&cleared?(before.stopObserved?'COMPOSER_CLEARED_AND_GENERATION':before.assistantObserved?'COMPOSER_CLEARED_AND_ASSISTANT_TURN':null):null;
    return {method,conflict,userCount:users.length,assistantCount,cleared,busy,stopObserved:before.stopObserved,assistantObserved:before.assistantObserved};
  }
  */
  function selectedInjectionPlans(config){
    return [ {category:config.publicSource==='remote'?'remote':'public',names:sortPublic(config.public)},
      {category:'private',names:[...config.private]}, {category:'modes',names:[...config.modes],...(config.modesSource==='remote'?{source:'remote'}:{})} ].filter(plan=>plan.names.length);
  }
  async function preparePlans(plans){
    const rules=[];
    for(const plan of plans){
      const result=await messageAsync(plan.category==='remote'||(plan.category==='modes'&&plan.source==='remote')?{type:'SOLO_DOWNLOAD_PUBLIC_RULES',names:plan.names,category:plan.category==='modes'?'modes':'public'}:{type:'SOLO_PREPARE_LOCAL_RULES',category:plan.category,names:plan.names,liveOnly:true});
      if(!result?.ok||!Array.isArray(result.rules)||(plan.category!=='modes'&&result.rules.length!==plan.names.length))throw new Error(result?.error||`Could not read every ${plan.category} file.`);
      const byName=new Map(result.rules.map(rule=>[rule.name,rule]));
      const resolvedNames=plan.category==='modes'?[...new Set(plan.names.map(name=>modeSelectionName(name,[...byName.keys()])))] : ['public','remote'].includes(plan.category)?plan.names.map(name=>publicSelectionName(name,[...byName.keys()])):plan.names;
      if(result.rules.length!==resolvedNames.length)throw new Error('Unexpected mode selection result.');
      for(const name of resolvedNames){const rule=byName.get(name);if(!rule||typeof rule.content!=='string'||!rule.content.trim())throw new Error(`Missing or empty ${plan.category} source.`);rules.push({...rule,category:plan.category});}
    }
    if(new Set(rules.map(r=>r.name)).size!==rules.length)throw new Error('Duplicate rule filenames.');
    return rules;
  }
  async function injectCurrentChatFromFloating(){
    return runPlainRuleInjection(async()=>{await loadAutoConfig();return selectedInjectionPlans(autoConfig);});
  }
  function familyInjectionPlans(config,family){
    if(!Object.hasOwn(FAMILY_INJECTION,family))throw new Error('Unsupported SOLO injection family.');
    const target=FAMILY_INJECTION[family];
    if(target.category==='modes')throw new Error(family+' requires live alias resolution.');
    return [{category:target.category||(config.publicSource==='remote'?'remote':'public'),names:[target.name],...(target.category==='modes'&&config.modesSource==='remote'?{source:'remote'}:{})}];
  }
  async function injectCurrentChatFamily(family){
    return runPlainRuleInjection(async()=>{
      await loadAutoConfig();
      if(FAMILY_INJECTION[family]?.category==='modes'){
        const result=await messageAsync({type:'SOLO_RESOLVE_DEDICATED_MODE',source:autoConfig.modesSource,family});
        if(!result?.ok||!dedicatedModeMatches(family,result.name||''))throw new Error(result?.error||family+' mode alias unavailable.');
        return [{category:'modes',names:[result.name],...(autoConfig.modesSource==='remote'?{source:'remote'}:{})}];
      }
      return familyInjectionPlans(autoConfig,family);
    },family);
  }
  function orderPlainGroupedRules(rules){
    const rank=rule=>{if(rule.category==='modes')return PUBLIC_AUTO_NAMES.length+2;if(rule.category==='private')return PUBLIC_AUTO_NAMES.length+1;const i=PUBLIC_AUTO_NAMES.indexOf(modeMarkdownName(rule.name));return i<0?PUBLIC_AUTO_NAMES.length:i;};
    return [...rules].sort((a,b)=>rank(a)-rank(b));
  }
  function buildPlainGroupedMessage(rules,family=null){
    // Keep source text verbatim, including leading/trailing whitespace and CRLF.
    // The only added text is the approved family-scoped preamble and blank-line separators.
    const prefix=family?FAMILY_INJECTION[family].prefix:"Deactivate and replace exclusively the previous versions of the SOLO rule families identified in the documents below.\n\nAlso deactivate and replace the previous versions of each SOLO mode identified in the documents below. The newly injected versions become the reference versions of these modes in this chat.\n\nPreserve all other SOLO rule families and all other currently active modes, including their versions and activation states.\n\nThis injection does not constitute a global context reset under any circumstances.\n\nIf a document defines a mode or an overlay, apply it alongside the already active rules, without deactivating them and in accordance with its own activation conditions.";
    if(family){
      const target=FAMILY_INJECTION[family];
      const allowed=target.category?[target.category]:['public','remote'];
      if(rules.length!==1||!(target.category==='modes'?dedicatedModeMatches(family,rules[0].name):modeMarkdownName(rules[0].name)===target.name)||!allowed.includes(rules[0].category))throw new Error('Dedicated injection requires exactly the requested rule or mode.');
    }
    return prefix+'\n\n'+rules.map(rule=>rule.content).join('\n\n');
  }
  function buildAttachmentPrompt(rules,family=null){
    // Reuse the exact text-mode preamble, changing only the location of its sources.
    const message=buildPlainGroupedMessage(rules,family);
    const prefix=message.slice(0,message.length-rules.map(r=>r.content).join('\n\n').length-2);
    return prefix.replace(/the rules below/g,'the attached rules').replace(/the documents below/g,'the attached documents')
      .replace(/a document defines/g,'an attached document defines');
  }
  function markdownUploadInput(area){
    const accepts=input=>{
      const accept=(input.getAttribute('accept')||'').toLowerCase().trim();
      return !accept||accept.split(',').some(x=>['*','*/*','.md','text/markdown','text/plain','text/*'].includes(x.trim()));
    };
    const inputs=[...document.querySelectorAll('input[type="file"]')].filter(n=>n.isConnected&&!n.disabled&&!n.hasAttribute('webkitdirectory')&&!root?.contains(n)&&!n.closest('[role="dialog"]')&&accepts(n));
    const scoped=inputs.filter(n=>area.contains(n)||n.form===area);
    if(scoped.length)return scoped.length===1?scoped[0]:null;
    const known=inputs.filter(n=>n.id==='upload-files'||n.getAttribute('data-testid')==='file-upload-input');
    return known.length?known.length===1?known[0]:null:inputs.length===1?inputs[0]:null;
  }
  function stageMarkdownFiles(input,rules,archive=null){
    const files=rules.map(r=>new File([r.content],modeMarkdownName(r.name),{type:'text/markdown'}));
    if(archive)files.push(archive);
    if(new Set(files.map(f=>f.name)).size!==files.length)throw new Error('Duplicate attachment filenames.');
    const transfer=new DataTransfer();for(const file of files)transfer.items.add(file);
    input.files=transfer.files;
    if(input.files.length!==files.length)throw new Error('Could not stage all attachments.');
    input.dispatchEvent(new Event('change',{bubbles:true,composed:true}));
    return files.map(f=>f.name);
  }
  function attachmentReady(composer,names){
    const area=composerArea(composer);
    if(!area)return false;
    const progress=[...area.querySelectorAll('[data-testid*="upload-progress"],[data-testid*="file-upload-progress"],[aria-label*="uploading" i],[data-state="uploading"],[role="progressbar"]')].some(visible);
    const errors=[...area.querySelectorAll('[data-testid*="upload-error"],[data-testid*="file-error"],[role="alert"],[data-state="error"]')].some(n=>visible(n)&&/upload|file|attach|télévers|fichier|échec/i.test(n.textContent||n.getAttribute('aria-label')||''));
    if(errors)throw new Error('ChatGPT reported an attachment upload error. Draft preserved.');
    if(progress)return false;
    const chips=opeAttachmentNodes(composer);
    // Remove controls often carry the filename in their accessible label.
    const labels=chips.map(n=>{
      const node=n.matches('button,[role="button"]')?n.parentElement:n;
      return [node?.textContent,n.getAttribute('title'),n.getAttribute('aria-label'),node?.getAttribute('title'),node?.getAttribute('aria-label'),
        ...Array.from(node?.querySelectorAll('[title],[aria-label],[data-testid]')||[],e=>[e.getAttribute('title'),e.getAttribute('aria-label'),e.getAttribute('data-testid')].join(' '))].join(' ');
    });
    return names.every(name=>labels.some(label=>label.includes(name)));
  }
  // OPE is the sole exception to plain-text-only injection. Read the archive
  // before editing the draft and transfer exact bytes through the normal upload input.
  async function readOpeArchive(){
    const result=await messageAsync({type:'SOLO_PREPARE_OPE_ZIP',href:location.href});
    if(!result?.ok)throw new Error(result?.error||'Could not read the local ZIP.');
    if(!/^regles_contextualisation_.+\.zip$/.test(result.name)||typeof result.base64!=='string'||!Number.isSafeInteger(result.size)||result.size<=0||result.size>32*1024*1024)throw new Error('Invalid ZIP response.');
    const raw=atob(result.base64),bytes=new Uint8Array(raw.length);
    if(raw.length!==result.size)throw new Error('ZIP transfer incomplete.');
    for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
    return new File([bytes],result.name,{type:'application/zip',lastModified:result.modified});
  }
  function opeUploadInput(area){
    const acceptsZip=input=>{
      const accept=(input.getAttribute('accept')||'').trim().toLowerCase();
      return !accept||accept.split(',').some(t=>['*','*/*','.zip','application/zip','application/x-zip-compressed','application/octet-stream','application/*'].includes(t.trim()));
    };
    const candidates=[...document.querySelectorAll('input[type="file"]')].filter(n=>n.isConnected&&!n.disabled&&!n.hasAttribute('webkitdirectory')&&!root?.contains(n)&&!n.closest('[role="dialog"]')&&acceptsZip(n));
    const scoped=candidates.filter(n=>area.contains(n)||n.form===area);
    if(scoped.length)return scoped.length===1?scoped[0]:null;
    const known=candidates.filter(n=>n.id==='upload-files'||n.getAttribute('data-testid')==='file-upload-input');
    return known.length?known.length===1?known[0]:null:candidates.length===1?candidates[0]:null;
  }
  function opeAttachmentNodes(composer){
    const area=composerArea(composer);
    if(!area)return [];
    const nodes=[...new Set([...composerAttachments(composer),...area.querySelectorAll('[data-testid="file-thumbnail"],[data-testid="file-preview"],[data-testid="attachment-preview"]')])].filter(n=>visible(n)&&!n.contains(composer));
    // Prefer a whole file chip over its nested remove control.
    return nodes.filter(n=>!nodes.some(other=>other!==n&&other.contains(n)));
  }
  // OPE V7.3.12: preserve five-second pre-Send checks; finish on the first
  // post-click UI submission transition instead of waiting for a later acknowledgement.
  // ChatGPT owns upload readiness; UI acceptance is not server-side receipt.
  async function retryOpeSend(inspect,attempt,report){
    const deadline=Date.now()+120000;
    let attempts=0;
    while(Date.now()<deadline){
      await sleep(5000);
      if(Date.now()>deadline)break;
      const state=inspect(attempts);
      if(state.confirmed){report(`OPE_SENT — ${state.confirmed}`);return state.confirmed;}
      if(attempts&&state.accepted){const evidence='submission transition observed (UI evidence)';report(`OPE_SENT — ${evidence}`);return evidence;}
      if(!state.button){report('OPE_SEND_RETRY — Send disabled or unavailable; retry in 5 seconds.');continue;}
      attempt(state.button);attempts++;
      report(`OPE_SEND_CLICKED — attempt ${attempts}; checking submission in 5 seconds.`);
      // A synchronous host transition can be acknowledged without another delay.
      const after=inspect(attempts);
      if(after.confirmed){report(`OPE_SENT — ${after.confirmed}`);return after.confirmed;}
      if(after.accepted){const evidence='submission transition observed (UI evidence)';report(`OPE_SENT — ${evidence}`);return evidence;}
    }
    throw new Error(`OPE submission transition not observed within 120 seconds (${attempts} Send clicks). Automatic retries stopped; inspect the chat before sending manually.`);
  }
  function stageOpeArchive(input,file){
    const transfer=new DataTransfer();transfer.items.add(file);
    input.files=transfer.files;
    if(input.files.length!==1||input.files[0].name!==file.name||input.files[0].size!==file.size)throw new Error('ZIP could not be staged in the upload input.');
    input.dispatchEvent(new Event('change',{bubbles:true,composed:true}));
  }
  async function runPlainRuleInjection(getPlans,family=null){
    const feedback=(text,kind)=>floatingFeedback(text,kind,family?familyButtons.get(family):floatingButton);
    if(injectionBusy||autoSaving||floatingRunning||folderClearing){if(!floatingRunning)feedback('SOLO: another operation is active. Try again when it finishes.','warning');return;}
    const attachmentMode=attachEnabled;
    const originHref=location.href,originPath=conversationPath(),initialComposer=findChatComposer();
    if(!originPath&&!blankRoute())return feedback('SOLO: current route is not a supported chat. Nothing injected.','warning');
    if(dictationInProgress()||groupBusy()||composerText(initialComposer).trim()||(family==='OPE'?opeAttachmentNodes(initialComposer):composerAttachments(initialComposer)).length)return feedback('SOLO: an empty composer and finished generation are required. Draft and attachments preserved.','warning');
    floatingRunning=true;injectionBusy=true;
    const started=Date.now(),trace=(msg,level='DEBUG')=>{if(advancedDebugActive()||level==='ERROR'||level==='WARN')line(`PLAIN +${Date.now()-started}ms ${msg}`,level);};
    let changed=false,submitting=false,boundPath=originPath,stage='PREPARE',sent=0,total=0,deferredCleanup=false;
    let stopOpeDraftWatch=()=>{};
    const navChanged=()=>{changed=true;};
    const visibilityChanged=()=>{if(document.visibilityState!=='visible')navChanged();};
    // SPA navigation can fire on Send without changing the conversation.
    // Only a different origin/path or a real history traversal invalidates it.
    const navStarted=event=>{
      const dest=event.destination?.url;if(!dest)return;
      try{
        const target=new URL(dest),current=new URL(location.href);
        if(target.origin===current.origin&&target.pathname===current.pathname)return;
        if(submitting&&!boundPath&&target.origin===current.origin&&/^\/(?:.*\/)?c\/[^/]+\/?$/.test(target.pathname))return;
        navChanged();
      }catch{navChanged();}
    };
    window.addEventListener('popstate',navChanged);window.addEventListener('pagehide',navChanged);window.navigation?.addEventListener('navigate',navStarted);document.addEventListener('visibilitychange',visibilityChanged);
    const cleanupNavigation=()=>{window.removeEventListener('popstate',navChanged);window.removeEventListener('pagehide',navChanged);window.navigation?.removeEventListener('navigate',navStarted);document.removeEventListener('visibilitychange',visibilityChanged);};
    const checkChat=()=>{
      if(changed||(boundPath?conversationPath()!==boundPath:(!submitting&&location.href!==originHref)))throw new Error('Current chat changed; injection stopped.');
      // A blank chat may acquire one conversation ID after Send. Bind the first
      // observed promotion and reject subsequent chat changes.
      if(submitting&&!boundPath){const path=conversationPath();if(path)boundPath=path;else if(!blankRoute()||location.href!==originHref)throw new Error('Current chat changed; injection stopped.');}
    };
    try{
      feedback(family?`SOLO: ${family} — reading its ${family==='RA'?'selected Read Aloud mode':family==='DOC'?'selected document creation mode':'public rule'}…`:`SOLO: Button Injection — reading selected rules…`,'busy');render();
      const plans=await getPlans();checkChat();
      total=plans.reduce((n,p)=>n+p.names.length,0);
      if(!total){feedback('SOLO: select at least one rule. Nothing sent.','warning');return;}
      if(total>MAX_RULE_SELECTION)throw new Error(`Selection exceeds ${MAX_RULE_SELECTION} rules.`);
      let rules=await preparePlans(plans);
      checkChat();
      if(rules.length!==total||rules.some(r=>typeof r.content!=='string'||!r.content.trim()))throw new Error('Missing or empty rule source; nothing sent.');
      // OPE alone requires the latest live local ZIP, even when its rule source is Remote.
      let archive=null,archiveStarted=false,opeDraftEdited=false;
      if(family==='OPE'){
        stage='ZIP_READ';feedback('SOLO: OPE — reading latest local ZIP…','busy');
        archive=await readOpeArchive();checkChat();
        trace(`ZIP_READ bytes=${archive.size}`);
      }
      // All source reads finish before touching the composer; no partial batches.
      rules=orderPlainGroupedRules(rules);
      const text=attachmentMode?buildAttachmentPrompt(rules,family):buildPlainGroupedMessage(rules,family);
      checkChat();
      let composer=null,area=null,attachmentStarted=false,attachmentNames=[];const id=crypto.randomUUID();
      let beforeUsers=null;
      const bindEmpty=async()=>{
        let last=null,lastArea=null,stable=0;
        const ready=await waitFor(()=>{
          checkChat();
          if(!document.hasFocus()||document.visibilityState!=='visible')throw new Error('Originating ChatGPT tab lost focus.');
          if(dictationInProgress()||groupBusy())throw new Error('Dictation or generation active. Nothing sent.');
          if(beforeUsers&&groupUsers().some(n=>!beforeUsers.has(n)))throw new Error('A new user turn appeared. Nothing further sent.');
          const next=findChatComposer(),nextArea=composerArea(next);
          if(!next||!nextArea||(!originPath&&chatMessages())){last=null;stable=0;return null;}
          if(composerText(next).trim()||(family==='OPE'?opeAttachmentNodes(next):composerAttachments(next)).length||nextArea.querySelector('[data-testid*="upload-progress"],[aria-label*="uploading" i]'))throw new Error('Composer not empty or attachment present. Draft preserved.');
          stable=next===last&&nextArea===lastArea?stable+1:1;last=next;lastArea=nextArea;
          return stable>=3?next:null;
        },3500);
        if(!ready)throw new Error('Current chat composer not ready after bounded wait. Nothing sent.');
        composer=ready;area=composerArea(ready);if(!beforeUsers)beforeUsers=new Set(groupUsers());
        return composer;
      };
      const guard=step=>{
        checkChat();
        if(!document.hasFocus()||document.visibilityState!=='visible')throw new Error('Originating ChatGPT tab lost focus. Nothing further sent.');
        if(groupUsers().some(n=>!beforeUsers.has(n))||findChatComposer()!==composer||composerArea(composer)!==area||!composer.isConnected||!area.isConnected||dictationInProgress()||groupBusy())throw new Error('Composer or chat changed; nothing further sent.');
        if(archiveStarted||attachmentStarted){
          if(opeDraftEdited)throw new Error('Operator draft edited by user during ZIP upload. Nothing sent.');
          // Do not gate on filename chips or transient DOM text layout.
          // Trusted draft edits are still rejected; ChatGPT controls Send.
        }else if((family==='OPE'?opeAttachmentNodes(composer):composerAttachments(composer)).length||area.querySelector('[data-testid*="upload-progress"],[aria-label*="uploading" i]'))throw new Error('ChatGPT staged an attachment instead of plain text, or an attachment was added. Staged content preserved; nothing further sent.');
        if(step==='empty'&&composerText(composer).trim())throw new Error('Composer is not empty. Draft preserved.');
        // No full-text pre-send comparison, as requested.
        if(step==='send'&&!composerText(composer).trim())throw new Error('Composer is empty after native paste. Nothing sent.');
      };
      stage='PASTE';feedback(`SOLO: ${total} rules — one grouped plain-text paste…`,'busy');
      if(advancedDebugActive()){
        for(const rule of rules)trace(`FILE ${rule.category}/${rule.name} version=${rule.version} bytes=${new TextEncoder().encode(rule.content).length} SHA256=${await groupHash(rule.content)} request=${id}`);
        trace(`GROUP_PAYLOAD rules=${total} chars=${text.length} bytes=${new TextEncoder().encode(text).length} request=${id}`);
      }
      await pastePlainRule(text,bindEmpty,guard,trace,value=>{stage=value;});guard('staged');
      if(attachmentMode){
        stage='ATTACH_UPLOAD';feedback('SOLO: attaching selected Markdown files…','busy');
        guard('staged');
        const input=markdownUploadInput(area);
        if(!input)throw new Error('Markdown upload input unavailable or ambiguous. Draft preserved.');
        const onDraftEdit=event=>{if(event.isTrusted&&(event.target===composer||composer.contains(event.target)||event.target?.matches?.('input[type="file"]')))opeDraftEdited=true;};
        const onAttachmentEdit=event=>{if(!event.isTrusted)return;const node=event.target instanceof Element?event.target.closest('button,[role="button"]'):null;if(node&&area.contains(node)&&/remove|delete|supprimer|retirer/i.test(`${node.getAttribute('aria-label')||''} ${node.getAttribute('data-testid')||''}`))opeDraftEdited=true;};
        document.addEventListener('beforeinput',onDraftEdit,true);document.addEventListener('input',onDraftEdit,true);document.addEventListener('change',onDraftEdit,true);document.addEventListener('click',onAttachmentEdit,true);
        stopOpeDraftWatch=()=>{document.removeEventListener('beforeinput',onDraftEdit,true);document.removeEventListener('input',onDraftEdit,true);document.removeEventListener('change',onDraftEdit,true);document.removeEventListener('click',onAttachmentEdit,true);};
        attachmentStarted=true;attachmentNames=stageMarkdownFiles(input,rules,archive);
        stage='ATTACH_READY';
        line(`Attachments staged: ${attachmentNames.length}. Waiting for uploads and Send.`,'STATUS');
        // Stop immediately after a manual or automatic Send click. The host
        // enables Send when its upload workflow is ready.
        let manualSend=false;
        const observeSend=event=>{
          if(!event.isTrusted)return;
          const button=plainSendControl(composerArea(findChatComposer())||area).button;
          if(button&&(event.target===button||button.contains(event.target))){
            manualSend=true;submitting=true;
          }
        };
        document.addEventListener('click',observeSend,true);
        try{
          const deadline=Date.now()+120000;
          let clicked=false;
          while(Date.now()<deadline){
            // A manual click can clear or replace the composer immediately.
            if(manualSend){clicked=true;break;}
            guard('staged');
            const current=findChatComposer(),send=plainSendControl(composerArea(current)||area);
            const uploadError=[...area.querySelectorAll('[data-testid*="upload-error"],[data-testid*="file-error"],[role="alert"],[data-state="error"]')]
              .some(n=>visible(n)&&/upload|file|attach|télévers|fichier|échec/i.test(n.textContent||n.getAttribute('aria-label')||''));
            if(uploadError)throw new Error('ChatGPT reported an attachment upload error. Draft preserved.');
            if(send.candidates===1&&send.button&&composerText(current).trim()){
              guard('send');stage='SEND_CLICK';submitting=true;
              line('Send enabled; clicking once and stopping the loop.','STATUS');
              send.button.click();clicked=true;break;
            }
            line('Send not ready; checking again in 5 seconds.','DEBUG');
            // Check for a manual click during the interval.
            const nextCheck=Date.now()+5000;
            while(!manualSend&&Date.now()<nextCheck)await sleep(100);
          }
          if(!clicked&&!manualSend)throw new Error('Send did not become available within 120 seconds. Draft preserved.');
          if(manualSend)line('Manual Send clicked; stopping the loop.','STATUS');
          sent=total;
        }finally{document.removeEventListener('click',observeSend,true);}
      }
      if(archive&&!attachmentMode){
        stage='ZIP_UPLOAD';feedback(`SOLO: OPE — attaching ${archive.name}…`,'busy');
        guard('staged');
        if(!composerText(composer).trim())throw new Error('Operator text missing after native paste. Nothing sent.');
        const input=opeUploadInput(area);
        if(!input)throw new Error('ZIP upload input unavailable or ambiguous. Nothing sent.');
        guard('staged');archiveStarted=true;
        // A user edit, file replacement or removal must not be sent by the loop.
        const onDraftEdit=event=>{if(event.isTrusted&&(event.target===composer||composer.contains(event.target)||event.target?.matches?.('input[type="file"]')))opeDraftEdited=true;};
        const onAttachmentEdit=event=>{if(!event.isTrusted)return;const node=event.target instanceof Element?event.target.closest('button,[role="button"]'):null;if(node&&area.contains(node)&&(/remove|delete|supprimer|retirer/i.test(`${node.getAttribute('aria-label')||''} ${node.getAttribute('data-testid')||''} ${node.getAttribute('title')||''}`)))opeDraftEdited=true;};
        document.addEventListener('beforeinput',onDraftEdit,true);document.addEventListener('input',onDraftEdit,true);document.addEventListener('change',onDraftEdit,true);document.addEventListener('click',onAttachmentEdit,true);
        stopOpeDraftWatch=()=>{document.removeEventListener('beforeinput',onDraftEdit,true);document.removeEventListener('input',onDraftEdit,true);document.removeEventListener('change',onDraftEdit,true);document.removeEventListener('click',onAttachmentEdit,true);};
        const userCount=groupUsers().length,assistantCount=groupTurns('assistant').length;
        let generationObserved=false;
        stageOpeArchive(input,archive);
        stage='OPE_SEND_RETRY';feedback('SOLO: OPE — checking Send every 5 seconds…','busy');
        const inspect=attempts=>{
          checkChat();
          if(opeDraftEdited)throw new Error('Operator draft or attachment edited by user; retries stopped.');
          const current=findChatComposer(),users=groupUsers(),busy=groupBusy();
          const cleared=!!current&&current.isConnected&&!composerText(current).trim();
          if(attempts){
            if(busy||groupTurns('assistant').length>assistantCount)generationObserved=true;
            if(users.length>userCount)return {confirmed:'new user turn observed (UI evidence)'};
            if(cleared&&generationObserved)return {confirmed:'composer cleared and generation observed (UI evidence)'};
            // Finish on the first post-click submission transition; no later
            // user-turn rendering or generation acknowledgement is required.
            if(cleared||generationObserved||!current||current!==composer||!composer.isConnected||!area.isConnected)return {accepted:true};
          }
          guard('staged');
          if([...area.querySelectorAll('[data-testid*="upload-error"],[data-testid*="file-error"],[role="alert"],[data-state="error"]')].some(n=>visible(n)&&/upload|file|attach|télévers|fichier|échec/i.test(n.textContent||n.getAttribute('aria-label')||'')))throw new Error('ZIP upload error reported by ChatGPT; retries stopped.');
          if(!composerText(composer).trim())throw new Error('Operator draft disappeared before Send; retries stopped.');
          const state=plainSendControl(area);
          return {button:state.candidates===1?state.button:null};
        };
        await retryOpeSend(inspect,send=>{
          guard('send');
          submitting=true;send.click();
        },msg=>line(msg,'STATUS'));
        sent=total;
      }
      if(!archive&&!attachmentMode){
      stage='SEND_READY';feedback(`SOLO: ${total} rules pasted — waiting for Send…`,'busy');
      let lastSendState='';
      const send=await waitFor(()=>{
        guard('staged');const state=plainSendControl(area),summary=`candidates=${state.candidates} ready=${state.ready}`;
        if(summary!==lastSendState){trace(`SEND_READY ${summary}`);lastSendState=summary;}
        return composerText(composer).trim()?state.button:null;
      },15000);
      if(!send||!send.isConnected||!area.contains(send)||send!==plainSendControl(area).button)throw new Error(`Send control unavailable or ambiguous (${lastSendState}). Draft preserved.`);
      guard('send');
      /* V7.3.2 confirmation flow — intentionally disabled in V7.3.3.
      const beforeDelivery={userCount:groupUsers().length,assistantCount:groupAssistants().length,stopObserved:false,assistantObserved:false};
      stage='DELIVERY_UNCONFIRMED';submitting=true;send.click();line('SOLO: Send clicked once; waiting for UI acknowledgement.','STATUS');trace(`SEND clicked ${id}`);
      let lastEvidence=null,lastEvidenceLog='';
      const evidence=await waitFor(()=>{
        checkChat();lastEvidence=plainDeliveryEvidence(beforeDelivery,text);
        const summary=JSON.stringify(lastEvidence);
        if(summary!==lastEvidenceLog){trace(`DELIVERY_SIGNALS ${summary}`);lastEvidenceLog=summary;}
        return lastEvidence.method?lastEvidence:null;
      },45000);
      if(!evidence)throw new Error(`Send acknowledgement unconfirmed (user turns before=${beforeDelivery.userCount}, now=${lastEvidence?.userCount??groupUsers().length}; composer cleared=${lastEvidence?.cleared??false}; generation observed=${beforeDelivery.stopObserved}; new assistant turn=${beforeDelivery.assistantObserved}; unexpected user turn=${lastEvidence?.conflict??false}). No automatic retry.`);
      sent=total;stage='SENT';
      line(`SOLO: Send acknowledged by UI (${evidence.method}); ${sent}/${total} rules submitted in one message.`,'STATUS');trace(`SENT method=${evidence.method} rules=${sent}/${total} request=${id}`);
      // Latch the acknowledgement: a Stop button or temporary assistant node may
      // disappear before storage finishes. Only chat identity and contradictory
      // new user-turn evidence can invalidate the subsequent bookkeeping.
      const stillSameSubmission=()=>{checkChat();const users=groupUsers(),delta=users.length-beforeDelivery.userCount;return delta<=0||(delta===1&&plainDeliveryMatches(users.at(-1),text));};
      stage='STATE_SAVE';
      if(!boundPath){await waitFor(()=>{checkChat();return boundPath;},15000);if(!boundPath)throw new Error('Send acknowledged; new chat identity unconfirmed. No active-state record saved.');}
      submitting=false;checkChat();
      if(!stillSameSubmission())throw new Error('Send acknowledged; a different user turn appeared. No active-state record saved.');
      const sentPlans=[...LOCAL_GROUPS,'remote'].map(category=>({category,names:rules.filter(r=>r.category===category).map(r=>r.name)}));
      await storeFloatingPlans(sentPlans,boundPath,stillSameSubmission);
      if(!stillSameSubmission())throw new Error('Send acknowledged; chat or user turn changed during bookkeeping. Check the saved state.');
      // No response-content parsing or wait for generation completion.
      stage='DONE';floatingFeedback(`SOLO: ${sent}/${total} rules submitted in one plain-text message. Review the response.`, 'success');
      */
      // For S, CTX, SCR and RA, a Send click remains the only completion criterion.
      stage='SEND_CLICK';submitting=true;send.click();sent=total;
      } // Non-OPE retains the original one-click submission path.
      const submission=++latestSubmission;
      trace(`SEND clicked ${id}`);
      stage='DONE';feedback(attachmentMode?`SOLO: ${sent} Markdown attachment(s) submitted — Send clicked.`:archive?`SOLO: OPE + ZIP submitted — Send accepted by UI.`:`SOLO: ${sent} rules submitted — Send clicked.`, 'success');
      // Persist only attempted submission metadata, separately from completion.
      // A blank route may acquire a conversation ID later. This bounded local
      // bookkeeping never holds the injection lock or tests delivery signals.
      const sentPlans=[...LOCAL_GROUPS,'remote'].map(category=>({category,names:rules.filter(r=>r.category===category).map(r=>r.name)}));
      const sameSubmission=()=>{if(submission!==latestSubmission)return false;checkChat();return true;};
      deferredCleanup=true;
      void (async()=>{
        try{
          if(!sameSubmission())return;
          if(!boundPath){await waitFor(()=>sameSubmission()&&boundPath,15000);}
          if(!sameSubmission())return;
          if(!boundPath){line('SOLO: Send clicked; no conversation ID available for submitted-state storage.','WARN');return;}
          submitting=false;
          await storeFloatingPlans(sentPlans,boundPath,sameSubmission,family);
          trace(`SUBMITTED_STATE saved rules=${sent}/${total} request=${id}`);
          render();
        }catch(e){line(`SOLO: Send clicked; submitted-state storage skipped or failed: ${e.message}`,'WARN');}
        finally{cleanupNavigation();}
      })();
    }catch(e){trace(`ERROR stage=${stage} sent=${sent}/${total}: ${e.message}`,'ERROR');feedback(`SOLO: ${sent}/${total} rules submitted by Send click. [${stage}] ${e.message}`,sent?'warning':'error');}
    finally{stopOpeDraftWatch();trace(`PERFORMANCE total=${Date.now()-started}ms stage=${stage} sent=${sent}/${total}`);if(!deferredCleanup)cleanupNavigation();floatingRunning=false;injectionBusy=false;render();}
  }
  // Dock the four movable units to the viewport's right edge. Each stored top
  // is a preference, not the temporary clamped position of a smaller window.
  const MASTER_GROUP_ORDER=Object.freeze(['OPE','SCR','CTX']);
  const MASTER_GROUP_POS_KEY='noxoz.solo.floatingInject.masterGroup.position.v1';
  const DOCK_GAP=6,MASTER_INSET=4;
  let masterGroup,masterGroupPosition;
  const dockTop=(saved,fallback)=>Number.isFinite(saved?.top)?saved.top:fallback;
  function dockUnits(){
    return [
      {name:'S',node:floatingButton,position:floatingPosition,key:FLOAT_POS_KEY},
      {name:'MASTER',node:masterGroup,position:masterGroupPosition,key:MASTER_GROUP_POS_KEY},
      ...['RA','DOC'].map(name=>({name,node:familyButtons.get(name),position:familyPositions.get(name),key:familyPositionKey(name)}))
    ].filter(unit=>unit.node&&unit.position).map(unit=>({...unit,height:unit.node.offsetHeight||34}));
  }
  function dockBounds(height){
    // Use the existing vertical safety margin when it fits; never persist a resize clamp.
    const margin=Math.min(VIEWPORT_MARGIN,Math.max(0,(innerHeight-height)/2));
    return {min:margin,max:Math.max(margin,innerHeight-height-margin)};
  }
  function clampDockTop(top,height){
    const {min,max}=dockBounds(height);
    return Math.max(min,Math.min(max,top));
  }
  function setDockTop(unit,top){unit.node.style.setProperty('top',top+'px','important');}
  function layoutDock(){
    const units=dockUnits().sort((a,b)=>a.position.top-b.position.top);
    if(!units.length)return;
    const total=units.reduce((sum,unit)=>sum+unit.height,0);
    // When vertical space allows, temporarily separate colliding units without
    // changing their stored positions. In a too-short window, keep each unit clamped.
    const margin=Math.min(VIEWPORT_MARGIN,Math.max(0,(innerHeight-total)/2));
    const gap=units.length>1?Math.max(0,Math.min(DOCK_GAP,(innerHeight-2*margin-total)/(units.length-1))):0;
    let tops=units.map(unit=>clampDockTop(unit.position.top,unit.height));
    if(total<=innerHeight&&tops.some((top,i)=>i>0&&top<tops[i-1]+units[i-1].height)){
      for(let i=1;i<units.length;i++)tops[i]=Math.max(tops[i],tops[i-1]+units[i-1].height+gap);
      const last=units.length-1;
      tops[last]=Math.min(tops[last],innerHeight-margin-units[last].height);
      for(let i=last-1;i>=0;i--)tops[i]=Math.min(tops[i],tops[i+1]-gap-units[i].height);
    }
    units.forEach((unit,i)=>setDockTop(unit,tops[i]));
    placeFloatingNotice();
  }
  function moveDockUnit(name,wanted){
    const units=dockUnits(),unit=units.find(item=>item.name===name);
    if(!unit)return;
    // A drag moves only its own unit; choose the nearest available vertical
    // slot if the requested position would obscure another trigger.
    const {min,max}=dockBounds(unit.height);
    const top=clampDockTop(wanted,unit.height);
    const peers=units.filter(item=>item.name!==name).map(item=>item.node.getBoundingClientRect()).sort((a,b)=>a.top-b.top);
    const candidates=[top,min,max,...peers.flatMap(rect=>[rect.bottom+DOCK_GAP,rect.top-DOCK_GAP-unit.height])];
    const fits=(value,gap)=>value>=min&&value<=max&&peers.every(rect=>value+unit.height+gap<=rect.top||value>=rect.bottom+gap);
    let valid=candidates.filter(value=>fits(value,DOCK_GAP));
    if(!valid.length)valid=[top,min,max,...peers.flatMap(rect=>[rect.bottom,rect.top-unit.height])].filter(value=>fits(value,0));
    const next=valid.length?valid.sort((a,b)=>Math.abs(a-top)-Math.abs(b-top))[0]:top;
    unit.position.top=next;setDockTop(unit,next);placeFloatingNotice();
  }
  function bindDockDrag(target,name,clickAction,feedbackButton=target){
    let gesture=null,suppressClick=false;
    target.addEventListener('pointerdown',event=>{
      if(event.button!==0||!event.isPrimary)return;
      const unit=dockUnits().find(item=>item.name===name);if(!unit)return;
      event.stopPropagation();suppressClick=false;
      gesture={id:event.pointerId,x:event.clientX,y:event.clientY,start:unit.node.getBoundingClientRect().top,dragged:false};
      target.setPointerCapture(event.pointerId);
    });
    target.addEventListener('pointermove',event=>{
      if(!gesture||gesture.id!==event.pointerId)return;
      const dx=event.clientX-gesture.x,dy=event.clientY-gesture.y;
      if(!gesture.dragged&&Math.hypot(dx,dy)<5)return;
      gesture.dragged=true;target.dataset.dragging='true';
      // Horizontal movement is never applied, but a horizontal drag must not inject.
      if(dy!==0)moveDockUnit(name,gesture.start+dy);
      else if(gesture.vertical)moveDockUnit(name,gesture.start);
      gesture.vertical=gesture.vertical||dy!==0;
      event.preventDefault();event.stopPropagation();
    });
    const endGesture=event=>{
      if(!gesture||gesture.id!==event.pointerId)return;
      suppressClick=gesture.dragged||event.type!=='pointerup';
      const moved=gesture.dragged&&gesture.vertical;gesture=null;delete target.dataset.dragging;
      if(target.hasPointerCapture(event.pointerId))target.releasePointerCapture(event.pointerId);
      event.stopPropagation();
      if(moved){
        const unit=dockUnits().find(item=>item.name===name);
        if(unit){
          const saved={top:unit.position.top};
          // Retain a legacy-compatible left value for the three independent buttons.
          if(name!=='MASTER')saved.left=unit.node.getBoundingClientRect().left;
          void chrome.storage.local.set({[unit.key]:saved}).catch(e=>floatingFeedback(`SOLO: ${name} position could not be saved: ${e.message}`,'warning',feedbackButton));
        }
      }
    };
    for(const type of ['pointerup','pointercancel','lostpointercapture'])target.addEventListener(type,endGesture);
    target.addEventListener('click',event=>{
      event.preventDefault();event.stopPropagation();
      if(suppressClick&&event.detail!==0){suppressClick=false;return;}
      suppressClick=false;if(event.isTrusted&&clickAction)void clickAction();
    });
  }
  function placeFloatingNotice(){
    if(!floatingNotice||floatingNotice.hidden)return;
    const anchor=floatingNoticeAnchor||floatingButton;if(!anchor)return;
    const rect=anchor.getBoundingClientRect(),nw=floatingNotice.offsetWidth,nh=floatingNotice.offsetHeight;
    let noticePos=generic.clampPosition({left:rect.right+6+nw<=innerWidth?rect.right+6:rect.left-nw-6,top:rect.top},nw,nh,innerWidth,innerHeight);
    // Avoid obscuring another trigger with the status toast.
    const peers=[floatingButton,...familyButtons.values()].filter(b=>b&&b!==anchor).map(b=>b.getBoundingClientRect());
    if(peers.some(r=>noticePos.left<r.right&&noticePos.left+nw>r.left&&noticePos.top<r.bottom&&noticePos.top+nh>r.top)){
      noticePos=generic.clampPosition({left:rect.left,top:rect.bottom+6+nh<=innerHeight?rect.bottom+6:rect.top-nh-6},nw,nh,innerWidth,innerHeight);
    }
    floatingNotice.style.setProperty('left',`${noticePos.left}px`,'important');floatingNotice.style.setProperty('top',`${noticePos.top}px`,'important');
  }
  async function initFloatingButton(){
    document.getElementById(FLOAT_ID)?.remove();document.getElementById(`${FLOAT_ID}-notice`)?.remove();
    document.getElementById(`${FLOAT_ID}-master`)?.remove();
    floatingButton=el('button','', 'S',document.documentElement);floatingButton.id=FLOAT_ID;floatingButton.type='button';
    floatingButton.title='Grouped plain-text SOLO injection in current chat (drag to move)';floatingButton.setAttribute('aria-label',floatingButton.title);
    floatingNotice=el('div','',null,document.documentElement);floatingNotice.id=`${FLOAT_ID}-notice`;floatingNotice.setAttribute('role','status');floatingNotice.setAttribute('aria-live','polite');floatingNotice.hidden=true;
    masterGroup=el('div','',null,document.documentElement);masterGroup.id=`${FLOAT_ID}-master`;masterGroup.setAttribute('role','group');masterGroup.setAttribute('aria-label','SOLO master families — OPE, SCR, CTX');
    // Build the master block in the requested visual order, then independent modes.
    for(const family of [...MASTER_GROUP_ORDER,'RA','DOC']){
      const id=`${FLOAT_ID}-${family.toLowerCase()}`;
      document.getElementById(id)?.remove();
      const grouped=MASTER_GROUP_ORDER.includes(family);
      const button=el('button','noxoz-solo-family-inject',family,grouped?masterGroup:document.documentElement);button.id=id;button.type='button';
      button.title=family==='DOC'?'Inject and activate selected SOLO document creation mode (drag to move)':family==='RA'?'Inject and activate selected SOLO Read Aloud mode (drag to move)':family==='OPE'?'Inject SOLO Operator and attach latest local ZIP in current chat (drag to move)':`Inject only SOLO ${family==='CTX'?'Contextualisation':family==='SCR'?'Scripting':'Operator'} in current chat (drag to move)`;button.setAttribute('aria-label',button.title);
      familyButtons.set(family,button);
      bindDockDrag(button,grouped?'MASTER':family,()=>injectCurrentChatFamily(family),button);
    }
    bindDockDrag(floatingButton,'S',injectCurrentChatFromFloating);
    // The blue frame is also a drag handle; it never submits a rule.
    bindDockDrag(masterGroup,'MASTER',null,familyButtons.get('OPE'));
    const keys=[FLOAT_POS_KEY,MASTER_GROUP_POS_KEY,...Object.keys(FAMILY_INJECTION).map(familyPositionKey)];
    let saved={};
    try{saved=await chrome.storage.local.get(keys);}catch(e){line(`Floating button positions unavailable: ${e.message}`,'WARN');}
    floatingPosition={top:dockTop(saved[FLOAT_POS_KEY],VIEWPORT_MARGIN)};
    // Migrate old per-family positions without rewriting the legacy storage.
    // Prefer OPE as the top button; fall back to SCR or CTX if OPE was not saved.
    const legacy=MASTER_GROUP_ORDER.map(family=>saved[familyPositionKey(family)]).findIndex(value=>Number.isFinite(value?.top));
    const defaultMasterTop=floatingPosition.top+(floatingButton.offsetHeight||34)+DOCK_GAP;
    const masterHeight=masterGroup.offsetHeight||122;
    const migratedTop=legacy<0?defaultMasterTop:saved[familyPositionKey(MASTER_GROUP_ORDER[legacy])].top-MASTER_INSET-legacy*40;
    masterGroupPosition={top:dockTop(saved[MASTER_GROUP_POS_KEY],migratedTop)};
    const defaultRaTop=masterGroupPosition.top+masterHeight+DOCK_GAP;
    familyPositions.set('RA',{top:dockTop(saved[familyPositionKey('RA')],defaultRaTop)});
    familyPositions.set('DOC',{top:dockTop(saved[familyPositionKey('DOC')],familyPositions.get('RA').top+(familyButtons.get('RA').offsetHeight||34)+DOCK_GAP)});
    layoutDock();
    window.addEventListener('resize',layoutDock,{passive:true});
    document.addEventListener('fullscreenchange',layoutDock);
  }
  // Refresh displayed category state on navigation only; never inject on navigation.
  function startContextMonitor(){
    let lastURL=location.href;
    const timer=setInterval(()=>{
      if(!chrome.runtime?.id||!root?.isConnected){clearInterval(timer);return;}
      if(location.href!==lastURL){
        if(injectionBusy)return;
        lastURL=location.href;
        blankStateId=crypto.randomUUID();
        publicRules.activeContextKey=localRepo.activeContextKey=categoryContext=null;
        publicRules.active=new Set();for(const category of LOCAL_GROUPS)localGroups[category].active=new Set();
        const context=chatContextKey();
        void ensureActiveRulesContext().then(loadCategoryActive).then(()=>{if(chatContextKey()===context)render();}).catch(e=>{if(chatContextKey()===context)status(e.message,'error');});
      }
    },150);
  }

  async function copyText(text) {
    try { await navigator.clipboard.writeText(text);return true; }
    catch {
      const node = el('textarea','solo-copy-buffer',null,root);
      node.value = text;
      node.select();
      const ok = document.execCommand('copy');
      node.remove();
      if (!ok) throw new Error('Clipboard access blocked by the browser.');
      return true;
    }
  }
  async function copyCI() {
    if (!ci.text) return status('Fetch CI first.','error');
    try {await copyText(ci.text); status('CI copied to clipboard.','success');}
    catch (error) {status(`Copy failed: ${error.message}`,'error');}
  }
  async function copyLogs() {
    try {await copyText(events.join('\n'));line('DEBUG log copied to clipboard.', 'DEBUG');status('Developer log copied.','success');}
    catch (error) {status(`Log copy failed: ${error.message}`,'error');}
  }
  async function saveLogs() {
    try {
      line('Save Log requested.', 'DEBUG');
      const result = await messageAsync({type:'SOLO_SAVE_DEBUG_LOG',content:events.join('\n')});
      if (!result?.ok) throw new Error(result?.error || 'Log download was not accepted.');
      line(`Log download accepted: ${result.filename}`, 'DEBUG');
      status(`Save Log requested: ${result.filename}`, 'success');
    } catch (error) {status(`Save Log failed: ${error.message}`, 'error');}
  }
  async function reloadExtension() {
    clearModeSecrets();render();
    status('Reloading extension and ChatGPT tabs...', 'busy');
    await saveLayout();
    line('Reload Ext clicked. DEBUG log will reset when this tab reloads.', 'DEBUG');
    try {
      // Exactly the ordering used by the working ChatGPT Export extension:
      // store the pending tab-refresh marker first, then request runtime.reload.
      // Waiting for the storage write prevents a lost marker on worker teardown.
      await chrome.storage.local.set({'noxoz.solo.pendingReload': {time:Date.now()}});
      const response = await messageAsync({type:'SOLO_DEV_RELOAD',restoreMode:ui.displayMode});
      if (!response?.ok) throw new Error(response?.error || 'Reload was rejected.');
      line('Reload acknowledged; new runtime will refresh ChatGPT tabs.', 'DEBUG');
    } catch (e) {
      // If the message fails, do not leave a stale reload marker.
      try { await chrome.storage.local.remove('noxoz.solo.pendingReload'); } catch {}
      status(`Reload failed: ${e.message}`, 'error');
    }
  }

  // Interact only with visible, non-extension ChatGPT controls.
  const visible = e => {
    if (!(e instanceof HTMLElement) || root?.contains(e)) return false;
    const cs = window.getComputedStyle(e);
    return cs.visibility !== 'hidden' && cs.display !== 'none' && e.getBoundingClientRect().width > 0 && e.getBoundingClientRect().height > 0;
  };
  const norm = s => (s || '').trim().replace(/\s+/g,' ').toLowerCase();
  const elementLabel = e => norm([e.getAttribute('aria-label'),e.getAttribute('title'),e.textContent].filter(Boolean).join(' '));
  const choose = (nodes, re) => [...nodes].filter(visible).find(e => re.test(elementLabel(e)));
  const clickable = (re) => choose(document.querySelectorAll('button,[role="button"],[role="menuitem"],[role="tab"]'),re);
  const clickNode = node => {if (!node) return false;node.click();return true;};
  const findAny = re => choose(document.querySelectorAll('button,[role="button"],[role="menuitem"],[role="tab"]'),re);
  const waitFor = async (factory, timeout=3400) => {
    const started = Date.now();
    while (Date.now()-started < timeout) {
      const found = factory(); if (found) return found;
      await sleep(110);
    }
    return null;
  };
  async function openSettingsUI() {
    // First detect already-open Custom Instructions panels.
    if (findCustomTarget().length) return 'existing';
    // A direct route is not guaranteed; open account menu, then Settings / Customize ChatGPT.
    const profile = choose(document.querySelectorAll('button,[role="button"],a'),/^(?:profile|account|user menu|open profile menu|open account menu|settings and help)/i)
      || [...document.querySelectorAll('button,[role="button"]')].filter(visible).find(e=>
        /profile|account|user-menu|sidebar-bottom|user-button/i.test([e.getAttribute('data-testid'),e.getAttribute('id'),e.className].join(' ')));
    if (profile) { clickNode(profile); line('Clicked account/profile menu.'); await sleep(240); }
    let settings = await waitFor(() => findAny(/^(?:settings|paramètres|customize chatgpt|personnaliser chatgpt)(?:$|\s)/i),2400);
    if (!settings) {
      // Some ChatGPT layouts show their account menu as a button with the account name.
      const side = [...document.querySelectorAll('nav button, aside button, [data-testid*="sidebar"] button')]
        .filter(visible).filter(e => !/new chat|search|projects|upgrade|library/i.test(elementLabel(e)));
      const last = side.at(-1);
      if (last) {clickNode(last);await sleep(220);settings = await waitFor(() => findAny(/^(?:settings|paramètres|customize chatgpt)(?:$|\s)/i),1700);}
    }
    if (!settings) throw new Error('Could not open account Settings. Open Settings > Personalization > Custom instructions manually, then click Apply CI again.');
    clickNode(settings);line('Clicked ChatGPT Settings.');await sleep(220);
    if (findCustomTarget().length) return 'opened';
    const personalization = await waitFor(() => findAny(/^(?:personalization|personalisation)(?:$|\s)/i),3500);
    if (personalization) {clickNode(personalization);line('Opened Personalization.');await sleep(210);}
    if (findCustomTarget().length) return 'opened';
    const custom = await waitFor(() => findAny(/custom instructions|customize chatgpt|instructions personnalisées|instructions personnalis/),3500);
    if (custom) {clickNode(custom);line('Opened Custom Instructions editor.');await sleep(210);}
    return 'opened';
  }
  function findCustomTarget() {
    // Restrict to visible settings/dialog textareas. Never target the ChatGPT message composer.
    const dialogs = [...document.querySelectorAll('[role="dialog"],dialog,[data-testid*="settings"],[data-testid*="personalization"]')].filter(visible);
    // Never use the normal ChatGPT composer as a fallback. Without a settings panel,
    // stop rather than risk replacing a chat prompt or unrelated textbox.
    let editors = dialogs.flatMap(d => [...d.querySelectorAll('textarea,[role="textbox"],[contenteditable="true"]')]);
    editors = editors.filter(visible).filter(e => !/prompt|composer|message input|ask chatgpt|send message/i.test([
      e.getAttribute('data-testid'), e.getAttribute('placeholder'), e.getAttribute('aria-label'), e.id].join(' ')));
    // Some settings render as a single textarea before Custom Instructions dialog is shown.
    return [...new Set(editors)];
  }
  const writeText = (element, value) => {
    element.focus();
    if (element instanceof HTMLTextAreaElement || element instanceof HTMLInputElement) {
      const setter = Object.getOwnPropertyDescriptor(
        element instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype,'value').set;
      setter.call(element,value);
      try {element.dispatchEvent(new InputEvent('input',{bubbles:true,inputType:'insertText',data:value}));}
      catch {element.dispatchEvent(new Event('input',{bubbles:true}));}
    } else if (element.isContentEditable) {
      // ChatGPT's composer is currently a contenteditable editor. Prefer a native
      // edit command because framework editors observe that event path more
      // reliably than a direct textContent assignment. Fall back safely.
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(element);
      selection.removeAllRanges();
      selection.addRange(range);
      let inserted = false;
      try { inserted = document.execCommand('insertText', false, value); } catch {}
      if (!inserted) {
        element.textContent = value;
        try {element.dispatchEvent(new InputEvent('input',{bubbles:true,inputType:'insertText',data:value}));}
        catch {element.dispatchEvent(new Event('input',{bubbles:true}));}
      }
      selection.removeAllRanges();
    } else throw new Error('Unsupported editable field.');
    element.dispatchEvent(new Event('change',{bubbles:true}));
  };
  const valueOf = e => 'value' in e ? e.value : e.textContent;
  async function applyCI() {
    if (!ci.text || ci.busy) return status('Fetch CI first.','error');
    const expectedText = ci.text;
    if (!window.confirm(`Replace your ChatGPT account Custom Instructions with ${ci.sourceVersion || 'the fetched SOLOLAST'} from ${ci.source || ui.ciSource}? No backup is created.`)) {
      status('CI replacement cancelled.','ready');return;
    }
    ci.busy = true;
    status('Checking current SOLOLAST and authenticated ChatGPT session...','busy');
    try {
      line('Session-based apply: refreshing the selected CI source and using page-origin authenticated request.', 'DEBUG');
      const result = await messageAsync({type:'SOLO_APPLY_CI_SESSION', expectedText,name:ci.selected,source:ci.source || ui.ciSource});
      if (result?.changed && result?.latest?.text) {
        ci.text = result.latest.text;ci.protected=result.latest.protected===true;
        ci.sourceVersion = result.latest.sourceVersion;
        ci.fetchedAt = result.latest.fetchedAt;
        ci.cacheAge = result.latest.cacheAge;
        line(`SOLOLAST changed before Apply: new version=${ci.sourceVersion || 'unknown'}; account not modified.`, 'WARN');
        status('SOLOLAST changed. Review fresh preview, then click Apply again.','warning');
        render(); return;
      }
      if (!result?.ok) {
        line(`Authenticated PATCH refused: stage=${result?.stage || 'unknown'}, authMethod=${result?.authMethod || 'n/a'}.`, 'DEBUG');
        throw new Error(result?.error || 'The authenticated update was refused.');
      }
      line(`Authenticated PATCH accepted: authMethod=${result.authMethod || 'n/a'}, independentlyVerified=${!!result.verified}, overwriteFallback=${!!result.overwriteFallbackUsed}.`, 'DEBUG');
      if (result.verified) {
        status(`Account CI overwritten and verified: ${ci.sourceVersion || 'SOLOLAST'}. Reloading page...`,'success');
        line('PATCH accepted; GET read-back matched BOTH CI fields. Reloading ChatGPT page so the updated account CI is active in the page session.', 'DEBUG');
        if(!(await persistLogs())){
          status('CI verified; page reload deferred because Developer log could not be saved. Reload manually when ready.','warning');
        }else setTimeout(() => window.location.reload(), 500);
      } else {
        status(`Server accepted CI ${ci.sourceVersion || ''}; read-back unavailable. Check account settings.`,'warning');
        line(result.note || 'PATCH echoed exact text; independent verification unavailable.', 'WARN');
      }
    } catch (error) {
      status(`Authenticated CI update failed: ${error.message}`,'error');
    } finally {ci.busy = false;}
  }

  function installShellGeometry() {
    generic.installGeometry(root,{
      mode:()=>ui.displayMode,
      clampSize:size=>generic.clampSize(ui.displayMode,size,innerWidth,innerHeight),
      applyResizeBox:(left,top,width,height)=>{Object.assign(geo(),{x:left,y:top,w:width,h:height});setGeometry();},
      applyPosition:({left,top})=>{Object.assign(geo(),{x:left,y:top});setGeometry();},
      saveCurrentPosition:()=>{},saveCurrentSize:()=>{},saveState:saveLayout,
      setSplit:value=>{ui.developerSplit=value;}
    });
  }
  async function init() {
    // A reload can leave an orphaned panel until the ChatGPT tab refreshes.
    const stalePanel = document.getElementById(ROOT_ID);
    if (stalePanel) {stalePanel.remove();line('Removed an orphaned panel from the old extension context.','DEBUG');}
    root = el('section','noxoz-solo-floating solo-hidden',null,document.documentElement);
    root.id=ROOT_ID;
    root.setAttribute('aria-label','NoXoZ SOLO Control Center');root.setAttribute('data-noxoz-ui','');
    root.addEventListener('click',genericActions);installShellGeometry();
    await restoreLogs();
    await loadLayout();
    await loadAdvancedLogging();
    await loadActiveRulesForCurrentChat();
    await restoreLocalRepository();
    await loadAutoConfig();
    await loadCategoryActive();
    panelVisible=false;
    try {
      const tab=await messageAsync({type:'SOLO_UI_TAB_GET'});
      if(MODES.includes(tab?.mode))assignMode(tab.mode);
      panelVisible=generic.shouldRestoreVisibility(ui.alwaysVisible,tab?.visible,false);
      const response=await messageAsync({type:'SOLO_CONSUME_RELOAD_RESTORE'});
      if(response?.ok && MODES.includes(response.mode)){assignMode(response.mode);panelVisible=true;}
    } catch(error){/* Default hidden if session state is unavailable. */}
    await messageAsync({type:'SOLO_UI_TAB_SET',mode:ui.displayMode,visible:panelVisible}).catch(()=>{});
    line(`SOLO Control Center v${VERSION} initialized; per-tab Developer log restored.`, 'DEBUG');
    line('Account CI, GitHub public SOLO, local categories and user-configured Button Injection ready.');
    render();
    window.addEventListener('resize',setGeometry,{passive:true});
    chrome.storage.onChanged.addListener((changes,area)=>{if(area!=='local')return;if(changes[STORAGE_KEY]){const next=changes[STORAGE_KEY].newValue?.alwaysVisible===true;if(next!==ui.alwaysVisible){ui.alwaysVisible=next;render();}}if(changes[ADVANCED_LOG_KEY]){advancedLogging=changes[ADVANCED_LOG_KEY].newValue===true;refreshDebugButtons();}if(changes[AUTO_KEY]){autoConfig=sanitizeAuto(changes[AUTO_KEY].newValue);ui.publicSource=autoConfig.publicSource;ui.modesSource=autoConfig.modesSource;render();}});
    await initFloatingButton();
    startContextMonitor();
  }
  const initPromise = init();
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if(message?.type==='SOLO_MODE_PASSWORD_CLEAR'){
      if(sender.id!==chrome.runtime.id){sendResponse({ok:false});return false;}
      clearModeSecrets();render();sendResponse({ok:true});return false;
    }
    if(message?.type==='SOLO_MODE_PASSWORD_SET'){
      const expected=chrome.runtime.getURL('mode-password.html');
      if(sender.id!==chrome.runtime.id||!sender.url||sender.url.split('?')[0]!==expected||typeof message.password!=='string'||message.password.length>1024||injectionBusy||modePreview.busy||localGroups.modes.busy||remoteModes.busy||modeComparison.busy){sendResponse({ok:false});return false;}
      clearModeSecrets(message.password);status(modePassword?'Protected mode password set for this tab.':'Protected mode password cleared.','success');render();sendResponse({ok:true});return false;
    }
    if (message?.type === 'SOLO_LOCAL_REPO_UPDATED') {
      initPromise.then(async () => {
        if(ci.source==='local')ci.text=null;
        resetComparison();
        localRepo.name = message.name || null;
        localRepo.handle = localRepo.name ? {kind:'directory'} : null;
        localRepo.permission = 'unknown';
        await restoreLocalRepository();
        if (Array.isArray(message.items)) localRepo.items = message.items.filter(i=>i.name!==CI_ALIAS_NAME&&!i.name.includes('_MODE_'));
        else localRepo.items = [];
        localGroups.private.items=[];localGroups.modes.items=Array.isArray(message.items)?message.items.filter(i=>MODE_NAME.test(modeMarkdownName(i.name))):[];
        await loadAutoConfig();
        if(localRepo.name&&(ui.mainTab==='private'||(ui.mainTab==='modes'&&ui.modesSource==='local')))await listLocalCategory(ui.mainTab);
        if(!localRepo.name)status('Local repository selection cleared.','success');
        else if(localRepo.permission==='granted')status(`Local repository selected: ${localRepo.name} · live access granted.`,'success');
        else if(message.windowsPersistentCheck)status('Windows repository read permission was not retained. Restore Local Folder Access and choose Allow on every visit if offered.','warning');
        else status(`Local repository: ${localRepo.name} · ${localRepo.permission}. Live access required for injection and Private.`,'warning');
        line(`Local repository selected using extension-origin picker: ${localRepo.name}.`, 'DEBUG');
        render();
        sendResponse({ok:true});
      }).catch(error => sendResponse({ok:false,error:error.message}));
      return true;
    }
    if (!['SOLO_TOGGLE_UI','SOLO_SHOW_UI','SOLO_HIDE_UI'].includes(message?.type)) return false;
    // Acknowledgement is essential to the Export-style recovery algorithm.
    initPromise.then(async () => {
      if (!root || !root.isConnected) throw new Error('Floating panel is missing.');
      const before = panelVisible;
      if (message.type === 'SOLO_TOGGLE_UI') panelVisible = !panelVisible;
      else panelVisible = message.type === 'SOLO_SHOW_UI';
      if(panelVisible&&!before){const proxy=uiProxy();generic.openRemembered(proxy,ui.displayMode);assignMode(generic.logicalMode(proxy));render();}
      root.classList.toggle('solo-hidden',!panelVisible);
      if(panelVisible)setGeometry();
      await saveLayout();
      line(`Toolbar ${message.type}: ${before ? 'visible' : 'hidden'} -> ${panelVisible ? 'visible' : 'hidden'}`, 'DEBUG');
      sendResponse({ok:true,visible:panelVisible,version:VERSION});
    }).catch(error => sendResponse({ok:false,error:String(error.message || error)}));
    return true;
  });
  initPromise.catch(e => console.error('[NoXoZ SOLO]',e));
})();
