/*
################################################################################
# SCRIPT INFORMATION
################################################################################
# Script Name       : content-solo.js
# Script Path       : /content-solo.js
# Project           : NoXoZ SOLO Control Center
# Author            : Bruno DELNOZ / NoXoZ.be
# Email             : bruno.delnoz@protonmail.com
# Version           : V6.0.3
# Date              : 2026-11-27
# Description       : 3-mode floating UI; account CI, GitHub public SOLO state sync, plus persistent local-repository public SOLO discovery.
# Changelog         : V6.0.3 - Verify logical new-chat transitions with reused SPA composers; add waiting diagnostics.
#                     V6.0.2 - New-chat composer isolation and 20-file attachment ceiling.
#                     V6.0.1 - Restore visible rule checkboxes; no injection logic change.
#                     V6.0.0 - Local Public/Private/Modes and independent Auto Inject / manual RELOAD.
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

  const VERSION = '6.0.3';
  const REPO_URL = 'https://github.com/bdelnoz/regles_contextualisation';
  const DONATE_URL = 'https://donate.stripe.com/6oUdRbfsifpQ8DzbbWfQI00';
  const RAW_URL = 'https://github.com/bdelnoz/regles_contextualisation/blob/main/_CUSTINST_SOLOLAST_CUSTOM_INSTRUCTIONS.md';
  const PUBLIC_RULE_PREFIX = '_RULES_SOLOLAST_';
  const STORAGE_KEY = 'noxoz_solo_control_center_v103_ui'; // Keep validated geometry across upgrades.
  const ACTIVE_RULES_KEY_PREFIX = 'noxoz_solo_active_public_rules_v300:';
  const ACTIVE_LOCAL_RULES_KEY_PREFIX = 'noxoz_solo_active_local_rules_v403:';
  const ROOT_ID = 'noxoz-solo-rc-root';
  const generic = window.NoXoZGenericUI;
  const genericConfig = window.NoXoZGenericUIConfig;
  if (!generic || !genericConfig) throw new Error('NoXoZ Generic UI modules were not loaded.');
  const VIEWPORT_MARGIN = Number(genericConfig.safeMargin) || 8;
  const MODES = generic.ORDER;
  const STORAGE_GEOMETRY_KEY = `${genericConfig.storageNamespace}.geometry.v1`;
  const DEFAULTS = {
    displayMode: 'mini', view:'user', size:'mini', collapsed:false,
    mainTab:'public', publicSource:'local',
    geometry: {
      button: {x:null,y:null,w:50,h:26},
      mini: {x:null,y:null,w:126,h:null},
      maxiUser: {x:null,y:null,w:261,h:null},
      maxiDev: {x:null,y:null,w:261,h:null}
    }
  };
  const ui = structuredClone(DEFAULTS);
  let panelVisible = false;
  const events = []; // Ephemeral session only: reset on every tab load / runtime reinjection.
  const ci = {text: null, url: RAW_URL, fetchedAt: null, busy: false, sourceVersion: null, cacheAge: null};
  const publicRules = {items: [], selected: new Set(), active: new Set(), activeContextKey: null, busy: false, applying: false, listedAt: null, commitSha: null};
  const remotePreview = {items: [], busy: false};
  const localRepo = {handle: null, name: null, permission: 'unknown', items: [], selected:new Set(), active:new Set(), activeContextKey:null, busy: false, applying:false, listedAt: null};
  const LOCAL_GROUPS = ['public','private','modes'];
  const localGroups = {public:localRepo,private:{items:[],selected:new Set(),active:new Set(),busy:false},modes:{items:[],selected:new Set(),active:new Set(),busy:false}};
  const MAX_MESSAGE_ATTACHMENTS=20;
  const autoCount=config=>LOCAL_GROUPS.reduce((n,c)=>n+config[c].length,0);
  const AUTO_KEY='noxoz_solo_auto_inject_v600';
  const CATEGORY_ACTIVE_KEY='noxoz_solo_category_active_v600:';
  const PUBLIC_AUTO_NAMES=['_RULES_SOLOLAST_CONTEXTUALISATION.md','_RULES_SOLOLAST_SCRIPTING.md','_RULES_SOLOLAST_RULESOPERATOR.md'];
  let autoConfig={public:[],private:[],modes:[]};
  let injectionBusy=false, autoSaving=false, autoContext=null, categoryContext=null;
  let statusText = 'Ready';
  let statusKind = 'ready';
  let root, content, footer, statusArea, logOutput;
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
  const line = (message, severity = 'INFO') => {
    // Developer diagnostics exist only while Maxi Developer is active.
    // User and Mini modes do not silently accumulate a hidden DEBUG history.
    if (!debugActive()) return;
    const formatted = `${stamp()} [${severity}] ${message}`;
    events.push(formatted);
    if (events.length > 500) events.splice(0, events.length - 500);
    if (severity === 'ERROR') console.error('[SOLO DEBUG]', formatted);
    else if (severity === 'WARN') console.warn('[SOLO DEBUG]', formatted);
    else console.debug('[SOLO DEBUG]', formatted);
    if (logOutput) {logOutput.textContent = events.join('\n'); logOutput.scrollTop = logOutput.scrollHeight;}
  };
  const status = (text, kind = 'ready') => {
    statusText = text;
    statusKind = kind;
    if (statusArea) { statusArea.textContent = `Status: ${text}`; statusArea.dataset.kind = kind; }
    line(text, kind === 'error' ? 'ERROR' : 'STATUS');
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
        mainTab:ui.mainTab,publicSource:ui.publicSource,
        geometry:structuredClone(ui.geometry)
      }});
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
      if (data.geometry) {
        for (const mode of MODES) geometryValid(data.geometry[mode],ui.geometry[mode]);
      } else {
        // Migrate pre-v5.0.2 saved positions, without sharing User and Developer afterwards.
        geometryValid(data.mini,ui.geometry.mini);
        geometryValid(data.user,ui.geometry.maxiUser);
        geometryValid(data.developer,ui.geometry.maxiDev);
      }
      // A normal refresh is intentionally hidden. Only explicit Reload X restores mode.
    } catch (e) {line(`Layout defaults in use: ${e.message}`, 'WARN');}
  };
  const bounds = () => ({w:Math.max(30,window.innerWidth),h:Math.max(30,window.innerHeight)});
  const minWidth = mode => Number(genericConfig.modes?.[mode]?.minWidth) || 24;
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
    const safeW=Math.max(24,b.w-2*VIEWPORT_MARGIN),safeH=Math.max(24,b.h-2*VIEWPORT_MARGIN);
    const defaultWidth = mode==='button'?50:(mode==='mini'?126:261);
    const width=clamp(Number(m.w)||defaultWidth,Math.min(minWidth(mode),safeW),safeW);
    // MINI defaults to its natural content height; after manual resize it is fixed.
    let height=null;
    if (mode==='maxiUser'||mode==='maxiDev') height=clamp(Number(m.h)||safeH,Math.min(minHeight(mode),safeH),safeH);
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
    const pos=generic.clampPosition({left:m.x,top:m.y},width,actualHeight,b.w,b.h);
    m.x=pos.left;m.y=pos.top;
    Object.assign(root.style,{left:`${m.x}px`,top:`${m.y}px`});
  };
  const setDisplayMode = mode => {
    if (!MODES.includes(mode)||mode===ui.displayMode) return;
    const proxy={mode:ui.size,dev:isDev()};
    generic.applyLogicalMode(proxy,mode);
    ui.displayMode=mode;
    ui.view=proxy.dev?'developer':'user';
    ui.size=proxy.mode==='button'?'button':proxy.mode;
    line(`Display level changed to ${mode}`, 'DEBUG');
    render();
    void saveLayout();
  };
  const createTop = () => {
    if (isButton()) {
      const shell=el('div','solo-button-shell',null,root);
      btn('S','SOLO Control Center - compact button',()=>setDisplayMode('mini'),shell,'solo-button-exp');
      const advance=btn('>','Expand BUTTON to MINI',()=>setDisplayMode('mini'),shell,'noxoz-ui-arrow');
      advance.setAttribute('aria-label','Next display level: Mini');
      attachDrag(shell);
      return;
    }
    const head=el('div','solo-head',null,root);
    const title=el('div','solo-heading',isMini()?'SOLO Control':`SOLO Control Center @NoXoZ.be - v${VERSION}`,head);
    title.title='Drag SOLO Control Center';
    // Attach drag to the whole header; navigation and Reload X stop pointer propagation.
    attachDrag(head);
    const row=el('div','solo-head-controls',null,head);
    if (isDev()) btn('Reload X','Reload extension and restore MAXI DEV',reloadExtension,row,'solo-reload');
    // Never show separate Mini, Maxi, User or Dev mode-switch buttons. The adjacent
    // chevrons provide the exact BUTTON -> MINI -> MAXI USER -> MAXI DEV sequence.
    const nav=el('div','noxoz-ui-nav',null,row);
    nav.setAttribute('role','group');
    nav.setAttribute('aria-label','SOLO display level controls');
    const previous=generic.previous(ui.displayMode);
    const next=generic.next(ui.displayMode);
    const back=btn('<',previous?`Previous display level: ${previous}`:'Smallest display level',()=>{if(previous)setDisplayMode(previous);},nav,'noxoz-ui-arrow');
    back.disabled=!previous;
    back.setAttribute('aria-label','Previous display level');
    const forward=btn('>',next?`Next display level: ${next}`:'Largest display level',()=>{if(next)setDisplayMode(next);},nav,'noxoz-ui-arrow');
    forward.disabled=!next;
    forward.setAttribute('aria-label','Next display level');
  };
  const statusBar = (parent, mini=false) => {
    statusArea = el('div',mini?'solo-status solo-status-mini':'solo-status',`Status: ${statusText}`,parent);
    statusArea.dataset.kind = statusKind;
  };
  const addDonate = parent => linkButton(isMini()?'♡ Support ♡':'♡ Click to Support This Project ♡', 'Support via Stripe', DONATE_URL,parent,'solo-donate');
  const addAttribution = parent => el('div','solo-attribution',`@NoXoZ.be · v${VERSION}`,parent);

  const displayRuleName = name => name.startsWith(PUBLIC_RULE_PREFIX)
    ? name.slice(PUBLIC_RULE_PREFIX.length).replace(/\.[^.]+$/u, '')
    : name;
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
    publicRules.activeContextKey = key;
    localRepo.activeContextKey = key;
    try {
      const localKey = `${ACTIVE_LOCAL_RULES_KEY_PREFIX}${location.origin}${statePath()}`;
      const stored = await chrome.storage.local.get([key,localKey]);
      publicRules.active = new Set(Array.isArray(stored[key]) ? stored[key].filter(name => typeof name === 'string' && name.startsWith(PUBLIC_RULE_PREFIX)) : []);
      localRepo.active = new Set(Array.isArray(stored[localKey]) ? stored[localKey].filter(name => typeof name === 'string' && name.startsWith(PUBLIC_RULE_PREFIX)) : []);
      publicRules.selected = new Set(publicRules.active);
      localRepo.selected = new Set(localRepo.active);
      line(`Loaded public/local SOLO active state: ${publicRules.active.size}/${localRepo.active.size} rule(s).`, 'DEBUG');
    } catch (error) {
      publicRules.active = new Set();
      localRepo.active = new Set();
      line(`Could not load active SOLO state: ${error.message}`, 'WARN');
    }
  }

  async function saveLocalActiveRulesForCurrentChat(names) {
    const clean = [...new Set(names)].filter(name => typeof name === 'string' && name.startsWith(PUBLIC_RULE_PREFIX));
    const key = `${ACTIVE_LOCAL_RULES_KEY_PREFIX}${location.origin}${statePath()}`;
    await chrome.storage.local.set({[key]:clean});
    localRepo.activeContextKey = chatContextKey();
    localRepo.active = new Set(clean);
    return clean;
  }

  async function saveActiveRulesForCurrentChat(names) {
    const key = chatContextKey();
    const clean = [...new Set(names)].filter(name => typeof name === 'string' && name.startsWith(PUBLIC_RULE_PREFIX));
    await chrome.storage.local.set({[key]: clean});
    publicRules.activeContextKey = key;
    publicRules.active = new Set(clean);
    return clean;
  }


  async function ensureActiveRulesContext(preserveSelection = false) {
    const key = chatContextKey();
    if (key === publicRules.activeContextKey) return;
    const wanted = preserveSelection ? new Set(publicRules.selected) : null;
    const wantedLocal = preserveSelection ? new Set(localRepo.selected) : null;
    await loadActiveRulesForCurrentChat();
    await restoreLocalRepository();
    if (wanted) publicRules.selected = wanted;
    if (wantedLocal) localRepo.selected = wantedLocal;
    line('Chat context changed; public SOLO active-state baseline reloaded.', 'DEBUG');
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
      line(`Local repository status failed: ${error.message}`, 'WARN');
    }
  }

  async function selectLocalRepositoryFolder() {
    try {
      status('Opening secure extension folder selector...','busy');
      const result = await messageAsync({type:'SOLO_OPEN_LOCAL_REPO_PICKER'});
      if (!result?.ok) throw new Error(result?.error || 'Could not open local repository folder selector.');
      status('Select your local repository in the extension folder selector.','ready');
    } catch (error) {
      status(`Local repository selection failed: ${error.message}`,'error');
    }
  }

  function localDisplayName(name) {
    return name.replace(/^_RULES_SOLOLAST_|^_MODE_SOLOLAST_|^_RULES_PRIVATE_SOLO\d+_/,'').replace(/\.md$/i,'').replaceAll('_',' ');
  }
  function sanitizeAuto(value) {
    const result={public:[],private:[],modes:[]};
    for(const category of LOCAL_GROUPS) if(Array.isArray(value?.[category])) {
      const prefix=category==='public'?'_RULES_SOLOLAST_':category==='private'?'_RULES_PRIVATE_':'_MODE_SOLOLAST_';
      result[category]=[...new Set(value[category].filter(n=>typeof n==='string'&&n.startsWith(prefix)&&n.endsWith('.md')&&!/[\\/]/.test(n)&&n.length<=180))];
      if(category==='public') result.public=result.public.filter(n=>PUBLIC_AUTO_NAMES.includes(n));
    }
    return result;
  }
  async function loadAutoConfig() {
    autoConfig=sanitizeAuto((await chrome.storage.local.get(AUTO_KEY))[AUTO_KEY]);
  }
  async function setAutoRule(category,name,checked) {
    if(autoSaving) return;
    autoSaving=true;
    try {
      await loadAutoConfig();
      const next=new Set(autoConfig[category]);
      if(checked) next.add(name); else next.delete(name);
      const value=sanitizeAuto({...autoConfig,[category]:[...next]});
      if(checked && autoCount(value)>MAX_MESSAGE_ATTACHMENTS)throw new Error(`Maximum ${MAX_MESSAGE_ATTACHMENTS} files across Public, Private and Modes. Deselect another file first.`);
      await chrome.storage.local.set({[AUTO_KEY]:value});
      autoConfig=value;
      status('Auto Inject preferences saved for future new chats.','success');
    } catch(e) {status(`Auto Inject preferences could not be saved: ${e.message}`,'error');}
    finally {autoSaving=false;render();}
  }
  function renderAutoSection(parent,category) {
    const section=el('div','solo-auto-section',null,parent);
    el('div','solo-section-label',`AUTO INJECT — LOCAL (${autoCount(autoConfig)}/${MAX_MESSAGE_ATTACHMENTS})`,section);
    const names=category==='public'?PUBLIC_AUTO_NAMES:[...new Set([...localGroups[category].items.map(r=>r.name),...autoConfig[category]])];
    if(!names.length) el('p','solo-hint','List local files to configure Auto Inject.',section);
    for(const name of names) {
      const row=el('label','solo-auto-row',null,section);
      const check=el('input','solo-rule-check',null,row);
      check.type='checkbox';check.checked=autoConfig[category].includes(name);check.disabled=autoSaving;
      check.addEventListener('change',()=>void setAutoRule(category,name,check.checked));
      const text=el('span','',localDisplayName(name),row);text.title=name;
    }
    el('div','solo-hint','New chats only. Manual Apply is independent. Live folder access required.',section);
  }
  async function loadCategoryActive() {
    const key=chatContextKey();
    if(categoryContext===key)return;
    const record=conversationPath()?(await chrome.storage.local.get(CATEGORY_ACTIVE_KEY+location.origin+conversationPath()))[CATEGORY_ACTIVE_KEY+location.origin+conversationPath()]:null;
    if(chatContextKey()!==key)throw new Error('Chat changed while reading local state.');
    for(const category of ['private','modes']) {
      const group=localGroups[category];group.active=new Set(Array.isArray(record?.[category])?record[category]:[]);group.selected=new Set(group.active);
    }
    categoryContext=key;
  }
  async function listLocalCategory(category='public') {
    const group=localGroups[category];if(group.busy)return;
    group.busy=true;status(`Listing local ${category} SOLO files...`,'busy');
    try {
      await loadCategoryActive();
      const result=await messageAsync({type:'SOLO_LOCAL_REPO_LIST',category});
      if(!result?.ok)throw new Error(result?.error||'Local listing failed.');
      localRepo.name=result.name||localRepo.name;localRepo.handle=localRepo.name?{kind:'directory'}:null;
      localRepo.permission=result.permission||'granted';
      group.items=result.items||[];
      const available=new Set(group.items.map(r=>r.name));group.selected=new Set([...group.selected].filter(n=>available.has(n)));
      group.listedAt=new Date().toISOString();
      status(`Local ${category}: ${group.items.length} file(s) · ${localRepo.permission==='snapshot'?'snapshot, reselect for fresh files':'live'}.`,'success');
    } catch(e){status(`Local ${category} listing failed: ${e.message}`,'error');}
    finally{group.busy=false;render();}
  }
  async function listLocalPublicRules(){return listLocalCategory('public');}
  function renderLocalPublicRules(parent){renderLocalCategory(parent,'public');}
  function renderLocalCategory(parent,category){
    const group=localGroups[category], label=category==='modes'?'SOLO Modes':`${category==='public'?'Public':'Private'} SOLO Rules`;
    el('div','solo-section-label',`LOCAL ${label.toUpperCase()}`,parent);
    btn('Select Local Repository Folder','Select or restore read access to the local repository root',selectLocalRepositoryFolder,parent,'solo-secondary solo-wide');
    el('div','solo-hint',localRepo.name?`Selected local repo: ${localRepo.name} · ${localRepo.permission}`:'No local repository selected yet.',parent);
    const listButton=btn(`List ${label} from Local Repo`,'Read matching files from the selected local repository',()=>void listLocalCategory(category),parent,'solo-primary solo-wide');
    listButton.disabled=group.busy;
    renderAutoSection(parent,category);
    el('div','solo-section-label','MANUAL INJECTION',parent);
    if(!group.items.length)el('p','solo-hint','List local files first. No GitHub access is used.',parent);
    const list=el('div','solo-rule-list solo-local-rule-list',null,parent);
    for(const rule of group.items){
      const selected=group.selected.has(rule.name);
      const row=el('label',`solo-rule-row solo-local-rule-row${selected?' solo-rule-selected':''}`,null,list);row.title=rule.name;
      row.setAttribute('aria-selected',String(selected));
      const checkbox=el('input','solo-rule-check',null,row);checkbox.type='checkbox';checkbox.checked=selected;
      checkbox.addEventListener('change',()=>{if(checkbox.checked)group.selected.add(rule.name);else group.selected.delete(rule.name);render();});
      const text=el('span','solo-rule-text',null,row);el('strong','solo-rule-name',localDisplayName(rule.name),text);
      el('span','solo-rule-meta',`${rule.version||'version unknown'} · ${humanBytes(rule.size||0)} · LOCAL`,text);
    }
    const actions=el('div','solo-actions solo-rule-actions',null,parent);
    btn('Select All','Select all listed files for manual Apply',()=>{group.selected=new Set(group.items.map(r=>r.name));render();},actions,'solo-secondary');
    btn('Clear','Clear only manual selection',()=>{group.selected.clear();render();},actions,'solo-secondary');
    const apply=btn(`Apply Selected (${group.selected.size})`,'Explicit manual load / RELOAD; deselected files in this category are deactivated',()=>void applyLocalCategory(category),actions,'solo-primary');
    apply.disabled=injectionBusy||publicRules.applying||(!group.selected.size&&!group.active.size&&!(category==='public'&&publicRules.active.size));
  }

  function renderPublicRules(parent) {
    el('div','solo-section-label','PUBLIC SOLO RULES',parent);
    btn('List Public SOLO Rules from GitHub','Discover every public file whose name starts with _RULES_SOLOLAST_',listPublicRules,parent,'solo-primary solo-wide');
    const hint = el('div','solo-hint','Live GitHub Contents API · prefix: _RULES_SOLOLAST_',parent);
    hint.title = REPO_URL;
    if (!publicRules.items.length) {
      el('p','solo-hint solo-guidance','Click List Public SOLO Rules from GitHub to discover the current public SOLOLAST files.',parent);
      return;
    }

    const list = el('div','solo-rule-list',null,parent);
    for (const rule of publicRules.items) {
      const selected = publicRules.selected.has(rule.name);
      const row = el('label',`solo-rule-row${selected ? ' solo-rule-selected' : ''}`,null,list);
      row.title = rule.name;
      row.setAttribute('aria-selected', selected ? 'true' : 'false');
      const checkbox = el('input','solo-rule-check',null,row);
      checkbox.type = 'checkbox';
      checkbox.checked = selected;
      checkbox.addEventListener('change', () => {
        if (checkbox.checked) publicRules.selected.add(rule.name);
        else publicRules.selected.delete(rule.name);
        render();
      });
      const text = el('span','solo-rule-text',null,row);
      const name = el('strong','solo-rule-name',displayRuleName(rule.name),text);
      name.title = rule.name;
      const metaText = `${rule.version || 'version unknown'} · ${humanBytes(rule.size || 0)} · ${String(rule.sha || '').slice(0,10)}`;
      const meta = el('span','solo-rule-meta',metaText,text);
      meta.title = `Version / size / Git blob: ${metaText}`;
    }
    const row = el('div','solo-actions solo-rule-actions',null,parent);
    btn('Select All','Select every listed public SOLO rule',()=>{publicRules.selected=new Set(publicRules.items.map(r=>r.name));render();},row,'solo-secondary');
    btn('Clear','Clear public SOLO rule selection',()=>{publicRules.selected.clear();render();},row,'solo-secondary');
    const apply = btn(`Apply Selected (${publicRules.selected.size})`,'Original GitHub immutable-link Apply: request model-side reading',applySelectedPublicRules,row,'solo-primary');
    apply.disabled = (publicRules.selected.size === 0 && publicRules.active.size === 0 && localRepo.active.size === 0) || publicRules.applying;
    const download = btn(`Download and Apply (${publicRules.selected.size})`,'Fetch current immutable GitHub file bytes and attach newly selected .md files to this ChatGPT chat',downloadAndApplyPublicRules,parent,'solo-primary solo-wide solo-download-apply');
    download.disabled = publicRules.applying || (publicRules.selected.size === 0 && publicRules.active.size === 0 && localRepo.active.size === 0);
    if (remotePreview.items.length) {
      el('div','solo-section-label','DOWNLOADED RULE PREVIEW',parent);
      for (const rule of remotePreview.items) {
        const detail=el('details','solo-remote-rule-preview',null,parent);
        const summary=el('summary','',`${displayRuleName(rule.name)} · ${rule.version||'unknown'} · ${humanBytes(rule.size)} · ${String(rule.sha||'').slice(0,10)}`,detail);
        summary.title=rule.name;
        el('pre','solo-rule-snippet',(rule.content||'').slice(0,1700),detail);
      }
    }
  }

  // Browser-like top-level Maxi tabs. Only the selected panel is rendered;
  // the existing complete CI/Remote/Local functions are retained below.
  function selectMainTab(name) {
    if (!['public','private','modes','ci'].includes(name)) return;
    ui.mainTab = name;
    line(`Maxi tab selected: ${name}.`,'DEBUG');
    render();
    saveLayout();
  }
  function selectPublicSource(source) {
    if (!['local','remote'].includes(source)) return;
    ui.publicSource = source;
    line(`Public SOLO source selected: ${source}.`,'DEBUG');
    render();
    saveLayout();
  }
  function renderMaxiTabs(parent) {
    const bar = el('div','solo-tab-bar',null,parent);
    bar.setAttribute('role','tablist');
    const tabs = [['public','Public'],['private','Private'],['modes','Modes'],['ci','Custom Instructions']];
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
    about.textContent = `NoXoZ SOLO Control Center v${VERSION}. Maxi tabs: Public (Local/Remote), Private, Modes and Custom Instructions. Auto Inject is local only, with independent per-category preferences and manual RELOAD. Remote GitHub actions remain read-only and unchanged.`;
  }

  function renderAccountCI(parent) {
    el('div','solo-section-label','ACCOUNT CUSTOM INSTRUCTIONS',parent);
    btn('Update Account Custom Instructions','Fetch the current SOLOLAST Custom Instructions through the GitHub Contents API',fetchCI,parent,'solo-primary solo-wide');
    const hint = el('div','solo-hint','Current GitHub blob · read-only source',parent);
    hint.title = RAW_URL;
    if (ci.text) {
      const stampText = ci.fetchedAt ? new Date(ci.fetchedAt).toLocaleTimeString('en-GB',{hour12:false}) : 'now';
      el('div','solo-section-label',`PREVIEW · ${ci.sourceVersion || 'version unknown'} · ${ci.text.length} chars · ${stampText}`,parent);
      const area = el('textarea','solo-preview',null,parent);
      area.value = ci.text;
      area.readOnly = true;
      area.setAttribute('aria-label','Latest fetched Custom Instructions preview');
      const row = el('div','solo-actions',null,parent);
      btn('Apply CI (Session)','Update account CI automatically using the signed-in ChatGPT session',applyCI,row,'solo-primary');
      btn('Copy CI','Copy fetched Custom Instructions',copyCI,row,'solo-secondary');
    } else {
      el('p','solo-hint solo-guidance','Fetch the current account instructions first. Nothing is modified automatically.',parent);
    }

  }

  function renderMini() {
    const body = el('div','solo-mini-body',null,root);
    btn('Update Custom Instructions','Fetch the latest public account Custom Instructions',fetchCI,body,'solo-primary solo-wide');
    if (ci.text) {
      btn('Apply CI','Update account CI automatically via signed-in session',applyCI,body,'solo-primary solo-wide');
      btn('Copy CI','Copy Custom Instructions',copyCI,body,'solo-wide');
    }
    btn('Public Rules','Open Maxi and list current public SOLO rules from GitHub',async()=>{ui.mainTab='public';ui.publicSource='remote';setDisplayMode('maxiUser');await listPublicRules();},body,'solo-primary solo-wide');
    if (publicRules.selected.size || publicRules.active.size) btn(`Apply Rules (${publicRules.selected.size})`,'Synchronize the selected public SOLO rules with the current chat',applySelectedPublicRules,body,'solo-primary solo-wide');
    const total=LOCAL_GROUPS.reduce((n,c)=>n+autoConfig[c].length,0);
    btn(`Auto Inject: ${total?total+' selected':'OFF'}`,'Open local Auto Inject settings',()=>{ui.mainTab='public';ui.publicSource='local';setDisplayMode('maxiUser');},body,'solo-secondary solo-wide');
    statusBar(body,true);
    addAttribution(body);
    addDonate(body);
  }
  function renderMaxi() {
    statusBar(root);
    content = el('div','solo-content',null,root);
    contentSection(content);
    footer = el('div','solo-footer',null,root);
    addDonate(footer);
    if (isDev()) {
      const head = el('div','solo-dev-head',null,footer);
      el('strong','', 'DEVELOPER MODE',head);
      btn('Copy Log','Copy current session DEBUG log',copyLogs,head,'solo-dev-log-btn');
      btn('Save Log','Save current session DEBUG log as .log file',saveLogs,head,'solo-dev-log-btn');
      logOutput = el('pre','solo-dev-log',events.join('\n'),footer);
    }
    addHandles();
  }
  function render() {
    if (!root) return;
    root.replaceChildren();
    root.className = '';
    root.classList.add('noxoz-solo-floating');
    root.classList.toggle('solo-hidden', !panelVisible);
    statusArea = null;
    logOutput = null;
    createTop();
    if (isButton()) { /* Button shell is already rendered by createTop. */ }
    else if (isMini()) {renderMini(); addHandles();}
    else renderMaxi();
    setGeometry();
  }

  function toggleAbout() {
    const panel = root.querySelector('#noxoz-solo-about');
    if (!panel) return;
    panel.hidden = !panel.hidden;
    line(panel.hidden?'About hidden':'About displayed');
  }
  function messageAsync(message) {
    return new Promise((resolve,reject) => {
      try {
        chrome.runtime.sendMessage(message, result => {
          const error = chrome.runtime.lastError;
          if (error) return reject(new Error(error.message));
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
    status('Fetching latest public CI...','busy');
    render();
    try {
      line('New GitHub Contents API request: no-store + unique cache-buster; current main blob required.', 'DEBUG');
      const result = await messageAsync({type:'SOLO_GET_CI'});
      if (!result?.ok) throw new Error(result?.error || 'No response from background worker.');
      ci.text = result.text;
      ci.url = result.url;
      ci.fetchedAt = result.fetchedAt;
      const parsed = ci.text.match(/(?:CUSTOM INSTRUCTIONS\s+SOLO|\bCI)\s*0*(\d{1,5})\b/i);
      ci.sourceVersion = result.sourceVersion || (parsed ? `CI${parsed[1].padStart(3,'0')}` : null);
      ci.cacheAge = result.cacheAge || null;
      const sourceSha = result.sourceSha ? result.sourceSha.slice(0,12) : 'n/a';
      line(`Fetched ${ci.text.length} characters from current SOLOLAST blob; version=${ci.sourceVersion || 'unknown'}, blob=${sourceSha}, fetched=${ci.fetchedAt}`, 'DEBUG');
      // SOLOLAST is the authority, regardless of the historical CI revision
      // number. A new fetch replaces any older preview, including rollbacks.
      status(`CI loaded: ${ci.sourceVersion || 'version unknown'} · preview before replacement`, 'success');
      render();
    } catch (error) { status(`CI fetch failed: ${error.message}`,'error');render(); }
    finally {ci.busy = false;}
  }
  async function listPublicRules() {
    if (publicRules.busy) return;
    await ensureActiveRulesContext(false);
    publicRules.busy = true;
    const previousSelected = new Set(publicRules.selected);
    publicRules.items = [];
    remotePreview.items = [];
    publicRules.commitSha = null;
    status('Listing current public SOLO rules...','busy');
    render();
    try {
      const result = await messageAsync({type:'SOLO_LIST_PUBLIC_RULES'});
      if (!result?.ok) throw new Error(result?.error || 'No response from GitHub rule discovery.');
      const available = new Set(result.rules.map(rule => rule.name));
      publicRules.selected = new Set([...previousSelected].filter(name => available.has(name)));
      publicRules.items = result.rules;
      publicRules.listedAt = result.fetchedAt;
      publicRules.commitSha = result.commitSha;
      line(`Public rule discovery: ${result.rules.length} file(s), commit=${String(result.commitSha || '').slice(0,12)}.`, 'DEBUG');
      for (const rule of result.rules) line(`Rule listed: ${rule.name}, version=${rule.version || 'unknown'}, blob=${String(rule.sha || '').slice(0,12)}, bytes=${rule.size}.`, 'DEBUG');
      status(`Public SOLO rules listed: ${result.rules.length}.`,'success');
    } catch (error) {
      publicRules.items = [];
      publicRules.selected.clear();
      publicRules.commitSha = null;
      status(`Public SOLO list failed: ${error.message}`,'error');
    } finally {
      publicRules.busy = false;
      render();
    }
  }

  function buildPublicRulesStateSyncPrompt(rules, commitSha, previousActiveNames, desiredNames) {
    const previous = new Set(previousActiveNames);
    const desired = new Set(desiredNames);
    const ruleMap = new Map(rules.map(rule => [rule.name, rule]));
    const added = [...desired].filter(name => !previous.has(name));
    const kept = [...desired].filter(name => previous.has(name));
    const removed = [...previous].filter(name => !desired.has(name));

    const describe = names => names.length ? names.map(name => `- ${name}`).join('\n') : '- none';
    const addedSources = added.map((name,index) => {
      const rule = ruleMap.get(name);
      if (!rule) return `${index + 1}. ${name}\n   Metadata unavailable; do not claim this rule was loaded.`;
      return [
        `${index + 1}. ${rule.name}`,
        `   Detected version: ${rule.version || 'unknown'}`,
        `   Git blob SHA: ${rule.sha}`,
        `   Immutable GitHub source: ${rule.blobUrl}`
      ].join('\n');
    }).join('\n');

    return [
      'Synchronize the active public SOLO rule set for THIS CURRENT CHAT.',
      '',
      'This message is an explicit user request. The selected rules below are the complete desired active public SOLO set after this action.',
      '',
      'RULES TO DEACTIVATE / UNLOAD FOR FUTURE REPLIES:',
      describe(removed),
      '',
      'For every rule listed above, stop applying its instructions from this point forward. Do not use those deselected SOLO rules for future replies unless the user explicitly selects/applies them again. Historical chat messages remain in the conversation; this is a functional deactivation, not deletion of chat history.',
      '',
      'RULES TO KEEP ACTIVE WITHOUT RELOADING:',
      describe(kept),
      '',
      'Do not reload rules in the KEEP list. They are already active in this chat.',
      '',
      'RULES TO LOAD / APPLY NOW:',
      addedSources || '- none',
      '',
      'For each rule in the LOAD/APPLY list, open the exact immutable GitHub source, read the COMPLETE file, and apply its instructions to this current conversation. Do not rely on a cached earlier revision. Do not claim a rule is loaded unless you actually read it fully.',
      '',
      'DESIRED ACTIVE PUBLIC SOLO SET AFTER THIS ACTION:',
      describe([...desired]),
      '',
      `GitHub main commit selected by the extension: ${commitSha || 'not required for unload-only action'}`,
      '',
      'After processing, confirm the rules that were newly loaded, kept active, and deactivated. Do not reapply deselected rules.'
    ].join('\n');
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

  async function appendPromptPreservingDraft(composer, prompt) {
    // Never select the existing editable contents: only append at the end.
    const before = composerText(composer);
    const marker = prompt.slice(0, Math.min(85, prompt.length));
    if (before.includes(prompt)) return before; // Previous partial send: do not duplicate.
    if (before.includes(marker)) throw new Error('SOLO instructions are already partly in the draft. No duplicate was inserted.');
    if (dictationInProgress()) throw new Error('Dictation is still active. Stop it first; the current transcript has been preserved.');
    const suffix = (before.trim() ? '\n\n' : '') + prompt;
    composer.focus();
    if (composer instanceof HTMLTextAreaElement || composer instanceof HTMLInputElement) {
      const setter = Object.getOwnPropertyDescriptor(composer instanceof HTMLTextAreaElement ?
        HTMLTextAreaElement.prototype : HTMLInputElement.prototype, 'value').set;
      setter.call(composer, before + suffix);
      composer.dispatchEvent(new InputEvent('input', {bubbles:true, inputType:'insertText', data:suffix}));
    } else if (composer.isContentEditable) {
      const selection = window.getSelection();
      const oldRange = selection.rangeCount ? selection.getRangeAt(0).cloneRange() : null;
      const range = document.createRange();
      range.selectNodeContents(composer);
      range.collapse(false);
      selection.removeAllRanges();
      selection.addRange(range);
      let inserted = false;
      try { inserted = document.execCommand('insertText', false, suffix); }
      finally {
        selection.removeAllRanges();
        if (oldRange) try { selection.addRange(oldRange); } catch {}
      }
      // No innerHTML/textContent fallback here: that would destroy Lexical or
      // ProseMirror nodes, attachments, rich text and Voice Control transcript.
      if (!inserted) throw new Error('ChatGPT editor refused the append-only operation. Original draft preserved.');
    } else throw new Error('Unsupported composer; original draft preserved.');
    await sleep(220);
    const after = composerText(composer);
    const normalize = str => str.replace(/\s+/g, ' ').trim();
    if ((before.trim() && !normalize(after).includes(normalize(before))) || !normalize(after).includes(normalize(marker)))
      throw new Error('Composer append could not be verified; not sending. Check the preserved draft.');
    return before;
  }

  async function sendPromptToCurrentChat(text,guard=null) {
    if(guard)guard('before-append');
    const composer = await waitFor(()=>{if(guard)guard('before-append');return findChatComposer();}, 3500);
    if (!composer) throw new Error('ChatGPT composer was not found.');
    if(guard)guard('before-append');
    if (dictationInProgress()) throw new Error('Voice dictation is active. Complete it first; no draft or attachment was changed.');
    const beforeMessages = document.querySelectorAll('[data-message-author-role="user"]').length;
    const draft = await appendPromptPreservingDraft(composer,text);
    // Check shortly after append, before submission, in case voice transcription
    // or a competing extension updated the composer concurrently.
    await sleep(280);
    const currentText = composerText(composer);
    const normalize = str => str.replace(/\s+/g,' ').trim();
    if (dictationInProgress() || (draft.trim() && !normalize(currentText).includes(normalize(draft))) ||
        !normalize(currentText).includes(normalize(text.slice(0,Math.min(text.length,85)))))
      throw new Error('Composer changed during Apply. Nothing was submitted; original user content takes priority.');
    const sendButton = await waitFor(() => {
      if(guard)guard('before-send',text);
      const candidates = [...(guard?.automatic?composerArea(composer):document).querySelectorAll('button[data-testid="send-button"],button[aria-label*="Send" i],button[aria-label*="Envoyer" i]')];
      return candidates.find(button => visible(button) && !button.disabled && !root?.contains(button)) || null;
    }, 4000);
    if (!sendButton) throw new Error('ChatGPT send button was not available. Draft and attached files are preserved.');
    if(guard)guard('before-send',text);
    if(guard?.automatic && (!sendButton.isConnected || !composerArea(composer)?.contains(sendButton)))throw new Error('Send control no longer belongs to the new chat.');
    if(guard?.automatic)guard.submitting=true;
    sendButton.click();
    const confirmed = await waitFor(() => {
      const nowMessages = document.querySelectorAll('[data-message-author-role="user"]').length;
      if(guard){
        const token=text.match(/SOLO request ID: ([a-f0-9-]+)/)?.[1];
        if(token)return [...document.querySelectorAll('[data-message-author-role="user"]')].some(n=>n.textContent.includes(token))?true:null;
      }
      return nowMessages > beforeMessages ? true : null;
    }, 7500);
    if (!confirmed) throw new Error('ChatGPT did not confirm message delivery; inspect the composer before retrying.');
  }

  async function applySelectedPublicRules() {
    if (publicRules.applying || injectionBusy) return;
    await ensureActiveRulesContext(true);
    const names = [...publicRules.selected];
    const previousActive = [...publicRules.active];
    const previousLocal = [...localRepo.active];
    if (!names.length && !previousActive.length && !previousLocal.length) return status('Select at least one public SOLO rule.','error');

    const desired = new Set(names);
    const previous = new Set(previousActive);
    const added = names.filter(name => !previous.has(name));
    const removed = previousActive.filter(name => !desired.has(name));
    const kept = names.filter(name => previous.has(name));

    publicRules.applying = true;
    status(`Synchronizing public SOLO state: ${names.length} active · ${removed.length} unload...`,'busy');
    render();
    try {
      let result = {ok:true, rules:[], commitSha:null};
      if (names.length) {
        result = await messageAsync({type:'SOLO_PREPARE_PUBLIC_RULES', names});
        if (!result?.ok) throw new Error(result?.error || 'Could not refresh selected public SOLO rules.');
        for (const rule of result.rules) line(`Apply source refreshed: ${rule.name}, version=${rule.version || 'unknown'}, blob=${String(rule.sha || '').slice(0,12)}, bytes=${rule.size}.`, 'DEBUG');
      }

      let prompt = buildPublicRulesStateSyncPrompt(result.rules || [], result.commitSha, previousActive, names);
      if (previousLocal.length) prompt += `\n\nALSO DEACTIVATE ALL PREVIOUSLY ATTACHED LOCAL SOLO RULE SOURCES: ${previousLocal.join(', ')}. GitHub is now the selected source. Do not use previously uploaded local attachments unless explicitly selected again.`;
      await sendPromptToCurrentChat(prompt+'\nScope: Public SOLO rules only. Keep all Private rules and Modes unchanged.');
      await sleep(300);
      await saveActiveRulesForCurrentChat(names);
      if (previousLocal.length) await saveLocalActiveRulesForCurrentChat([]);
      status(`SOLO state synchronized: ${names.length} active · ${removed.length+previousLocal.length} deactivated.`,'success');
      line(`Active SOLO state sync sent: added=${added.length}, kept=${kept.length}, removed=${removed.length}, desired=${names.length}, commit=${String(result.commitSha || '').slice(0,12) || 'n/a'}.`, 'DEBUG');
      if (removed.length) line(`Deactivated: ${removed.join(', ')}`, 'DEBUG');
      if (added.length) line(`Newly requested: ${added.join(', ')}`, 'DEBUG');
    } catch (error) {
      status(`Public SOLO Apply failed: ${error.message}`,'error');
    } finally {
      publicRules.applying = false;
      render();
    }
  }

  // Download-and-Apply is intentionally separate from the validated GitHub
  // immutable-link Apply. Fresh main -> immutable commit -> exact file bytes.
  // Selected files are attached through the same ChatGPT upload path as Local.
  async function downloadAndApplyPublicRules() {
    if (publicRules.applying || injectionBusy) return;
    // Never start a new attachment upload while Voice Control is recording.
    if (dictationInProgress()) return status('Voice dictation is active. Stop recording before Apply; existing draft preserved.','warning');
    await ensureActiveRulesContext(true);
    const names=[...publicRules.selected];
    const prevRemote=[...publicRules.active];
    const prevLocal=[...localRepo.active];
    if (!names.length && !prevRemote.length && !prevLocal.length)
      return status('Select at least one public SOLO rule.','error');
    const newlySelected=names.filter(name=>!publicRules.active.has(name));
    publicRules.applying=true;
    remotePreview.items=[];
    status(`Downloading ${names.length} GitHub rule file(s) for attachment...`,'busy');
    render();
    try {
      let result={ok:true,rules:[],commitSha:null};
      if (names.length) {
        // An explicit Download and Apply always downloads/attaches the complete
        // desired selection; the prompt still suppresses reread of kept rules.
        result=await messageAsync({type:'SOLO_DOWNLOAD_PUBLIC_RULES',names});
        if (!result?.ok || !Array.isArray(result.rules) || result.rules.length!==names.length)
          throw new Error(result?.error||'Could not download every selected public SOLO rule.');
        if (result.rules.some(rule=>typeof rule.content!=='string'||!rule.content.trim()))
          throw new Error('A selected GitHub rule was empty; Apply aborted.');
        remotePreview.items=result.rules.map(rule=>({name:rule.name,version:rule.version,size:rule.size,sha:rule.sha,content:rule.content}));
        for (const rule of result.rules)
          line(`GitHub attachment downloaded: ${rule.name} v=${rule.version} size=${rule.size} commit=${String(result.commitSha).slice(0,12)} blob=${String(rule.sha).slice(0,12)}.`,'DEBUG');
        await attachLocalRuleFiles(result.rules);
      }
      const prompt=buildDownloadedPublicRulesStateSyncPrompt(result.rules,prevRemote,prevLocal,names,result.commitSha);
      await sendPromptToCurrentChat(prompt+'\nScope: Public SOLO rules only. Keep all Private rules and Modes unchanged.');
      await sleep(300);
      await saveActiveRulesForCurrentChat(names);
      await saveLocalActiveRulesForCurrentChat([]);
      const removed=new Set([...prevRemote,...prevLocal].filter(name=>!names.includes(name)));
      status(`GitHub Download and Apply sent: ${names.length} active; ${removed.size} deactivated.`,'success');
      line(`GitHub download Apply: downloaded=${names.length}, newlyActive=${newlySelected.length}, kept=${names.length-newlySelected.length}, unloaded=${removed.size}.`,'DEBUG');
    } catch(error) {
      status(`GitHub Download and Apply failed: ${error.message}`,'error');
    } finally {
      publicRules.applying=false;
      render();
    }
  }

  function buildDownloadedPublicRulesStateSyncPrompt(rules,previousRemote,previousLocal,desiredNames,commitSha) {
    const old=new Set(previousRemote), desired=new Set(desiredNames);
    const added=rules.map(rule=>rule.name).filter(name=>!old.has(name));
    const kept=desiredNames.filter(name=>old.has(name));
    const removed=[...new Set([...previousRemote,...previousLocal])].filter(name=>!desired.has(name));
    const list=names=>names.length?names.map(name=>'- '+name).join('\n'):'- none';
    const sources=rules.map(rule=>`- ${rule.name} | ${rule.version||'unknown'} | ${rule.size} bytes | blob ${rule.sha} | attached downloaded .md file`).join('\n');
    return [
      'Synchronize the SOLO rules for THIS CURRENT CHAT using the actual attached GitHub-downloaded files.',
      '',
      'This is an explicit user Apply request. Treat the checked rules as the complete desired SOLO rule set.',
      'The extension itself downloaded the rule file bytes from an immutable GitHub commit.',
      'Read each newly selected file from beginning to EOF. Do NOT fetch or resolve GitHub URLs yourself; the file bytes are already attached. Do NOT reread rules in the KEEP set.',
      'Do not claim rules loaded until attachments were fully read.',
      '',
      'RULES TO DEACTIVATE FOR FUTURE REPLIES:',list(removed),
      'Stop applying the deselected families. Existing conversation history is not deleted.',
      'PREVIOUS LOCAL SOURCE FAMILIES TO DEACTIVATE:',list(previousLocal),
      'RULES TO KEEP ACTIVE WITHOUT RELOAD:',list(kept),
      'Do NOT reload the KEEP list.',
      'DOWNLOADED RULE FILES ATTACHED (including kept rules; do not reread kept rules):',sources||'- none',
      'RULES TO LOAD NOW:',list(added),
      'DESIRED ACTIVE SOLO RULES AFTER THIS ACTION:',list(desiredNames),
      `GitHub commit pinned by extension: ${commitSha||'no new download on this action'}`,
      '',
      'Confirm only rules actually read to EOF, previously active rules kept and rules deactivated.'
    ].join('\n');
  }

  // Browser-local public SOLO rules cannot be opened by ChatGPT through a
  // file:// path. Attach the selected real file bytes to the ChatGPT composer;
  // the model can then read the complete attachments without any GitHub DNS.
  function findChatFileInput(scope=document) {
    const candidates = [...scope.querySelectorAll('input[type="file"]')]
      .filter(input => !root?.contains(input) && !input.hasAttribute('webkitdirectory'))
      // Never target ChatGPT's image-only or avatar upload controls.
      .filter(input => !/^(?:image\/[^,]+(?:,image\/[^,]+)*)$/i.test((input.accept || '').replace(/\s+/g,'')));
    const score = input => {
      const a = (input.accept || '').toLowerCase();
      return (input.multiple ? 5 : 0) + (/\.md|\.txt|\.pdf|text|application\/|\*/.test(a) ? 3 : 0);
    };
    return candidates.sort((a,b) => score(b) - score(a))[0] || null;
  }

  async function attachLocalRuleFiles(rules,guard=null) {
    if (!rules.length) return;
    const composer = await waitFor(()=>{if(guard)guard('before-attach');return findChatComposer();}, 3500);
    if (!composer) throw new Error('ChatGPT composer not found for local rule attachments.');
    checkAttachmentBudget(composer,rules.length);
    const scope=guard?.automatic?composerArea(composer):document;
    if(!scope)throw new Error('New-chat composer container not found.');
    // A pre-existing draft is intentional: preserve it and append SOLO on send.
    let input = findChatFileInput(scope);
    if (!input) {
      // ChatGPT lazily creates its file input after the composer '+' is clicked.
      const buttons = [...scope.querySelectorAll('button,[role="button"]')].filter(visible);
      const add = buttons.find(node=> /attach|upload|add files|add photos|joindre|fichier|ajouter/i.test(elementLabel(node))) ||
        buttons.find(node=>/plus|add|\+/i.test(elementLabel(node)) && !root?.contains(node));
      if(guard)guard('before-attach');
      if (add) add.click();
      input = await waitFor(()=>{if(guard)guard('before-attach');return findChatFileInput(scope);}, 2500);
    }
    if (!input) throw new Error('ChatGPT file upload control is unavailable. No Apply message was sent.');
    if (rules.length>1 && !input.multiple) throw new Error('ChatGPT file upload control does not support multiple attachments.');
    // Inspect only attachment chips inside the current composer form. Old
    // messages in conversation history may mention those same filenames.
    const uploadArea = composer.closest('form') || input.closest('form') || composer.parentElement?.parentElement;
    const attachmentNodes = uploadArea ? [...uploadArea.querySelectorAll('[data-testid*="attachment"],[data-testid*="file-chip"],[data-testid*="file-item"],[aria-label*="attachment" i]')]
      .filter(node => !node.contains(composer)) : [];
    const presentFiles = attachmentNodes.map(node => [node.getAttribute('aria-label'),node.textContent].filter(Boolean).join(' '));
    const duplicates = rules.filter(rule=>presentFiles.some(label=>label.includes(rule.name)));
    if (duplicates.length) throw new Error(`SOLO file(s) already attached: ${duplicates.map(r=>r.name).join(', ')}. Existing files were not replaced.`);
    const data = new DataTransfer();
    for (const rule of rules) {
      if (typeof rule.content!=='string' || !rule.content.trim()) throw new Error(`Empty local rule source: ${rule.name}`);
      const file = new File([rule.content],rule.name,{type:'text/markdown',lastModified:rule.modified || Date.now()});
      data.items.add(file);
    }
    // The browser picker input is transient. Its FileList is not the existing
    // ChatGPT attachment collection; React keeps already-uploaded files in UI state.
    if(guard)guard('before-attach');
    checkAttachmentBudget(composer,rules.length);
    if(!input.isConnected || (guard?.automatic&&!scope.contains(input)))throw new Error('Upload control no longer belongs to the new chat.');
    input.files = data.files;
    input.dispatchEvent(new Event('input',{bubbles:true}));
    input.dispatchEvent(new Event('change',{bubbles:true}));
    // React/ChatGPT processes the upload asynchronously. Require visible
    // attachment names and an enabled send button before sending the prompt.
    const attached = await waitFor(()=> {
      if(guard?.automatic)guard('uploading');
      const form = composer.closest('form') || input.closest('form') || composer.parentElement?.parentElement;
      const inComposer = form?.innerText || '';
      return rules.every(rule=>inComposer.includes(rule.name)) ? true : null;
    }, 25000);
    if (!attached) throw new Error('Selected local files were not confirmed as attached. No Apply message was sent.');
    // Allow ChatGPT to finish its normal asynchronous upload lifecycle.
    await sleep(900);
    const uploaded = await waitFor(()=> {
      if(guard?.automatic)guard('uploading');
      const uploadPending = [...document.querySelectorAll('[aria-label*="uploading" i],[aria-label*="upload in progress" i],[data-testid*="upload-progress"]')]
        .some(node=>!root?.contains(node));
      if(uploadPending) return null;
      const button = [...scope.querySelectorAll('button[data-testid="send-button"],button[aria-label*="Send" i],button[aria-label*="Envoyer" i]')]
        .find(button=>visible(button) && !button.disabled && !root?.contains(button));
      return button || null;
    }, 25000);
    if (!uploaded) throw new Error('ChatGPT has not completed local file upload. No Apply message was sent.');
  }

  // V6 Local injection coordinator. Requested state is not a claim that the model obeyed.
  function conversationPath(){return /^\/(?:.*\/)?c\/[^/]+\/?$/.test(location.pathname)?location.pathname.replace(/\/$/,''):null;}
  function blankRoute(path=location.pathname){return path==='/' || /^\/g\/g-[^/]+(?:\/project)?\/?$/.test(path);}
  function chatMessages(){return document.querySelectorAll('[data-message-author-role="user"],[data-message-author-role="assistant"]').length;}
  function composerArea(composer){return composer?.closest('form')||composer?.parentElement?.parentElement||null;}
  function composerAttachments(composer){
    const area=composerArea(composer);
    if(!area)return [];
    // Prefer specific per-file chips, not the enclosing attachment list or upload button.
    const chips=[...area.querySelectorAll('[data-testid="attachment"],[data-testid*="file-chip"],[data-testid*="file-item"],[data-testid*="attachment-item"],[data-testid*="attachment-chip"]')].filter(n=>!n.contains(composer)&&visible(n));
    const leaves=chips.filter(n=>!chips.some(other=>other!==n&&n.contains(other)));
    const remove=[...area.querySelectorAll('button[aria-label*="Remove file" i],button[aria-label*="Remove attachment" i],button[aria-label*="Supprimer le fichier" i],button[aria-label*="Supprimer la pièce jointe" i],button[data-testid*="remove-attachment"]')].filter(visible);
    return [...leaves,...remove.filter(n=>!leaves.some(chip=>chip.contains(n)))];
  }
  function checkAttachmentBudget(composer,added){
    const existing=composerAttachments(composer).length;
    if(existing+added>MAX_MESSAGE_ATTACHMENTS)throw new Error(`Attachment limit: ${existing} existing + ${added} selected exceeds ${MAX_MESSAGE_ATTACHMENTS}. No files added.`);
  }
  function isBlankComposer(){const c=findChatComposer();return !!c&&!chatMessages()&&!composerText(c).trim()&&!dictationInProgress()&&!composerAttachments(c).length;}
  function sortPublic(names){return [...names].sort((a,b)=>{const rank=n=>{const i=PUBLIC_AUTO_NAMES.indexOf(n);return i<0?99:i;};return rank(a)-rank(b)||a.localeCompare(b);});}
  function buildLocalInjectionPrompt(plans,rules,automatic){
    const lines=[automatic?'AUTO INJECT — explicit user-configured local rules for this NEW chat.':'MANUAL APPLY — explicit user-requested local SOLO load / RELOAD for this chat.',
      'Use ONLY the attached local Markdown files. Do not fetch these files from GitHub or resolve DNS. Read each requested file in full to actual EOF; confirm only actual reading and functional activation.',
      'Only categories explicitly listed below are affected. Preserve all other rules and modes. Deactivation applies to future replies, not deletion of history.',
      `SOLO request ID: ${crypto.randomUUID()}`];
    if(!automatic)lines.push('This manual action explicitly authorizes RELOAD of every selected file if it was already loaded, even if the extension did not track the earlier load.');
    for(const plan of plans){
      lines.push(`\nCATEGORY: ${plan.category.toUpperCase()}`);
      for(const name of plan.names){
        const rule=rules.find(r=>r.category===plan.category&&r.name===name);
        const reload=plan.previous.includes(name);
        lines.push(`- ${reload?'RELOAD (explicitly authorized by user)':'LOAD'}: ${name} | ${rule?.version||'unknown version'} | ${rule?.size||0} bytes | attached local file`);
      }
      if(!automatic) {
        const removed=plan.previous.filter(n=>!plan.names.includes(n));
        lines.push('DEACTIVATE in this category only: '+(removed.join(', ')||'none'));
        if(plan.category==='public'&&plan.remote.length)lines.push('Replace previously selected remote public sources with the selected local attachments; other categories remain unchanged.');
      }
    }
    return lines.join('\n');
  }
  async function preparePlans(plans,automatic){
    const rules=[];
    for(const plan of plans){
      if(!plan.names.length)continue;
      const result=await messageAsync({type:'SOLO_PREPARE_LOCAL_RULES',category:plan.category,names:plan.names,liveOnly:automatic});
      if(!result?.ok||result.rules?.length!==plan.names.length)throw new Error(result?.error||`Could not read every ${plan.category} file.`);
      if(result.source==='local-snapshot'&&plan.previous.some(n=>plan.names.includes(n)))throw new Error('RELOAD requires live folder access to read the latest file. Restore folder access.');
      rules.push(...result.rules);
    }
    if(new Set(rules.map(r=>r.name)).size!==rules.length)throw new Error('Conflicting attachment filenames across local categories.');
    return rules;
  }
  async function storePlans(plans,originPath,automatic,prompt){
    // The first message can promote a blank route to /c/<id> asynchronously.
    const path=originPath||await waitFor(conversationPath,12000);
    const token=prompt.match(/SOLO request ID: ([a-f0-9-]+)/)?.[1];
    if(!path||conversationPath()!==path||!token||![...document.querySelectorAll('[data-message-author-role="user"]')].some(n=>n.textContent.includes(token)))throw new Error('Message sent; chat identity could not be confirmed. No active-state record was saved.');
    const base=location.origin+path, key=CATEGORY_ACTIVE_KEY+base;
    const previous=(await chrome.storage.local.get(key))[key]||{};
    const update={};
    for(const plan of plans){
      const group=localGroups[plan.category];
      if(plan.category==='public'){
        update[ACTIVE_LOCAL_RULES_KEY_PREFIX+base]=plan.names;update[ACTIVE_RULES_KEY_PREFIX+base]=[];
        publicRules.active=new Set();if(!automatic)publicRules.selected=new Set();
      }else previous[plan.category]=plan.names;
      group.active=new Set(plan.names);
      if(automatic)group.selected=new Set(plan.names);
    }
    update[key]=previous;await chrome.storage.local.set(update);
    publicRules.activeContextKey=localRepo.activeContextKey=categoryContext=chatContextKey();
  }
  async function applySelectedLocalRules(){return applyLocalCategory('public');}
  async function applyLocalCategory(category){
    if(injectionBusy||publicRules.applying)return;
    if(dictationInProgress())return status('Voice dictation is active. Finish it before Apply; draft preserved.','warning');
    const group=localGroups[category],wanted=[...group.selected];
    injectionBusy=true;localRepo.applying=true;render();
    const path=location.pathname,originPath=conversationPath();
    let expected=[];
    const guard=stage=>{
      if(location.pathname!==path||dictationInProgress())throw new Error('Chat or dictation changed; no message sent.');
      if(stage==='before-send'){const c=findChatComposer();const area=c?.closest('form')||c?.parentElement?.parentElement;if(expected.some(name=>!area?.innerText.includes(name)))throw new Error('Selected attachment missing; no message sent.');}
    };
    try{
      await ensureActiveRulesContext(true);await loadCategoryActive();group.selected=new Set(wanted);
      const previous=category==='public'?[...new Set([...group.active,...publicRules.active])]:[...group.active];
      const names=category==='public'?sortPublic(wanted):wanted;
      if(!names.length&&!previous.length)throw new Error('Select at least one local file.');
      const plans=[{category,names,previous,remote:category==='public'?[...publicRules.active]:[]}];
      status(`Preparing ${category} manual Apply / RELOAD...`,'busy');
      const rules=await preparePlans(plans,false);expected=rules.map(r=>r.name);guard();
      await attachLocalRuleFiles(rules,guard);
      const prompt=buildLocalInjectionPrompt(plans,rules,false);
      await sendPromptToCurrentChat(prompt,guard);
      await storePlans(plans,originPath,false,prompt);
      status(`Manual ${category} Apply sent: ${names.length} requested${rules.some(r=>r.source==='local-snapshot')?' (snapshot, not live)':''}. Model confirmation pending.`,'success');
    }catch(e){status(`Manual ${category} Apply: ${e.message}`,'error');}
    finally{injectionBusy=false;localRepo.applying=false;render();}
  }
  // New Chat is a logical SPA transition, not necessarily a DOM replacement.
  // Require an explicit intent, a committed blank route and a stable empty
  // composer. A reused editor is valid only when the previous message DOM
  // was observed and has disappeared. Never infer New Chat from an empty DOM.
  let pendingNewChat=null;
  function cancelAuto(reason){
    if((pendingNewChat||autoContext)&&!autoContext?.submitting)line(`Auto Inject cancelled: ${reason}.`,'DEBUG');
    autoContext=null;pendingNewChat=null;
  }
  function requestNewChat(initial=false){
    if(!autoCount(autoConfig))return;
    // Repeated clicks while the same transition is pending must not replace
    // the pre-navigation snapshot with a partially committed blank page.
    if(pendingNewChat && (location.href===pendingNewChat.href || blankRoute()))return;
    if(autoContext && location.href===autoContext.href && blankRoute())return;
    cancelAuto('new navigation intent');
    const c=initial?null:findChatComposer();
    pendingNewChat={initial,href:location.href,oldComposer:c,oldArea:composerArea(c),
      oldMessages:initial?[]:[...document.querySelectorAll('[data-message-author-role="user"],[data-message-author-role="assistant"]')],
      created:Date.now(),candidate:null,stableSince:0,reason:''};
    line('Auto Inject: waiting for a committed new-chat composer.','DEBUG');
  }
  function waitNewChat(intent,reason){
    intent.candidate=null;intent.stableSince=0;
    if(intent.reason!==reason){intent.reason=reason;line(`Auto Inject waiting: ${reason}.`,'DEBUG');}
  }
  function confirmNewChat(){
    const intent=pendingNewChat;if(!intent)return;
    if(Date.now()-intent.created>20000){pendingNewChat=null;status(`Auto Inject: new chat could not be verified (${intent.reason||'stability timeout'}); nothing injected.`,'warning');return;}
    if(injectionBusy||publicRules.applying)return waitNewChat(intent,'another Apply is active');
    if(!blankRoute()||(!intent.initial&&location.href===intent.href))return waitNewChat(intent,'new-chat route not committed');
    const c=findChatComposer(),area=composerArea(c);
    if(!c||!area||!c.isConnected||!area.isConnected)return waitNewChat(intent,'composer unavailable');
    if(chatMessages())return waitNewChat(intent,'previous conversation messages still present');
    if(!isBlankComposer())return waitNewChat(intent,'composer not empty or dictation active');
    const replaced=c!==intent.oldComposer&&area!==intent.oldArea&&!intent.oldComposer?.isConnected&&!intent.oldArea?.isConnected;
    const historyCleared=intent.oldMessages.length>0&&intent.oldMessages.every(node=>!node.isConnected);
    if(!intent.initial&&!replaced&&!historyCleared)return waitNewChat(intent,'no verified reset of reused composer');
    if(intent.candidate!==c||intent.area!==area||intent.targetURL!==location.href){
      intent.candidate=c;intent.area=area;intent.targetURL=location.href;intent.stableSince=Date.now();
      intent.reason='stabilizing empty composer';
      line(`Auto Inject: blank route committed; ${intent.initial?'fresh page':replaced?'replacement composer':'reused composer with cleared history'}; verifying stability.`,'DEBUG');return;
    }
    if(Date.now()-intent.stableSince<1200)return;
    blankStateId=crypto.randomUUID();
    autoContext={id:blankStateId,href:location.href,composer:c,area,attempted:false,submitting:false};pendingNewChat=null;
    line('Auto Inject: new-chat composer verified.','DEBUG');
  }
  async function tryAutoInject(){
    const epoch=autoContext;
    if(!epoch||epoch.attempted||injectionBusy||publicRules.applying)return;
    if(!blankRoute()||location.href!==epoch.href||findChatComposer()!==epoch.composer||!isBlankComposer()){cancelAuto('new chat no longer empty or stable');return;}
    epoch.attempted=true;injectionBusy=true;localRepo.applying=true;
    let expected=[];
    const guard=(stage,text)=>{
      if(autoContext!==epoch||location.href!==epoch.href||!blankRoute()||chatMessages()||dictationInProgress()||expected.some(name=>!LOCAL_GROUPS.some(c=>autoConfig[c].includes(name))))throw new Error('New-chat context changed; automatic send cancelled.');
      const composer=findChatComposer();
      if(composer!==epoch.composer||!composer?.isConnected||composerArea(composer)!==epoch.area||!epoch.area.isConnected)throw new Error('New-chat composer identity changed; automatic send cancelled.');
      const current=composerText(composer).trim().replace(/\s+/g,' ');
      if(stage==='before-send'){
        if(current!==text.trim().replace(/\s+/g,' '))throw new Error('User draft changed; automatic send cancelled.');
        const nodes=composerAttachments(composer);
        if(expected.some(name=>!epoch.area.innerText.includes(name)))throw new Error('Selected attachment missing; automatic send cancelled.');
        if(nodes.some(n=>{const label=[n.textContent,n.getAttribute('aria-label'),n.getAttribute('title')].filter(Boolean).join(' ');return label.trim()&&!expected.some(name=>label.includes(name));}))throw new Error('Unexpected attachment; automatic send cancelled.');
      }else if(current)throw new Error('User draft present; automatic send cancelled.');
      if(stage==='before-attach'&&composerAttachments(composer).length)throw new Error('User attachment present; automatic send cancelled.');
    };
    guard.automatic=true;
    Object.defineProperty(guard,'submitting',{set(value){epoch.submitting=value;}});
    try{
      await loadAutoConfig();
      const plans=LOCAL_GROUPS.filter(c=>autoConfig[c].length).map(category=>({category,names:category==='public'?sortPublic(autoConfig[category]):[...autoConfig[category]],previous:[],remote:[]}));
      if(!plans.length)return;
      expected=plans.flatMap(plan=>plan.names);
      if(expected.length>MAX_MESSAGE_ATTACHMENTS)throw new Error(`Maximum ${MAX_MESSAGE_ATTACHMENTS} selected files; ${expected.length} configured. Deselect files in Auto Inject.`);
      guard('before-attach');
      status('Auto Inject: preparing selected live local files...','busy');
      const rules=await preparePlans(plans,true);guard('before-attach');
      await attachLocalRuleFiles(rules,guard);
      const prompt=buildLocalInjectionPrompt(plans,rules,true);
      await sendPromptToCurrentChat(prompt,guard);
      await storePlans(plans,null,true,prompt);
      status(`Auto Inject sent: ${rules.length} file(s). Model confirmation pending.`,'success');
    }catch(e){status(`Auto Inject: ${e.message} No automatic retry. If files were already staged, inspect the composer.`,'error');}
    finally{injectionBusy=false;localRepo.applying=false;render();}
  }
  function startAutoMonitor(){
    let lastURL=location.href;
    const nav=performance.getEntriesByType('navigation')[0];
    const entryMarker=()=>`noxoz.solo.visited:${window.navigation?.currentEntry?.key||location.href}`;
    const visited=()=>{try{return sessionStorage.getItem(entryMarker())==='1';}catch{return false;}};
    const markVisited=()=>{try{sessionStorage.setItem(entryMarker(),'1');}catch{}};
    if(!panelVisible&&location.pathname==='/'&&nav?.type==='navigate'&&!document.wasDiscarded&&!visited())requestNewChat(true);
    markVisited();
    document.addEventListener('click',event=>{
      const node=event.target instanceof Element?event.target.closest('a,button,[role="button"]'):null;
      if(!node||root?.contains(node))return;
      const labels=[node.getAttribute('aria-label'),node.getAttribute('title'),node.textContent].filter(Boolean).map(x=>x.trim());
      if(['create-new-chat-button','new-chat-button'].includes(node.getAttribute('data-testid'))||labels.some(x=>/^(new chat|nouveau chat|nouvelle conversation)(?:\s*(?:ctrl|alt|shift|⌘|⌥).*)?$/i.test(x)))requestNewChat();
      else if(node.closest('a[href*="/c/"]'))cancelAuto('existing conversation selected');
    },true);
    document.addEventListener('input',event=>{
      if(event.isTrusted&&pendingNewChat&&blankRoute()&&event.target===findChatComposer())cancelAuto('user editing the composer');
    },true);
    window.addEventListener('popstate',()=>cancelAuto('history traversal'));
    window.addEventListener('pagehide',()=>cancelAuto('page hidden'));
    // Chrome Navigation API signals SPA route changes before the polling loop.
    window.navigation?.addEventListener('navigate',event=>{
      if(event.navigationType==='traverse'||event.navigationType==='reload'){cancelAuto('history or reload');return;}
      if(autoContext&&!autoContext.submitting&&event.destination.url!==autoContext.href)cancelAuto('navigation started');
      if(pendingNewChat&&pendingNewChat.targetURL&&event.destination.url!==pendingNewChat.targetURL)cancelAuto('new-chat destination changed');
      if(pendingNewChat){
        const destination=new URL(event.destination.url);
        if(destination.origin!==location.origin||!blankRoute(destination.pathname))cancelAuto('navigation outside new-chat route');
      }
    });
    const timer=setInterval(()=>{
      if(!chrome.runtime?.id||!root?.isConnected){clearInterval(timer);return;}
      if(location.href!==lastURL){
        lastURL=location.href;
        if(autoContext&&!autoContext.submitting&&location.href!==autoContext.href)cancelAuto('chat route changed');
        if(!blankRoute()&&pendingNewChat)cancelAuto('route changed outside new chat');
        markVisited();
        if(!injectionBusy)void ensureActiveRulesContext().then(loadCategoryActive).then(render).catch(e=>status(e.message,'error'));
      }
      confirmNewChat();void tryAutoInject();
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
    if (!window.confirm(`Replace your ChatGPT account Custom Instructions with ${ci.sourceVersion || 'the fetched SOLOLAST'} from GitHub? No backup is created.`)) {
      status('CI replacement cancelled.','ready');return;
    }
    ci.busy = true;
    status('Checking current SOLOLAST and authenticated ChatGPT session...','busy');
    try {
      line('Session-based apply: refreshing the current GitHub Contents object and using page-origin authenticated request.', 'DEBUG');
      const result = await messageAsync({type:'SOLO_APPLY_CI_SESSION', expectedText});
      if (result?.changed && result?.latest?.text) {
        ci.text = result.latest.text;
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
        setTimeout(() => window.location.reload(), 500);
      } else {
        status(`Server accepted CI ${ci.sourceVersion || ''}; read-back unavailable. Check account settings.`,'warning');
        line(result.note || 'PATCH echoed exact text; independent verification unavailable.', 'WARN');
      }
    } catch (error) {
      status(`Authenticated CI update failed: ${error.message}`,'error');
    } finally {ci.busy = false;}
  }

  function trackPointerGesture(target, pointerId, onMove, onFinish) {
    // Window-level capture keeps drag/resize working after the pointer moves
    // beyond a 24 x 24 px panel. Cleanup is mandatory even on pointercancel.
    let ended=false;
    const move=event=>{
      if (event.pointerId!==pointerId || ended) return;
      onMove(event);
    };
    const finish=event=>{
      if (event.pointerId!==pointerId || ended) return;
      ended=true;
      window.removeEventListener('pointermove',move,true);
      window.removeEventListener('pointerup',finish,true);
      window.removeEventListener('pointercancel',finish,true);
      try { if (target.hasPointerCapture(pointerId)) target.releasePointerCapture(pointerId); } catch {}
      onFinish();
    };
    window.addEventListener('pointermove',move,true);
    window.addEventListener('pointerup',finish,true);
    window.addEventListener('pointercancel',finish,true);
    try { target.setPointerCapture(pointerId); } catch {}
  }
  function attachDrag(handle) {
    handle.addEventListener('pointerdown', ev => {
      if (ev.button!==0 || ev.target.closest('button,a,input,textarea,.noxoz-ui-nav,.solo-resize')) return;
      ev.preventDefault();
      const m=geo();
      const origin={px:ev.clientX,py:ev.clientY,x:m.x??VIEWPORT_MARGIN,y:m.y??VIEWPORT_MARGIN};
      trackPointerGesture(handle,ev.pointerId,
        e=>{m.x=origin.x+e.clientX-origin.px;m.y=origin.y+e.clientY-origin.py;setGeometry();},
        ()=>{void saveLayout();});
    });
  }
  function addHandles() {
    if (isButton()) return;
    for (const edge of ['n','s','e','w','ne','nw','se','sw']) {
      const handle=el('div',`solo-resize solo-resize-${edge}`,null,root);
      handle.dataset.edge=edge;
      handle.setAttribute('aria-label',`Resize SOLO Control Center ${edge}`);
      handle.setAttribute('title',`Resize ${edge}`);
      handle.addEventListener('pointerdown',ev=>{
        if (ev.button!==0) return;
        ev.stopPropagation();ev.preventDefault();
        const m=geo(),r=root.getBoundingClientRect();
        const start={w:r.width,h:r.height,x:r.left,y:r.top,pointerX:ev.clientX,pointerY:ev.clientY};
        const minW=minWidth(ui.displayMode),minH=minHeight(ui.displayMode);
        trackPointerGesture(handle,ev.pointerId,e=>{
          const dx=e.clientX-start.pointerX,dy=e.clientY-start.pointerY,b=bounds();
          if(edge.includes('e')) m.w=clamp(start.w+dx,Math.min(minW,b.w-2*VIEWPORT_MARGIN),Math.max(minW,b.w-start.x-VIEWPORT_MARGIN));
          if(edge.includes('s')) m.h=clamp(start.h+dy,Math.min(minH,b.h-2*VIEWPORT_MARGIN),Math.max(minH,b.h-start.y-VIEWPORT_MARGIN));
          if(edge.includes('w')) {
            const w=clamp(start.w-dx,Math.min(minW,b.w-2*VIEWPORT_MARGIN),start.x+start.w-VIEWPORT_MARGIN);
            m.x=start.x+start.w-w;m.w=w;
          }
          if(edge.includes('n')) {
            const h=clamp(start.h-dy,Math.min(minH,b.h-2*VIEWPORT_MARGIN),start.y+start.h-VIEWPORT_MARGIN);
            m.y=start.y+start.h-h;m.h=h;
          }
          setGeometry();
        },()=>{void saveLayout();});
      });
    }
  }
  async function init() {
    // A reload can leave an orphaned panel until the ChatGPT tab refreshes.
    const stalePanel = document.getElementById(ROOT_ID);
    if (stalePanel) {stalePanel.remove();line('Removed an orphaned panel from the old extension context.','DEBUG');}
    root = el('section','noxoz-solo-floating solo-hidden',null,document.documentElement);
    root.id=ROOT_ID;
    root.setAttribute('aria-label','NoXoZ SOLO Control Center');
    await loadLayout();
    await loadActiveRulesForCurrentChat();
    await restoreLocalRepository();
    await loadAutoConfig();
    await loadCategoryActive();
    ui.displayMode='mini';
    ui.view='user';ui.size='mini';
    panelVisible=false;
    try {
      const response=await messageAsync({type:'SOLO_CONSUME_RELOAD_RESTORE'});
      if(response?.ok && MODES.includes(response.mode)) {
        const proxy={mode:'mini',dev:false};
        generic.applyLogicalMode(proxy,response.mode);
        ui.displayMode=response.mode;
        ui.view=proxy.dev?'developer':'user';ui.size=proxy.mode;
        panelVisible=true;
      }
    } catch (error) { /* Normal refresh or first load: keep UI hidden. */ }
    line(`SOLO Control Center v${VERSION} initialized; new in-memory Developer DEBUG session.`, 'DEBUG');
    line('Account CI, GitHub public SOLO, local categories and user-configured Auto Inject ready.');
    render();
    window.addEventListener('resize',setGeometry,{passive:true});
    chrome.storage.onChanged.addListener((changes,area)=>{if(area==='local'&&changes[AUTO_KEY]){autoConfig=sanitizeAuto(changes[AUTO_KEY].newValue);render();}});
    startAutoMonitor();
  }
  const initPromise = init();
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message?.type === 'SOLO_LOCAL_REPO_UPDATED') {
      initPromise.then(async () => {
        localRepo.name = message.name || null;
        localRepo.handle = localRepo.name ? {kind:'directory'} : null;
        localRepo.permission = message.permission || 'granted';
        if (Array.isArray(message.items)) localRepo.items = message.items;
        else localRepo.items = [];
        localGroups.private.items=[];localGroups.modes.items=[];
        await loadAutoConfig();
        if(ui.mainTab==='private'||ui.mainTab==='modes')await listLocalCategory(ui.mainTab);
        status(`Local repository selected: ${localRepo.name}.`,'success');
        line(`Local repository selected using extension-origin picker: ${localRepo.name}.`, 'DEBUG');
        render();
        sendResponse({ok:true});
      }).catch(error => sendResponse({ok:false,error:error.message}));
      return true;
    }
    if (!['SOLO_TOGGLE_UI','SOLO_SHOW_UI','SOLO_HIDE_UI'].includes(message?.type)) return false;
    // Acknowledgement is essential to the Export-style recovery algorithm.
    initPromise.then(() => {
      if (!root || !root.isConnected) throw new Error('Floating panel is missing.');
      const before = panelVisible;
      if (message.type === 'SOLO_TOGGLE_UI') panelVisible = !panelVisible;
      else panelVisible = message.type === 'SOLO_SHOW_UI';
      if (panelVisible && !before) {
        // A normal browser refresh has no visible panel. Only a user toolbar click
        // opens it, always at MINI with its own previously saved position and size.
        ui.displayMode='mini';
        ui.view='user';ui.size='mini';
        render();
        void saveLayout();
      }
      root.classList.toggle('solo-hidden', !panelVisible);
      if (panelVisible) setGeometry();
      line(`Toolbar ${message.type}: ${before ? 'visible' : 'hidden'} -> ${panelVisible ? 'visible' : 'hidden'}`, 'DEBUG');
      sendResponse({ok:true,visible:panelVisible,version:VERSION});
    }).catch(error => sendResponse({ok:false,error:String(error.message || error)}));
    return true;
  });
  initPromise.catch(e => console.error('[NoXoZ SOLO]',e));
})();
