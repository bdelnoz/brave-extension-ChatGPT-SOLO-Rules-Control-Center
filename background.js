/*
################################################################################
# SCRIPT INFORMATION
################################################################################
# Script Name       : background.js
# Script Path       : /background.js
# Project           : NoXoZ SOLO Control Center
# Author            : Bruno DELNOZ / NoXoZ.be
# Email             : bruno.delnoz@protonmail.com
# Version           : V7.6.18
# Date              : 2026-12-29 13:01:35 +0100
# Description       : MV3 current-blob CI and GitHub public SOLO services; local-repository browsing remains in the content script via File System Access.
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
#                     V5.0.3 - Preserve toolbar click/recovery and one-shot Reload X marker with consistent v5.0.3 metadata.
#                     V5.0.2 - Generic UI recovery script order and per-tab one-shot Reload X restoration.
#                     V5.0.1 - Preserve page reload hiding; toolbar recovery opens Mini without moving saved geometry.
#                     V5.0.0 - Added fresh GitHub rule download as actual attachments; all existing GitHub/CI/local services preserved.
#                     V4.0.3 - Read selected local SOLO files on Apply, provide exact file bytes for ChatGPT attachments; preserve discovery.
#                     V4.0.2 - Allow root-only folder drop or explicit public-file snapshots without mass import.
#                     V4.0.1 - Extension-owned folder picker and IndexedDB bridge; keep GitHub/CI services.
#                     V4.0.0 - Preserve GitHub services while content UI adds persistent local-repository public-rule discovery.
#                     V3.0.0 - Support public SOLO desired-state synchronization/unload workflow; preserve fresh GitHub reads.
#                     V2.0.2 - Preserve authoritative version parsing; UI-only public-rule selection/compactness release.
#                     V2.0.1 - Fix public SOLO version detection by reading authoritative metadata fields only.
#                     V2.0.0 - Discover and refresh _RULES_SOLOLAST_* dynamically from an immutable GitHub main snapshot.
#                     V1.0.7 - Resolve SOLOLAST through GitHub Contents API current blob SHA; no stale RAW preview.
#                     V1.0.6 - Fix false-positive CI verification; require visible+traits fields and fallback overwrite.
#                     V1.0.5 - Allow server-normalized trailing line breaks and read-back verification; fix DEBUG startup version.
#                     V1.0.4 - Retry failed account PATCH/GET 401 with transient same-origin session accessToken.
#                     V1.0.3 - Authenticated CI update via active ChatGPT session, read-back verification.
#                     V1.0.2 - Follow ChatGPT Export reload/toolbar recovery, remove CI floor, reset session logs.
#                     V1.0.1 - Fix toolbar recovery, extension/tab reload, CI CDN freshness,
#                     and downloadable DEBUG diagnostic logs.
#                     V1.0.0 - First clean personal-use POC.
################################################################################
*/
'use strict';
importScripts('aes-mode-zip.js');

const VERSION = '7.6.18';
const CI_NAME = '_RULES_SOLOLAST_CUSTOM_INSTRUCTIONS.md';
const CI_RAW_URL = 'https://raw.githubusercontent.com/bdelnoz/regles_contextualisation/main/SOLOLAST/'+CI_NAME;
const CI_API_ROOT = 'https://api.github.com/repos/bdelnoz/regles_contextualisation/contents/';
const CI_API_URL = CI_API_ROOT+'SOLOLAST/'+CI_NAME;
const MAX_CI_BYTES = 30000;
const REPO_OWNER = 'bdelnoz';
const REPO_NAME = 'regles_contextualisation';
const RULE_PREFIX = '_RULES_SOLOLAST_';
const RULES_ROOT_API = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents`;
const RULES_SOLOLAST_API = RULES_ROOT_API+'/SOLOLAST';
const MAIN_REF_API = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/git/ref/heads/main`;
const MAX_RULE_BYTES = 800000;
const MAX_RULE_SELECTION = 32;
const PENDING_RELOAD_KEY = 'noxoz.solo.pendingReload';
const CHAT_URLS = ['https://chatgpt.com/*', 'https://chat.openai.com/*'];
const isChatGPT = url => /^https:\/\/(?:chatgpt\.com|chat\.openai\.com)(?:\/|$)/.test(url || '');
const debug = (...args) => console.debug(`[SOLO Control v${VERSION}]`, ...args);
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

// The exact SOLOLAST alias is resolved from GitHub's Contents API on every
// button press. The API response carries the current blob SHA and file bytes,
// so the extension does not trust a previously cached raw.githubusercontent.com
// object. A failed fresh lookup clears the preview and fails closed.
async function getFreshCI(sender, source='remote',password='') {
  validateChatGPTSender(sender);
  if(source==='local') return getLocalCI(sender,password);
  if(source!=='remote') throw new Error('Invalid CI source.');
  const sourcePage = sender.url || sender.tab?.url || sender.origin || '';
  if (!isChatGPT(sourcePage)) throw new Error('Requests are allowed only from ChatGPT tabs.');
  const commit=await getMainCommitSha(sender);
  const entries=await githubDirectory(commit);
  const candidates=entries.filter(e=>e?.type==='file'&&(e.name===CI_NAME||e.name===CI_NAME+'.zip'));
  if(candidates.length!==1)throw new Error(candidates.length?'Ambiguous CI: both Markdown and ZIP exist.':'CI file not found.');
  if(isProtectedMode(candidates[0].name)){
    const decoded=await readRuleBlob(candidates[0].name,commit,password);
    if(decoded.bytes>MAX_CI_BYTES)throw new Error('Custom Instructions exceeds size limit.');
    const version=decoded.content.match(/(?:CUSTOM INSTRUCTIONS\s+SOLO|\bCI)\s*0*(\d{1,5})\b/i);
    return {ok:true,text:decoded.content,url:CI_RAW_URL+'.zip',source:'remote',fetchedAt:new Date().toISOString(),sourceVersion:version?'CI'+version[1].padStart(3,'0'):null,sourceSha:decoded.sha,cacheAge:null,sourceTransport:'github-aes-zip',protected:true,decrypted:true};
  }
  const payload = await githubJSON(CI_API_URL+'?ref='+commit, 'GitHub Contents API');
  const resolvedUrl = CI_RAW_URL;
  if (!payload || payload.type !== 'file' || payload.encoding !== 'base64' || typeof payload.content !== 'string')
    throw new Error('GitHub Contents API returned an unexpected SOLOLAST object.');
  const compact = payload.content.replace(/\s+/g, '');
  const binary = atob(compact);
  const rawBytes = Uint8Array.from(binary, ch => ch.charCodeAt(0));
  const content = new TextDecoder('utf-8', {fatal:true}).decode(rawBytes);
  const bytes = new TextEncoder().encode(content).length;
  if (!content.trim() || bytes > MAX_CI_BYTES) throw new Error('Custom Instructions source is empty or larger than 30 KB.');
  if (!/^[0-9a-f]{40}$/i.test(payload.sha || '')) throw new Error('GitHub did not return a valid current blob SHA.');
  const version = content.match(/(?:CUSTOM INSTRUCTIONS\s+SOLO|\bCI)\s*0*(\d{1,5})\b/i);
  debug(`GitHub current blob: sha=${payload.sha.slice(0,12)}, bytes=${bytes}, version=${version ? version[1] : 'unknown'}`);
  return {
    ok: true,
    text: content,
    url: resolvedUrl,
    source: 'remote',
    fetchedAt: new Date().toISOString(),
    sourceVersion: version ? `CI${String(version[1]).padStart(3,'0')}` : null,
    sourceSha: payload.sha,
    cacheAge: null,
    sourceTransport: 'github-contents-api'
  };
}

// CI versions live in their dedicated repository directory. SOLOLAST is a
// fallback for repositories that contain only the distribution alias.
const CI_DIRECTORY='SOLO_rules_custom-instructions';
const isVersionedCI=name=>typeof name==='string'&&/^_RULES_SOLO\d+_CUSTOM_INSTRUCTIONS\.md(?:\.zip)?$/i.test(name);
const isAliasCI=name=>name===CI_NAME||name===CI_NAME+'.zip';
const ciVersion=(name,text='')=>{
  const n=name.match(/_SOLO(\d+)_CUSTOM_INSTRUCTIONS/i)?.[1]||text.match(/(?:CUSTOM INSTRUCTIONS\s+SOLO|\bCI)\s*0*(\d{1,5})\b/i)?.[1];
  return n?'CI'+n.padStart(3,'0'):null;
};
async function ciEntries(sender,source,password='',selected=null,includeText=false){
  validateChatGPTSender(sender);
  let entries=[],folder=null,commit=null,dir=CI_DIRECTORY;
  if(source==='local'){
    const handle=await localGetHandle();
    if(handle?.kind!=='directory'||await localPermission(handle)!=='granted')throw new Error('Live local repository read access required.');
    try{folder=await handle.getDirectoryHandle(dir,{create:false});}catch(e){if(e.name!=='NotFoundError')throw e;}
    if(folder)for await(const [name,e] of folder.entries())if(e.kind==='file'&&isVersionedCI(name))entries.push({name});
    if(!entries.length){
      dir='SOLOLAST';folder=await handle.getDirectoryHandle(dir,{create:false});
      for await(const [name,e] of folder.entries())if(e.kind==='file'&&isAliasCI(name))entries.push({name});
    }
  }else if(source==='remote'){
    commit=await getMainCommitSha(sender);
    const getDir=async path=>{
      try{const v=await githubJSON(CI_API_ROOT+path+'?ref='+commit,'GitHub CI directory');return Array.isArray(v)?v:[];}
      catch(e){if(/404|not found/i.test(e.message))return [];throw e;}
    };
    entries=(await getDir(dir)).filter(e=>e.type==='file'&&isVersionedCI(e.name));
    if(!entries.length){dir='SOLOLAST';entries=(await githubDirectory(commit)).filter(e=>e.type==='file'&&isAliasCI(e.name));}
  }else throw new Error('Invalid CI source.');
  entries.sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true}));
  if(selected!==null&&!entries.some(e=>e.name===selected))throw new Error('Selected CI no longer exists. List again.');
  const rows=[];
  for(const entry of entries){
    const name=entry.name;
    if(selected!==null&&name!==selected)continue;
    const protectedFile=isProtectedMode(name);
    try{
      let content;
      if(source==='local'){
        const file=await (await folder.getFileHandle(name,{create:false})).getFile();
        content=await readLocalRuleFile(file,name,password);
      }else{
        const payload=await githubJSON(CI_API_ROOT+dir+'/'+encodeURIComponent(name)+'?ref='+commit,'GitHub CI file');
        if(payload.type!=='file'||payload.encoding!=='base64'||typeof payload.content!=='string'||payload.size>(protectedFile?SOLO_MODE_ZIP_MAX:MAX_CI_BYTES))throw new Error('Invalid CI blob.');
        const bytes=Uint8Array.from(atob(payload.content.replace(/\s+/g,'')),c=>c.charCodeAt(0));
        if(bytes.length!==payload.size)throw new Error('Incomplete CI blob.');
        content=protectedFile?(await soloOpenModeZip(bytes,password)).content:new TextDecoder('utf-8',{fatal:true}).decode(bytes);
      }
      if(!content.trim()||new TextEncoder().encode(content).length>MAX_CI_BYTES)throw new Error('Empty or oversized CI.');
      rows.push({name,version:ciVersion(name,content),protected:protectedFile,decrypted:protectedFile,...(includeText?{content}:{})});
    }catch(e){
      if(includeText)throw e;
      rows.push({name,version:ciVersion(name),protected:protectedFile,decrypted:false,error:String(e.message||e)});
    }
  }
  return rows;
}
async function selectedCI(sender,source,password,name){
  if(!name)return getFreshCI(sender,source,password);
  if(!isVersionedCI(name)&&!isAliasCI(name))throw new Error('Invalid CI filename.');
  const [row]=await ciEntries(sender,source,password,name,true);
  if(!row)throw new Error('Selected CI unavailable.');
  return {ok:true,text:row.content,source,sourceVersion:row.version,protected:row.protected,decrypted:row.decrypted,fetchedAt:new Date().toISOString(),url:row.name};
}
async function compareCI(sender,password){
  const read=async source=>{try{return {rows:await ciEntries(sender,source,password)};}catch(e){return {rows:[],error:String(e.message||e)};}};
  const [l,r]=await Promise.all([read('local'),read('remote')]);
  const key=row=>row.version||row.name.replace(/\.zip$/i,'');
  const lm=new Map(l.rows.map(x=>[key(x),x])),rm=new Map(r.rows.map(x=>[key(x),x]));
  return {ok:true,rows:[...new Set([...lm.keys(),...rm.keys()])].sort((a,b)=>a.localeCompare(b,undefined,{numeric:true})).map(k=>({name:k,local:lm.get(k)||{error:l.error||'Missing locally'},remote:rm.get(k)||{error:r.error||'Missing remotely'}})),errors:[l.error,r.error].filter(Boolean)};
}

function validateChatGPTSender(sender) {
  const sourcePage = sender.url || sender.tab?.url || sender.origin || '';
  if (!isChatGPT(sourcePage)) throw new Error('Requests are allowed only from ChatGPT tabs.');
}

// Fresh main/CI lookups are never served from an old commit or preview.
const GITHUB_LIMIT_KEY='noxoz.solo.githubReadCooldown';
let githubCooldown={until:0,reason:''};
async function rememberGithubCooldown(until,reason){
  if(until<=githubCooldown.until)return;
  githubCooldown={until,reason};
  try{await chrome.storage.session.set({[GITHUB_LIMIT_KEY]:githubCooldown});}catch{}
}
async function checkGithubCooldown(){
  try{
    const saved=(await chrome.storage.session.get(GITHUB_LIMIT_KEY))[GITHUB_LIMIT_KEY];
    if(saved?.until>githubCooldown.until)githubCooldown=saved;
  }catch{}
  if(githubCooldown.until>Date.now())throw new Error('GitHub rate limit: '+githubCooldown.reason+'; retry after '+new Date(githubCooldown.until).toISOString()+'. No request sent.');
}
async function githubJSON(url,label){
  await checkGithubCooldown();
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),15000);
  try{
    const response=await fetch(url,{method:'GET',cache:'no-store',credentials:'omit',redirect:'error',signal:controller.signal,headers:{
      'Accept':'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28','Cache-Control':'no-cache, max-age=0'
    }});
    const remaining=response.headers.get('x-ratelimit-remaining');
    const reset=response.headers.get('x-ratelimit-reset');
    const retry=response.headers.get('retry-after');
    const limit=response.headers.get('x-ratelimit-limit');
    const resetMs=reset&&/^\d+$/.test(reset)?Number(reset)*1000:0;
    if(!response.ok){
      let detail='';try{const body=await response.json();detail=String(body?.message||'').replace(/[\r\n]+/g,' ').slice(0,300);}catch{}
      const rate=response.status===429||(response.status===403&&(remaining==='0'||retry!==null||/rate limit|abuse detection/i.test(detail)));
      if(rate){
        const retryMs=retry===null?0:/^\d+$/.test(retry)?Date.now()+Number(retry)*1000:Date.parse(retry)||0;
        const until=Math.max(Date.now()+60000,retryMs,remaining==='0'?resetMs:0);
        await rememberGithubCooldown(until,remaining==='0'?'API quota exhausted':'server rate limit');
      }
      throw new Error(label+' returned HTTP '+response.status+(detail?': '+detail:'')+' [remaining='+ (remaining??'unknown') +'/'+(limit??'unknown')+', reset='+(resetMs?new Date(resetMs).toISOString():'unknown')+', Retry-After='+(retry??'not supplied')+']'+(rate?'; retry after '+new Date(githubCooldown.until).toISOString():''));
    }
    if(remaining==='0'&&resetMs>Date.now())await rememberGithubCooldown(resetMs,'API quota exhausted');
    return await response.json();
  }finally{clearTimeout(timeout);}
}

// Cache only the immutable directory of a verified commit, not the moving main ref.
const immutableDirectories=new Map();
async function githubDirectory(commitSha){
  if(!/^[0-9a-f]{40}$/i.test(commitSha||''))throw new Error('Invalid GitHub commit SHA.');
  if(immutableDirectories.has(commitSha))return immutableDirectories.get(commitSha);
  const pending=(async()=>{
    const data=await githubJSON(RULES_SOLOLAST_API+'?ref='+encodeURIComponent(commitSha),'GitHub SOLOLAST directory');
    if(!Array.isArray(data))throw new Error('Invalid GitHub directory listing.');
    return data;
  })();
  immutableDirectories.set(commitSha,pending);
  while(immutableDirectories.size>4)immutableDirectories.delete(immutableDirectories.keys().next().value);
  try{return await pending;}catch(e){if(immutableDirectories.get(commitSha)===pending)immutableDirectories.delete(commitSha);throw e;}
}
// Use the public raw endpoint only for files listed in an immutable Git tree.
// Verify the exact Git blob SHA and size before using the contents. No stale
// branch aliases, no API-limit bypass, no private file access or writes.
async function readRuleBlob(name,commitSha,password=''){
  const encrypted=isProtectedMode(name);
  const limit=encrypted?SOLO_MODE_ZIP_MAX:MAX_RULE_BYTES;
  if(!(validatePublicRuleName(name)||(name===CI_NAME+'.zip'&&encrypted))||!name.endsWith('.md')&&!encrypted)throw new Error('Invalid public SOLO rule name.');
  const entries=await githubDirectory(commitSha);
  const entry=entries.find(e=>e?.type==='file'&&e.name===name);
  if(!entry||!Number.isSafeInteger(entry.size)||entry.size<=0||entry.size>limit||!(/^[0-9a-f]{40}$/i.test(entry.sha||'')))throw new Error('Missing or invalid public rule in pinned commit: '+name);
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),15000);
  try{
    const url='https://raw.githubusercontent.com/'+REPO_OWNER+'/'+REPO_NAME+'/'+commitSha+'/SOLOLAST/'+encodeURIComponent(name);
    const response=await fetch(url,{method:'GET',credentials:'omit',redirect:'error',signal:controller.signal,cache:'default'});
    if(!response.ok)throw new Error('GitHub immutable file '+name+' returned HTTP '+response.status);
    const bytes=new Uint8Array(await response.arrayBuffer());
    if(bytes.length!==entry.size||bytes.length>limit)throw new Error('GitHub blob size mismatch: '+name);
    const header=new TextEncoder().encode('blob '+bytes.length+'\0');
    const gitBytes=new Uint8Array(header.length+bytes.length);gitBytes.set(header);gitBytes.set(bytes,header.length);
    const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-1',gitBytes)),b=>b.toString(16).padStart(2,'0')).join('');
    if(digest.toLowerCase()!==entry.sha.toLowerCase())throw new Error('GitHub blob SHA mismatch: '+name);
    if(encrypted){const decoded=await soloOpenModeZip(bytes,password);return {...decoded,sha:entry.sha};}
    const content=new TextDecoder('utf-8',{fatal:true}).decode(bytes);
    if(!content.trim())throw new Error('Empty public rule: '+name);
    return {content,bytes:bytes.length,sha:entry.sha};
  }finally{clearTimeout(timeout);}
}

function decodeGithubFile(payload, maxBytes, label) {
  if (!payload || payload.type !== 'file' || payload.encoding !== 'base64' || typeof payload.content !== 'string')
    throw new Error(`${label} returned an unexpected file object.`);
  const compact = payload.content.replace(/\s+/g,'');
  const binary = atob(compact);
  const rawBytes = Uint8Array.from(binary, ch => ch.charCodeAt(0));
  const content = new TextDecoder('utf-8',{fatal:true}).decode(rawBytes);
  const bytes = new TextEncoder().encode(content).length;
  if (!content.trim() || bytes > maxBytes) throw new Error(`${label} is empty or larger than ${Math.round(maxBytes/1024)} KB.`);
  if (!/^[0-9a-f]{40}$/i.test(payload.sha || '')) throw new Error(`${label} has no valid Git blob SHA.`);
  return {content, bytes};
}

function canonicalFamilyVersion(name, token) {
  const family=String(name).match(/^_RULES_SOLOLAST_(CONTEXTUALISATION|SCRIPTING|RULESOPERATOR)(?:_MODE_[A-Z0-9_]+)?\.md$/);
  if(!family)return null;
  const number=String(token||'').trim().match(/^(?:(?:SOLO|CTX|SCRIPT|OP|V)\s*)?(\d{1,5}(?:\.\d{1,5}){0,3})$/i);
  if(!number)return null;
  return {CONTEXTUALISATION:'CTX',SCRIPTING:'SCRIPT',RULESOPERATOR:'OP'}[family[1]]+number[1];
}
function canonicalHeaderVersion(name,content) {
  const head=String(content||'').slice(0,16000);
  const fields=['(?:Mode\\s+)?Version','Nom canonique','Version actuelle'];
  for(const field of fields){
    const match=head.match(new RegExp('^\\s*(?:#+\\s*)?(?:\\*\\*)?\\s*'+field+'\\s*(?:\\*\\*)?\\s*[:=]\\s*(?:\\*\\*)?\\s*((?:SOLO|CTX|SCRIPT|OP|V)?\\s*\\d{1,5}(?:\\.\\d{1,5}){0,3})(?![A-Z0-9_.-])','im'));
    if(match){const version=canonicalFamilyVersion(name,match[1]);if(version)return version;}
  }
  return null;
}

function normalizeRuleVersionToken(name, token) {
  const canonical=canonicalFamilyVersion(name,token);if(canonical)return canonical;
  const upper = String(token || '').trim().toUpperCase();
  if (!upper) return null;

  const prefixed = upper.match(/^(CTX|SCRIPT|OP|SOLO)(\d{1,5})$/);
  if (prefixed) return `${prefixed[1]}${prefixed[2]}`;

  const v = upper.match(/^V(\d{1,5})$/);
  if (v) {
    if (name.includes('_CONTEXTUALISATION')) return `CTX${v[1]}`;
    return `V${v[1]}`;
  }

  const bare = upper.match(/^(\d{1,5})$/);
  if (bare) {
    if (name.includes('_CONTEXTUALISATION')) return `CTX${bare[1]}`;
    if (name.includes('_SCRIPTING') || name.includes('_RULESOPERATOR')) return `SOLO${bare[1]}`;
    return `V${bare[1]}`;
  }

  return null;
}

function detectRuleVersion(name, content) {
  if(/^_RULES_SOLOLAST_(?:CONTEXTUALISATION|SCRIPTING|RULESOPERATOR)(?:_MODE_[A-Z0-9_]+)?\.md$/.test(name))return canonicalHeaderVersion(name,content);
  const head = content.slice(0,16000);
  const metadataPatterns = [
    /^\s*(?:\*\*)?\s*Version\s*(?:\*\*)?\s*[:=]\s*(?:\*\*)?\s*(SOLO\d+|CTX\d+|OP\d+|SCRIPT\d+|V\d+|\d+)\b/im,
    /^\s*(?:\*\*)?\s*Nom canonique\s*(?:\*\*)?\s*[:=]\s*(?:\*\*)?\s*(SOLO\d+|CTX\d+|OP\d+|SCRIPT\d+|V\d+|\d+)\b/im,
    /^\s*(?:\*\*)?\s*Version actuelle\s*(?:\*\*)?\s*[:=]\s*(?:\*\*)?\s*(SOLO\d+|CTX\d+|OP\d+|SCRIPT\d+|V\d+|\d+)\b/im
  ];

  for (const pattern of metadataPatterns) {
    const match = head.match(pattern);
    if (match) return normalizeRuleVersionToken(name, match[1]);
  }

  return null;
}

async function getMainCommitSha(sender) {
  validateChatGPTSender(sender);
  const payload = await githubJSON(MAIN_REF_API, 'GitHub main ref');
  const sha = payload?.object?.sha;
  if (!/^[0-9a-f]{40}$/i.test(sha || '')) throw new Error('GitHub main ref did not return a valid commit SHA.');
  return sha;
}

function validatePublicRuleName(name) {
  return typeof name === 'string' && name.startsWith(RULE_PREFIX) && name !== CI_NAME && !name.includes('/') && !name.includes('\\') && name.length <= 180;
}

async function getRuleAtCommit(name, commitSha,password='') {
  if (!validatePublicRuleName(name)) throw new Error(`Invalid public SOLO rule name: ${String(name)}`);
  const encodedName = encodeURIComponent(name);
  const decoded = await readRuleBlob(name,commitSha,password);
  return {
    name,
    version:detectRuleVersion(modeMarkdownName(name), decoded.content),
    sha:decoded.sha,
    size:decoded.bytes,
    commitSha,
    blobUrl:`https://github.com/${REPO_OWNER}/${REPO_NAME}/blob/${commitSha}/SOLOLAST/${encodedName}`
  };
}

async function listPublicRules(sender, category='public',password='') {
  if(!['public','modes'].includes(category))throw new Error('Invalid remote category.');
  const commitSha = await getMainCommitSha(sender);
  const root = await githubDirectory(commitSha);
  if (!Array.isArray(root)) throw new Error('GitHub SOLOLAST directory did not return a file list.');
  const names = root
    .filter(item => item?.type === 'file' && typeof item.name === 'string' && validLocalName(category,item.name))
    .map(item => item.name)
    .sort((a,b)=>a.localeCompare(b));
  const rules = [];
  for (const name of names){
    if(isProtectedMode(name)){
      try{rules.push({...await getRuleAtCommit(name,commitSha,password),protected:true,decrypted:true});}
      catch(e){rules.push({name,version:null,size:root.find(r=>r.name===name)?.size||0,protected:true,error:String(e.message||e)});}
    }else rules.push(await getRuleAtCommit(name,commitSha));
  }
  debug(`Public SOLO discovery: ${rules.length} file(s) at main ${commitSha.slice(0,12)}.`);
  return {ok:true, rules, commitSha, fetchedAt:new Date().toISOString(), prefix:RULE_PREFIX};
}

async function downloadPublicRules(sender,names,category='public',password='') {
  if(!['public','modes'].includes(category))throw new Error('Invalid remote category.');
  validateChatGPTSender(sender);
  if (!Array.isArray(names) || names.length<1 || names.length>MAX_RULE_SELECTION)
    throw new Error(`Select between 1 and ${MAX_RULE_SELECTION} public SOLO rules.`);
  const unique=[...new Set(names)];
  if (unique.length!==names.length || unique.some(name=>!validLocalName(category,name)))
    throw new Error('Invalid or duplicate GitHub SOLO rule selection.');
  const commitSha=await getMainCommitSha(sender);
  const rules=[];
  let combinedBytes=0;
  let resolved=unique;
  if(category==='modes'){
    const entries=await githubDirectory(commitSha);
    if(!Array.isArray(entries))throw new Error('Invalid GitHub directory listing.');
    resolved=resolveModeSelections(unique,entries.filter(e=>e?.type==='file'&&validLocalName('modes',e.name)).map(e=>e.name));
  }
  if(category==='public'){
    const entries=await githubDirectory(commitSha);
    resolved=resolvePublicSelections(unique,entries.filter(e=>e?.type==='file'&&validLocalName('public',e.name)).map(e=>e.name));
  }
  for (const name of resolved) {
    const decoded=await readRuleBlob(name,commitSha,password);
    combinedBytes+=decoded.bytes;
    if (combinedBytes>4*1024*1024) throw new Error('Selected GitHub rule contents exceed the 4 MiB batch limit.');
    rules.push({name,version:detectRuleVersion(modeMarkdownName(name),decoded.content),sha:decoded.sha,...(isProtectedMode(name)?{protected:true,decrypted:true}:{}),
      size:decoded.bytes,content:decoded.content,commitSha,
      blobUrl:`https://github.com/${REPO_OWNER}/${REPO_NAME}/blob/${commitSha}/SOLOLAST/${encodeURIComponent(name)}`});
  }
  debug(`Downloaded ${rules.length} immutable GitHub public rule file(s) at ${commitSha.slice(0,12)} (${combinedBytes} bytes).`);
  return {ok:true,rules,commitSha,fetchedAt:new Date().toISOString(),source:'github-immutable-commit'};
}

async function sendToTab(tabId, message) {
  const response = await chrome.tabs.sendMessage(tabId, message);
  if (!response?.ok) throw new Error(response?.error || 'Content script did not acknowledge the action.');
  return response;
}

// Matches the tested ChatGPT Export model: reinject a fresh content script when
// the old one disappeared or its extension context became invalid after reload.
// ChatGPT Export v7.0.0 behavior: allow the new content script to finish
// initialization before sending SHOW after a reinjection. This is not a reload.
async function sendWithRetry(tabId, message, attempts = 24, delayMs = 200) {
  let lastError = null;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try { return await sendToTab(tabId, message); }
    catch (error) { lastError = error; if (attempt < attempts) await sleep(delayMs); }
  }
  throw lastError || new Error('CONTENT_SCRIPT_NOT_READY');
}

async function injectIntoTab(tabId) {
  // Recovery is invoked only after the old content script failed to respond.
  // Clear its old bootstrap sentinel so reinjecting the same extension version
  // can recover too (not only a version update).
  await chrome.scripting.executeScript({target:{tabId}, func:() => {
    document.getElementById('noxoz-solo-rc-root')?.remove();
    delete window.__NOXOZ_SOLO_POC_V102__;
    delete window.__NOXOZ_SOLO_POC_V103__;
    delete window.__NOXOZ_SOLO_POC_V104__;
    delete window.__NOXOZ_SOLO_POC_V106__;
    delete window.__NOXOZ_SOLO_POC_V107__;
    delete window.__NOXOZ_SOLO_POC_V200__;
    delete window.__NOXOZ_SOLO_POC_V300__;
    delete window.__NOXOZ_SOLO_POC_V400__;
    delete window.__NOXOZ_SOLO_POC_V401__;
    delete window.__NOXOZ_SOLO_V600__;
  }});
  await chrome.scripting.insertCSS({target: {tabId}, files: ['ui/generic-ui.css','solo-style.css']});
  await chrome.scripting.executeScript({target: {tabId}, files: ['solo-ui-config.js','ui/generic-ui-config.js','ui/generic-ui.js','content-solo.js']});
  debug(`Injected fresh content script into ChatGPT tab ${tabId}`);
}

async function handleToolbarClick(tab) {
  if (!Number.isInteger(tab?.id) || !isChatGPT(tab?.url)) return;
  try {
    const result = await sendToTab(tab.id, {type: 'SOLO_TOGGLE_UI', version: VERSION});
    debug(`Toolbar toggled tab ${tab.id}: visible=${result.visible}`);
  } catch (error) {
    debug(`Toolbar recovery on tab ${tab.id}: ${error.message}`);
    try {
      await injectIntoTab(tab.id);
      const result = await sendWithRetry(tab.id, {type: 'SOLO_SHOW_UI', version: VERSION});
      debug(`Toolbar recovered tab ${tab.id}: visible=${result.visible}`);
    } catch (inner) {
      console.error(`[SOLO Control v${VERSION}] Toolbar recovery failed on tab ${tab.id}`, inner);
    }
  }
}
chrome.action.onClicked.addListener(handleToolbarClick);

// Mirrors ChatGPT Export: a session-local pending marker is set by the UI
// before the worker acknowledges the reload, then the new worker refreshes
// ChatGPT tabs and lets their content scripts initialize from scratch.
let reloadPendingCheck = null;
async function recoverAfterExtensionReload() {
  if (reloadPendingCheck) return reloadPendingCheck;
  reloadPendingCheck = (async () => {
    const data = await chrome.storage.local.get(PENDING_RELOAD_KEY);
    const flag = data[PENDING_RELOAD_KEY];
    if (!flag?.time) return;
    // Prevent stale markers from refreshing tabs days later.
    await chrome.storage.local.remove(PENDING_RELOAD_KEY);
    if (Date.now() - flag.time > 120000) {debug('Stale reload marker ignored.'); return;}
    debug('Reload marker detected. Refreshing ChatGPT tabs with new content scripts.');
    const tabs = await chrome.tabs.query({url: CHAT_URLS});
    for (const tab of tabs) {
      if (!Number.isInteger(tab?.id)) continue;
      try {await chrome.tabs.reload(tab.id);debug(`Reloaded ChatGPT tab ${tab.id}`);}
      catch (error) {console.error(`[SOLO Control v${VERSION}] Could not refresh tab ${tab.id}`,error);}
    }
  })().catch(error => console.error(`[SOLO Control v${VERSION}] Post-reload tab refresh failed`,error))
    .finally(() => {reloadPendingCheck = null;});
  return reloadPendingCheck;
}
chrome.runtime.onInstalled.addListener(() => {void recoverAfterExtensionReload();});
// Service workers can start without onInstalled after browser restarts.
setTimeout(() => {void recoverAfterExtensionReload();}, 500);

// The authenticated account update runs exclusively in the FIRST-PARTY
// ChatGPT MAIN world. Cookie-based requests are attempted first. A verified
// HTTP 401 is retried only once with the accessToken returned by the active
// same-origin session endpoint; this token is used ONLY in this function's
// memory, never stored, logged, exported or returned to the extension worker.
// Requests target a fixed SAME-ORIGIN path and never follow redirects.
// This is an undocumented website API; failures never claim account changes.
async function updateCIInAuthenticatedPage(expectedText) {
  'use strict';
  const readJSON = async (response, stage) => {
    if (response.status === 401 || response.status === 403)
      return {error: `ChatGPT rejected ${stage} (HTTP ${response.status}).`};
    if (!response.ok) return {error: `${stage} returned HTTP ${response.status}.`};
    const contentType = response.headers.get('content-type') || '';
    if (!contentType.toLowerCase().includes('application/json'))
      return {error: `${stage} did not return JSON; sign in to ChatGPT.`};
    try {return {data: await response.json()};}
    catch {return {error:`${stage} returned invalid JSON.`};}
  };
  try {
    if (location.origin !== 'https://chatgpt.com')
      return {ok:false, stage:'origin', error:'Open this extension on https://chatgpt.com/ while signed in.'};
    if (typeof expectedText !== 'string' || expectedText.length < 10 || expectedText.length > 30000)
      return {ok:false, stage:'input', error:'CI text was rejected before modification.'};

    const sessionResponse = await fetch('/api/auth/session', {
      method:'GET', credentials:'include', cache:'no-store', redirect:'error',
      headers:{'Accept':'application/json'}
    });
    const sessionResult = await readJSON(sessionResponse, 'ChatGPT session');
    if (sessionResult.error) return {ok:false, stage:'session', error:sessionResult.error};
    const accountId = sessionResult.data?.account?.id;
    if (typeof accountId !== 'string' || !accountId.trim())
      return {ok:false, stage:'session', error:'No active ChatGPT account ID. Sign in and retry.'};

    // Only the account ID has been inspected. Read the transient access token
    // if (and only if) an initial cookie-based request fails with HTTP 401.
    // Never access sessionToken or forward account/session data to the worker.
    const fixedPath = '/backend-api/user_system_messages';
    const accountHeaders = {'Accept':'application/json','chatgpt-account-id':accountId};
    const invoke = async (method, body, dualField = false) => {
      const headers = method === 'PATCH'
        ? {...accountHeaders,'Content-Type':'application/json'}
        : {...accountHeaders};
      const opts = {method, credentials:'include', cache:'no-store', redirect:'error', headers};
      if (method === 'PATCH') {
        // First attempt mirrors the captured ChatGPT request exactly:
        // traits_model_message only. If ChatGPT echoes traits but leaves the
        // visible about_model_message stale, a guarded second PATCH writes
        // both fields to force a real overwrite.
        opts.body = JSON.stringify(dualField
          ? {traits_model_message:body, about_model_message:body}
          : {traits_model_message:body});
      }
      let response = await fetch(fixedPath,opts);
      let authMethod = 'cookies';
      // A 401 is a refusal. Inspect the transient session access token only
      // now, and retry once with it against the same origin without redirects.
      if (response.status === 401) {
        const temporaryToken = sessionResult.data?.accessToken;
        if (typeof temporaryToken === 'string' && temporaryToken.length > 20) {
          response = await fetch(fixedPath,{
            ...opts,
            headers:{...headers,'Authorization':`Bearer ${temporaryToken}`}
          });
          authMethod = 'ephemeral-session-bearer-retry';
        }
      }
      return {response,authMethod};
    };

    // ChatGPT may remove trailing newline characters when storing CI text.
    // Accept ONLY terminal line-break normalization, not whitespace/content
    // differences elsewhere. The HAR shows a 1934-char request and a
    // 1933-char response differing solely by a final LF.
    const stripTerminalLineBreaks = text => text.replace(/(?:\r?\n)+$/u, '');
    const sameCI = (returned, submitted) =>
      typeof returned === 'string' &&
      (returned === submitted || stripTerminalLineBreaks(returned) === stripTerminalLineBreaks(submitted));

    // The captured successful manual response contains BOTH
    // traits_model_message and about_model_message with the same CI text.
    // V1.0.5 checked only traits_model_message and could therefore report a
    // false positive while the visible Custom Instructions field stayed stale.
    const fieldsMatch = data => ({
      traits: sameCI(data?.traits_model_message, expectedText),
      about: sameCI(data?.about_model_message, expectedText)
    });
    const acceptedBoth = state => state.traits && state.about;

    let patch = await invoke('PATCH',expectedText,false);
    let patchResult = await readJSON(patch.response,'Account CI PATCH');
    if (patchResult.error) {
      const detail = patch.response.status === 401
        ? (patch.authMethod === 'ephemeral-session-bearer-retry'
          ? 'Cookie request and ephemeral session Bearer retry were both rejected (HTTP 401).'
          : 'Cookie request was rejected (HTTP 401); no usable runtime session access token was provided.')
        : patchResult.error;
      return {ok:false, stage:'patch', authMethod:patch.authMethod, error:detail};
    }

    let patchFields = fieldsMatch(patchResult.data);
    let overwriteFallbackUsed = false;

    // If the legacy/internal traits field changed but the visible model field
    // did not, force an overwrite of both CI representations. This fallback is
    // used only after a successful first PATCH response proves divergence.
    if (!acceptedBoth(patchFields)) {
      overwriteFallbackUsed = true;
      const fallback = await invoke('PATCH',expectedText,true);
      const fallbackResult = await readJSON(fallback.response,'Account CI overwrite PATCH');
      if (fallbackResult.error) {
        return {ok:false, stage:'overwrite-patch', authMethod:fallback.authMethod,
          traitsMatched:patchFields.traits, aboutMatched:patchFields.about,
          error:`Initial PATCH did not synchronize both CI fields; overwrite fallback failed: ${fallbackResult.error}`};
      }
      patch = fallback;
      patchResult = fallbackResult;
      patchFields = fieldsMatch(patchResult.data);
      if (!acceptedBoth(patchFields))
        return {ok:false, stage:'overwrite-compare', authMethod:patch.authMethod,
          traitsMatched:patchFields.traits, aboutMatched:patchFields.about,
          error:'ChatGPT accepted the overwrite request but did not return both CI fields with the requested content.'};
    }

    const returnedTraits = patchResult.data?.traits_model_message;
    const returnedAbout = patchResult.data?.about_model_message;
    const serverNormalizedTerminalNewline =
      returnedTraits !== expectedText || returnedAbout !== expectedText;

    // A PATCH echo is not enough. Independently GET the object and require
    // BOTH fields to match before saying "verified".
    try {
      const check = await invoke('GET');
      const checkResult = await readJSON(check.response,'Account CI read-back');
      if (checkResult.error) return {ok:true, verified:false, patchConfirmed:true,
        authMethod:patch.authMethod, overwriteFallbackUsed,
        traitsMatched:true, aboutMatched:true, serverNormalizedTerminalNewline,
        note:`PATCH synchronized both CI fields, but independent read-back was unavailable: ${checkResult.error}`};

      const readBackFields = fieldsMatch(checkResult.data);
      if (acceptedBoth(readBackFields))
        return {ok:true, verified:true, patchConfirmed:true,
          authMethod:patch.authMethod, overwriteFallbackUsed,
          traitsMatched:true, aboutMatched:true, serverNormalizedTerminalNewline,
          note:'Account CI verified by GET: both traits_model_message and about_model_message match.'};

      return {ok:false, stage:'read-back', authMethod:patch.authMethod,
        overwriteFallbackUsed, traitsMatched:readBackFields.traits, aboutMatched:readBackFields.about,
        error:'Independent GET did not return the requested CI in both account fields. Update is not verified.'};
    } catch {
      return {ok:true, verified:false, patchConfirmed:true,
        authMethod:patch.authMethod, overwriteFallbackUsed,
        traitsMatched:true, aboutMatched:true, serverNormalizedTerminalNewline,
        note:'PATCH synchronized both CI fields; independent read-back failed (network or unsupported API).'};
    }
  } catch (error) {
    // Never include exception details, headers, account ID or token in logs.
    return {ok:false,stage:'network',error:`Browser request failed: ${String(error?.name || 'NetworkError')}.`};
  }
}

let applyingCI = false;
async function applyAuthenticatedCI(sender, expectedText, source='remote',password='',name=null) {
  if (applyingCI) throw new Error('Another CI update is currently running.');
  if (sender.frameId !== 0 || !Number.isInteger(sender.tab?.id) ||
      !/^https:\/\/chatgpt\.com(?:\/|$)/.test(sender.tab?.url || ''))
    throw new Error('Authenticated updates are allowed only from the main chatgpt.com tab.');
  if (typeof expectedText !== 'string' || expectedText.length < 10 || expectedText.length > MAX_CI_BYTES)
    throw new Error('Invalid preview content. Fetch CI first.');
  applyingCI = true;
  try {
    // A second mandatory fetch before any account write closes the gap between
    // preview and application. The user must review a changed version first.
    const latest = await selectedCI(sender,source,password,name);
    if (latest.text !== expectedText)
      return {ok:false,changed:true,latest, error:'SOLOLAST changed since preview. Review the updated CI and click Apply again.'};
    const executions = await chrome.scripting.executeScript({
      target:{tabId:sender.tab.id, frameIds:[0]}, world:'MAIN',
      func:updateCIInAuthenticatedPage, args:[latest.text]
    });
    const result = executions?.[0]?.result;
    if (!result || typeof result.ok !== 'boolean')
      throw new Error('ChatGPT page did not return a valid CI update result.');
    debug('Authenticated CI update result:', {ok:result.ok,verified:!!result.verified,stage:result.stage || null,authMethod:result.authMethod || 'n/a'});
    return result;
  } finally {applyingCI = false;}
}

// Local repository folder handles are stored in the extension origin only.
const LOCAL_DB = 'noxoz_solo_local_repo_v400';
const LOCAL_STORE = 'handles';
const LOCAL_HANDLE_KEY = 'selected_repo_root';
const LOCAL_PREFIX = '_RULES_SOLOLAST_';
const MAX_LOCAL_FILE_BYTES = 800000;
function localDB() {
  return new Promise((resolve,reject) => {
    const req = indexedDB.open(LOCAL_DB,1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(LOCAL_STORE)) req.result.createObjectStore(LOCAL_STORE);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Local folder storage unavailable.'));
  });
}
async function localGetHandle() {
  const db = await localDB();
  try {
    return await new Promise((resolve,reject)=>{
      const tx = db.transaction(LOCAL_STORE,'readonly');
      const req = tx.objectStore(LOCAL_STORE).get(LOCAL_HANDLE_KEY);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error || new Error('Could not restore local folder.'));
    });
  } finally {db.close();}
}
async function localPermission(handle) {
  if (!handle) return 'none';
  try { return await handle.queryPermission({mode:'read'}); }
  catch { return 'unknown'; }
}
async function localStatus(sender) {
  validateChatGPTSender(sender);
  const handle = await localGetHandle();
  if (handle?.kind === 'directory')
    return {ok:true,name:handle.name,permission:await localPermission(handle)};
  const fallback = (await chrome.storage.local.get('noxoz_solo_local_fallback_v401')).noxoz_solo_local_fallback_v401;
  return {ok:true,name:fallback?.name || null,permission:fallback ? 'snapshot' : 'none'};
}
function localVersion(name,content) {
  const head = content.slice(0,16000);
  const patterns = [
    /^\s*(?:\*\*)?\s*Version\s*(?:\*\*)?\s*[:=]\s*(?:\*\*)?\s*(SOLO\d+|CTX\d+|OP\d+|SCRIPT\d+|V\d+|\d+)\b/im,
    /^\s*(?:\*\*)?\s*Nom canonique\s*(?:\*\*)?\s*[:=]\s*(?:\*\*)?\s*(SOLO\d+|CTX\d+|OP\d+|SCRIPT\d+|V\d+|\d+)\b/im,
    /^\s*(?:\*\*)?\s*Version actuelle\s*(?:\*\*)?\s*[:=]\s*(?:\*\*)?\s*(SOLO\d+|CTX\d+|OP\d+|SCRIPT\d+|V\d+|\d+)\b/im,
  ];
  for(const pattern of patterns) {
    const match = head.match(pattern);
    if (!match) continue;
    const tok=match[1].toUpperCase();
    if (tok.startsWith('V')) return name.includes('CONTEXTUALISATION') ? `CTX${tok.slice(1)}` : `V${tok.slice(1)}`;
    if (/^\d+$/.test(tok)) return `${name.includes('CONTEXTUALISATION') ? 'CTX' : 'SOLO'}${tok}`;
    return tok;
  }
  return null;
}
// V6: scoped local discovery. Only the selected category is scanned.
const LOCAL_CATEGORIES = Object.freeze(['public','private','modes']);
const MODE_NAME = /^_RULES_SOLOLAST_(?:CONTEXTUALISATION|SCRIPTING|RULESOPERATOR)_MODE_[A-Z0-9_]+\.md(?:\.zip)?$/;
// All SOLO Markdown archives share the same authenticated AES-256 reader.
const isProtectedMode=name=>typeof name==='string'&&/^_RULES_(?:SOLOLAST_|PRIVATE_|SOLO\d+_CUSTOM_INSTRUCTIONS)[^/\\]*\.md\.zip$/i.test(name);
const modeMarkdownName=name=>isProtectedMode(name)?name.slice(0,-4):name;
async function readLocalRuleFile(file,name,password=''){
  if(!file.size||file.size>(isProtectedMode(name)?SOLO_MODE_ZIP_MAX:MAX_LOCAL_FILE_BYTES))throw new Error('Invalid local file size: '+name);
  if(isProtectedMode(name))return (await soloOpenModeZip(await file.arrayBuffer(),password)).content;
  return file.text();
}
function resolvePublicSelections(names,available){
  return names.map(name=>{
    if(available.includes(name))return name;
    const matches=available.filter(n=>modeMarkdownName(n)===modeMarkdownName(name)&&(!isProtectedMode(name)||isProtectedMode(n)));
    if(matches.length!==1)throw new Error(matches.length?'Ambiguous public alias: '+name:'Public alias not found: '+name);
    return matches[0];
  });
}
function modeAliasIdentity(name){
  if(!MODE_NAME.test(modeMarkdownName(name)))return null;
  return modeMarkdownName(name).replace(/_MODE_\d+_/,'_MODE_');
}
function resolveModeSelections(names,available){
  const found=names.map(name=>{
    if(available.includes(name))return name;
    const matches=available.filter(candidate=>modeAliasIdentity(candidate)===modeAliasIdentity(name)&&(!isProtectedMode(name)||isProtectedMode(candidate)));
    if(matches.length!==1)throw new Error(matches.length?`Ambiguous mode alias: ${name}`:`Mode alias not found in SOLOLAST: ${name}`);
    return matches[0];
  });
  return [...new Set(found)];
}
function validLocalName(category,name) {
  if (typeof name !== 'string' || name.length>180 || /[\\/]/.test(name)) return false;
  if (category==='public') return validatePublicRuleName(name) && !name.endsWith('.md.zip') && name.endsWith('.md') && !name.includes('_MODE_') || (isProtectedMode(name)&&validatePublicRuleName(name)&&!name.includes('_MODE_')&&modeMarkdownName(name)!==CI_NAME);
  if (category==='modes') return MODE_NAME.test(modeMarkdownName(name));
  if (category==='private') return /^_RULES_PRIVATE_[^/\\]+\.md$/i.test(modeMarkdownName(name));
  return false;
}
function validateLocalCategory(category) {
  if (!LOCAL_CATEGORIES.includes(category)) throw new Error('Invalid local category.');
}
async function localCategoryDirectory(handle,category) {
  try { return await handle.getDirectoryHandle(category==='private'?'SOLO_rules_private':'SOLOLAST',{create:false}); }
  catch(e) { if(e.name==='NotFoundError') return null; throw e; }
}
function localCategoryVersion(category,name,content) {
  if(category==='public'||category==='modes'){
    if(/^_RULES_SOLOLAST_(?:CONTEXTUALISATION|SCRIPTING|RULESOPERATOR)(?:_MODE_[A-Z0-9_]+)?\.md$/.test(name))return canonicalHeaderVersion(name,content);
  }
  if(category==='modes'){
    const match=content.slice(0,16000).match(/^\s*(?:\*\*)?\s*(?:Mode\s+)?Version\s*(?:\*\*)?\s*[:=]\s*(?:\*\*)?\s*([A-Z0-9][A-Z0-9_.-]*\d[A-Z0-9_.-]*|\d)\b/im);
    if(match)return match[1];
  }
  return localVersion(name,content) || (category==='private' ? name.match(/_RULES_PRIVATE_(SOLO\d+)_/)?.[1] : null) || null;
}
async function localRules(sender,category='public',password='') {
  validateChatGPTSender(sender); validateLocalCategory(category);
  const handle = await localGetHandle();
  if (!handle || handle.kind !== 'directory' || await localPermission(handle)!=='granted') {
    const saved = (await chrome.storage.local.get('noxoz_solo_local_fallback_v401')).noxoz_solo_local_fallback_v401;
    if (saved?.items && saved.scope==='SOLOLAST' && category!=='private') return {ok:true,name:saved.name,permission:'snapshot',items:saved.items.filter(item=>validLocalName(category,item.name)).map(({content,...metadata})=>({...metadata,...(isProtectedMode(metadata.name)?{decrypted:false,version:null,error:'Live repository access required to unlock.'}:{version:typeof content==='string'?localCategoryVersion(category,metadata.name,content):canonicalFamilyVersion(metadata.name,metadata.version)||metadata.version})}))};
    return {ok:false,needsPermission:true,error:category==='private'?'Private rules require live read access to the selected repository.':'Select or restore live local repository read access first.'};
  }
  const dir=await localCategoryDirectory(handle,category),items=[];
  if(!dir) throw new Error((category==='private'?'SOLO_rules_private':'SOLOLAST')+' folder is missing from the selected repository root.');
  if(dir) for await(const [name,entry] of dir.entries()) {
    if(entry.kind!=='file' || !validLocalName(category,name)) continue;
    const file=await entry.getFile();
    if(!file.size || file.size>(isProtectedMode(name)?SOLO_MODE_ZIP_MAX:MAX_LOCAL_FILE_BYTES)){
      if(isProtectedMode(name))items.push({name,version:null,size:file.size,protected:true,error:'Invalid or oversized protected ZIP.',source:'local',category});
      continue;
    }
    if(isProtectedMode(name)){
      try{const content=await readLocalRuleFile(file,name,password);items.push({name,version:localCategoryVersion(category,modeMarkdownName(name),content),size:new TextEncoder().encode(content).length,protected:true,decrypted:true,modified:file.lastModified||0,source:'local',category});}
      catch(e){items.push({name,version:null,size:file.size,protected:true,error:String(e.message||e),modified:file.lastModified||0,source:'local',category});}
    }else items.push({name,version:localCategoryVersion(category,name,await file.text()),size:file.size,modified:file.lastModified||0,source:'local',category});
  }
  items.sort((a,b)=>a.name.localeCompare(b.name));
  return {ok:true,name:handle.name,permission:'granted',items};
}
// Button Injection requires a live handle, never a cached snapshot. Private contents
// are read only for explicitly selected files and are never saved in storage.
async function getLocalCI(sender,password='') {
  validateChatGPTSender(sender);
  const handle=await localGetHandle();
  if(handle?.kind!=='directory'||await localPermission(handle)!=='granted') throw new Error('Live local repository read access is required for CI.');
  const folder=await localCategoryDirectory(handle,'public');
  if(!folder)throw new Error('SOLOLAST folder is missing.');
  const names=[];
  for await(const [name,entry] of folder.entries())if(entry.kind==='file'&&(name===CI_NAME||name===CI_NAME+'.zip'))names.push(name);
  if(names.length!==1)throw new Error(names.length?'Ambiguous CI: both Markdown and ZIP exist.':'Local CI file not found.');
  const file=await (await folder.getFileHandle(names[0],{create:false})).getFile();
  const content=await readLocalRuleFile(file,names[0],password);
  if(new TextEncoder().encode(content).length>MAX_CI_BYTES)throw new Error('Invalid local CI file size.');
  if(!content.trim())throw new Error('Local CI file is empty.');
  const version=content.match(/(?:CUSTOM INSTRUCTIONS\s+SOLO|\bCI)\s*0*(\d{1,5})\b/i);
  return {ok:true,text:content,url:'SOLOLAST/'+CI_NAME,source:'local',sourceVersion:version?'CI'+version[1].padStart(3,'0'):null,fetchedAt:new Date().toISOString(),cacheAge:null,sourceTransport:'local-live',...(isProtectedMode(names[0])?{protected:true,decrypted:true}:{})};
}
async function prepareLocalRules(sender,names,category='public',password='') {
  validateChatGPTSender(sender); validateLocalCategory(category);
  if (!Array.isArray(names) || !names.length || names.length>MAX_RULE_SELECTION ||
      new Set(names).size!==names.length || names.some(name=>!validLocalName(category,name)))
    throw new Error('Invalid local SOLO selection.');
  const handle=await localGetHandle();
  const native=handle?.kind==='directory' && await localPermission(handle)==='granted';
  const rules=[];
  if(native) {
    const dir=await localCategoryDirectory(handle,category);
    if(!dir) throw new Error('Local category folder is missing.');
    let resolved=names;
    if(category==='modes'){
      const available=[];
      for await(const [name,entry] of dir.entries())if(entry.kind==='file'&&validLocalName('modes',name))available.push(name);
      resolved=resolveModeSelections(names,available);
    }
    if(category==='public'){
      const available=[];for await(const [name,entry] of dir.entries())if(entry.kind==='file'&&validLocalName('public',name))available.push(name);
      resolved=resolvePublicSelections(names,available);
    }
    for(const name of resolved) {
      const file=await (await dir.getFileHandle(name,{create:false})).getFile();
      const content=await readLocalRuleFile(file,name,password);
      if(!content.trim()) throw new Error(`Empty local file: ${name}`);
      rules.push({name,version:localCategoryVersion(category,modeMarkdownName(name),content),size:isProtectedMode(name)?new TextEncoder().encode(content).length:file.size,...(isProtectedMode(name)?{protected:true,decrypted:true}:{}),modified:file.lastModified||0,source:'local',category,content});
    }
    return {ok:true,rules,source:'local-live'};
  }
  throw new Error('Live repository read access is required. Open the folder selector to restore permission.');
}

// Compare the three canonical aliases independently, from fresh live sources only.
const COMPARE_PUBLIC_NAMES=Object.freeze(['_RULES_SOLOLAST_CONTEXTUALISATION.md','_RULES_SOLOLAST_SCRIPTING.md','_RULES_SOLOLAST_RULESOPERATOR.md']);
async function comparePublicVersions(sender,password=''){
  validateChatGPTSender(sender);
  const capture=async callback=>{let protectedFile=false;try{return await callback(value=>{protectedFile=value;});}catch(e){return {version:null,error:String(e.message||e),protected:protectedFile,decrypted:false};}};
  const pick=(name,names)=>{
    const matches=names.filter(n=>modeMarkdownName(n)===name);
    if(matches.length!==1)throw new Error(matches.length?'Ambiguous plain/protected alias: '+name:'Alias missing: '+name);
    return matches[0];
  };
  const local=async()=>{try{
    const handle=await localGetHandle();
    if(handle?.kind!=='directory'||await localPermission(handle)!=='granted')throw new Error('Live local repository read access required.');
    const folder=await localCategoryDirectory(handle,'public');if(!folder)throw new Error('Local SOLOLAST folder missing.');
    const names=[];for await(const [name,e] of folder.entries())if(e.kind==='file')names.push(name);
    return await Promise.all(COMPARE_PUBLIC_NAMES.map(name=>capture(async mark=>{
      const actual=pick(name,names);mark(isProtectedMode(actual));const file=await (await folder.getFileHandle(actual,{create:false})).getFile();
      const version=canonicalHeaderVersion(name,await readLocalRuleFile(file,actual,password));
      if(!version)throw new Error('Version header unavailable or invalid.');
      return {version,error:null,protected:isProtectedMode(actual),decrypted:isProtectedMode(actual)};
    })));
  }catch(e){return COMPARE_PUBLIC_NAMES.map(()=>({version:null,error:String(e.message||e)}));}};
  const remote=async()=>{try{
    const commit=await getMainCommitSha(sender),entries=await githubDirectory(commit);
    const names=entries.filter(e=>e?.type==='file').map(e=>e.name);
    return await Promise.all(COMPARE_PUBLIC_NAMES.map(name=>capture(async mark=>{
      const actual=pick(name,names);mark(isProtectedMode(actual));const rule=await getRuleAtCommit(actual,commit,password);
      if(!rule.version)throw new Error('Version header unavailable or invalid.');
      return {version:rule.version,error:null,protected:isProtectedMode(actual),decrypted:isProtectedMode(actual)};
    })));
  }catch(e){return COMPARE_PUBLIC_NAMES.map(()=>({version:null,error:String(e.message||e)}));}};
  const [l,r]=await Promise.all([local(),remote()]);
  return {ok:true,rows:COMPARE_PUBLIC_NAMES.map((name,i)=>({name,local:l[i],remote:r[i]})),checkedAt:new Date().toISOString()};
}
async function compareModeVersions(sender,password=''){
  validateChatGPTSender(sender);
  const local=new Map(),remote=new Map();
  let localError=null,remoteError=null;
  const capture=async callback=>{try{const version=await callback();if(!version)throw new Error('Version header unavailable or invalid.');return {version,error:null};}catch(e){return {version:null,error:String(e.message||e)};}};
  await Promise.all([
    (async()=>{try{
      const handle=await localGetHandle();
      if(handle?.kind!=='directory'||await localPermission(handle)!=='granted')throw new Error('Live local repository read access required.');
      const dir=await localCategoryDirectory(handle,'modes');
      if(!dir)throw new Error('Local SOLOLAST folder missing.');
      for await(const [name,entry] of dir.entries()){
        if(entry.kind!=='file'||!validLocalName('modes',name))continue;
        const key=modeMarkdownName(name);
        const item={...await capture(async()=>{const file=await entry.getFile();return canonicalHeaderVersion(key,await readLocalRuleFile(file,name,password));}),protected:isProtectedMode(name)};
        if(item.protected)item.decrypted=!item.error;
        local.set(key,local.has(key)?{version:null,error:'Ambiguous plain/protected mode alias.',protected:local.get(key).protected||item.protected}:item);
      }
    }catch(e){localError=String(e.message||e);}})(),
    (async()=>{try{
      const commit=await getMainCommitSha(sender);
      const entries=await githubDirectory(commit);
      if(!Array.isArray(entries))throw new Error('Invalid GitHub directory listing.');
      for(const entry of entries){
        if(entry?.type!=='file'||!validLocalName('modes',entry.name))continue;
        const key=modeMarkdownName(entry.name);
        const item={...await capture(async()=>(await getRuleAtCommit(entry.name,commit,password)).version),protected:isProtectedMode(entry.name)};
        if(item.protected)item.decrypted=!item.error;
        remote.set(key,remote.has(key)?{version:null,error:'Ambiguous plain/protected mode alias.',protected:remote.get(key).protected||item.protected}:item);
      }
    }catch(e){remoteError=String(e.message||e);}})()
  ]);
  const names=[...new Set([...local.keys(),...remote.keys()])].sort((a,b)=>a.localeCompare(b));
  return {ok:true,rows:names.map(name=>({name,local:local.get(name)||{version:null,error:localError||'Alias missing locally.'},remote:remote.get(name)||{version:null,error:remoteError||'Alias missing on GitHub.'}})),localError,remoteError,checkedAt:new Date().toISOString()};
}
// Resolve only the requested current document mode, without reading unrelated files.
const READ_ALOUD_MODE_NAME = /^_RULES_SOLOLAST_CONTEXTUALISATION_MODE_(?:\d+_)?READ_ALOUD\.md$/;
const DOCUMENT_MODE_NAME = /^_RULES_SOLOLAST_CONTEXTUALISATION_MODE_(?:\d+_)?(?:(?:(?:CREATION|PRODUCTION|GENERATION)_(?:DE_|DES_)?)?(?:DOCUMENTS?|DOCUMENTAIRE|DOCUMENTATION|BUREAUTIQUE)(?:_(?:CREATION|PRODUCTION|GENERATION|PDF|MARKDOWN|DOCX|WORD|MD|ET|AND|DE|DES|FORMATS?|BUREAUTIQUES?))*|DOCUMENT_CREATION_PDF_DOCX_MD|CREATION_(?:PDF|MARKDOWN|DOCX|WORD)(?:_(?:PDF|MARKDOWN|DOCX|WORD|MD|ET|AND))*)\.md$/;
async function resolveDocumentMode(sender,source='local'){
  return resolveDedicatedMode(sender,source,'DOC');
}
async function resolveDedicatedMode(sender,source='local',family='DOC'){
  validateChatGPTSender(sender);
  if(!['RA','DOC'].includes(family))throw new Error('Invalid dedicated mode.');
  const matcher=family==='RA'?READ_ALOUD_MODE_NAME:DOCUMENT_MODE_NAME;
  const label=family==='RA'?'Read Aloud':'Document';
  if(source==='remote'){
    const commit=await getMainCommitSha(sender);
    const entries=await githubDirectory(commit);
    if(!Array.isArray(entries))throw new Error('Invalid GitHub directory listing.');
    const names=entries.filter(e=>e?.type==='file'&&matcher.test(modeMarkdownName(e.name))).map(e=>e.name);
    if(names.length!==1)throw new Error(names.length?`Several remote ${label} aliases found; ${family} requires exactly one.`:`Remote ${label} mode SOLOLAST alias not found.`);
    return {ok:true,name:names[0]};
  }
  if(source!=='local')throw new Error('Invalid mode source.');
  const handle=await localGetHandle();
  if(handle?.kind!=='directory'||await localPermission(handle)!=='granted')throw new Error(`Live local repository read access required for ${family}.`);
  const folder=await localCategoryDirectory(handle,'modes');
  if(!folder)throw new Error('Local SOLOLAST folder missing.');
  const names=[];
  for await(const [name,entry] of folder.entries())if(entry.kind==='file'&&matcher.test(modeMarkdownName(name)))names.push(name);
  if(names.length!==1)throw new Error(names.length?`Several ${label} aliases found; ${family} requires exactly one.`:`${label} mode SOLOLAST alias not found.`);
  return {ok:true,name:names[0]};
}

// OPE only: read the newest matching archive from the live, selected root.
// The IPC bound leaves room for base64/JSON under Chromium's message size limit.
// No archive content is persisted, unpacked, logged or sent to GitHub.
const MAX_OPE_ZIP_BYTES=32*1024*1024;
async function newestOpeArchive(handle){
  let newest=null;
  for await(const [name,entry] of handle.entries()){
    if(entry.kind!=='file'||!/^regles_contextualisation_.+\.zip$/.test(name))continue;
    const file=await entry.getFile();
    if(!newest||file.lastModified>newest.lastModified||(file.lastModified===newest.lastModified&&file.name>newest.name))newest=file;
  }
  if(!newest)throw new Error('No regles_contextualisation_*.zip in the selected local root.');
  if(!newest.size||newest.size>MAX_OPE_ZIP_BYTES)throw new Error('Selected ZIP is empty or exceeds the 32 MiB transfer limit.');
  return newest;
}
async function prepareOpeArchive(sender,href){
  validateChatGPTSender(sender);
  if(sender.frameId!==0||!Number.isInteger(sender.tab?.id)||!sender.documentId||!isChatGPT(sender.url)||!isChatGPT(href)||new URL(sender.url).origin!==new URL(href).origin)throw new Error('OPE ZIP requires the originating ChatGPT top-level document.');
  const verify=async()=>{
    const tab=await chrome.tabs.get(sender.tab.id),win=await chrome.windows.get(tab.windowId);
    if(!tab.active||!win.focused)throw new Error('Originating ChatGPT tab/window lost focus.');
    const [result]=await chrome.scripting.executeScript({target:{tabId:sender.tab.id,documentIds:[sender.documentId]},args:[href],func:url=>location.href===url&&document.hasFocus()&&document.visibilityState==='visible'});
    if(result?.frameId!==0||result.documentId!==sender.documentId||result.result!==true)throw new Error('Originating ChatGPT document or route changed.');
  };
  await verify();
  const handle=await localGetHandle();
  if(handle?.kind!=='directory'||await localPermission(handle)!=='granted')throw new Error('Live local folder permission is required for OPE ZIP. Restore it using the folder selector.');
  const file=await newestOpeArchive(handle),bytes=new Uint8Array(await file.arrayBuffer());
  if(bytes.length!==file.size)throw new Error('ZIP read incomplete.');
  // Avoid spreading a full archive onto the JS call stack.
  const blocks=[];
  for(let i=0;i<bytes.length;i+=16384)blocks.push(String.fromCharCode(...bytes.subarray(i,i+16384)));
  const base64=btoa(blocks.join(''));
  await verify();
  return {ok:true,name:file.name,size:file.size,modified:file.lastModified,base64};
}

// Windows-only verification after the picker origin is closed. Chromium
// can revoke a temporary grant several seconds after the last page closes.
const windowsRepoChecks=new Map();
let windowsRepoGeneration=0;
async function registerWindowsRepoCheck(message,sender){
  if((await chrome.runtime.getPlatformInfo()).os!=='win')throw new Error('Windows permission verification is not applicable.');
  const pickerId=sender.tab?.id;
  if(!Number.isInteger(pickerId)||!Number.isInteger(message.targetTab)||sender.frameId!==0)throw new Error('Invalid repository picker request.');
  const picker=new URL(sender.url||'');
  const expected=new URL(chrome.runtime.getURL('local-repo-picker.html'));
  if(sender.id!==chrome.runtime.id||picker.protocol!==expected.protocol||picker.host!==expected.host||picker.pathname!==expected.pathname||
    Number(picker.searchParams.get('tab'))!==message.targetTab)throw new Error('Invalid repository picker origin or target.');
  const target=await chrome.tabs.get(message.targetTab);
  if(!isChatGPT(target.url||''))throw new Error('Repository target is not a ChatGPT tab.');
  if(typeof message.name!=='string'||!Array.isArray(message.items))throw new Error('Invalid repository metadata.');
  windowsRepoChecks.set(pickerId,{targetTab:message.targetTab,name:message.name,items:message.items,
    restoreAttempt:message.restoreAttempt===true,generation:windowsRepoGeneration});
  return {ok:true};
}
async function verifyWindowsRepoAfterClose(check){
  if(check.generation!==windowsRepoGeneration)return;
  const target=await chrome.tabs.get(check.targetTab).catch(()=>null);
  if(!target||!isChatGPT(target.url||''))return;
  const handle=await localGetHandle();
  if(check.generation!==windowsRepoGeneration||handle?.kind!=='directory'||handle.name!==check.name)return;
  const permission=await localPermission(handle);
  if(check.generation!==windowsRepoGeneration)return;
  // Refresh the actual permission after the selector has closed; never
  // substitute a snapshot for live access or bypass a denied grant.
  await chrome.tabs.sendMessage(check.targetTab,{type:'SOLO_LOCAL_REPO_UPDATED',name:handle.name,
    items:permission==='granted'?check.items:[],permission,windowsPersistentCheck:true}).catch(()=>{});
  if(permission!=='granted'&&!check.restoreAttempt&&check.generation===windowsRepoGeneration){
    await chrome.tabs.create({url:chrome.runtime.getURL(`local-repo-picker.html?tab=${check.targetTab}&restore=1`),
      active:true,windowId:target.windowId});
  }
}
chrome.tabs.onRemoved.addListener(tabId=>{
  const check=windowsRepoChecks.get(tabId);
  if(!check)return;
  windowsRepoChecks.delete(tabId);
  // Chromium's last-page permission revocation timeout is five seconds.
  setTimeout(()=>verifyWindowsRepoAfterClose(check).catch(error=>debug('Windows repository permission verification:',error.message)),6500);
});
async function openLocalPicker(sender) {
  validateChatGPTSender(sender);
  if (!Number.isInteger(sender.tab?.id) || sender.frameId !== 0)
    throw new Error('Folder selection is available only from the main ChatGPT tab.');
  windowsRepoGeneration++;
  const url=chrome.runtime.getURL(`local-repo-picker.html?tab=${sender.tab.id}`);
  const tab=await chrome.tabs.create({url,active:true});
  return {ok:true,pickerTabId:tab.id};
}

// V7.2.6: one narrowly scoped native plain-text paste per explicit green S step.
// No rule text is passed to the debugger worker. No remote writes or network calls.
const nativePasteTabs=new Set();
async function nativePlainPaste(sender,message){
  const tabId=sender.tab?.id,href=message.href,token=message.token,documentId=sender.documentId;
  // MessageSender.url can describe the original document before SPA navigation.
  // Authenticate the sender by origin/frame/document, then verify the LIVE route.
  if(!Number.isInteger(tabId))throw new Error('NATIVE_TARGET: missing originating tab ID.');
  if(sender.frameId!==0)throw new Error('NATIVE_TARGET: sender is not the top frame.');
  if(!isChatGPT(sender.url)||!isChatGPT(href)||new URL(sender.url).origin!==new URL(href).origin)throw new Error('NATIVE_TARGET: invalid or mismatched ChatGPT origin.');
  if(typeof documentId!=='string'||!documentId)throw new Error('NATIVE_TARGET: missing originating document ID.');
  if(typeof token!=='string'||!/^[a-f0-9-]{36}$/i.test(token))throw new Error('NATIVE_TARGET: invalid composer marker.');
  if(nativePasteTabs.size)throw new Error('Native paste already running.');
  nativePasteTabs.add(tabId);
  const target={tabId};let attached=false,phase='VERIFY_TARGET';
  try{
    const verify=async()=>{
      const tab=await chrome.tabs.get(tabId);
      const win=await chrome.windows.get(tab.windowId);
      if(!tab.active||!win.focused)throw new Error('Originating ChatGPT tab/window lost focus.');
      // Do not trust a stale sender.url or tab.url path: target the actual sender
      // document, and compare the live route and per-operation marker there.
      const [check]=await chrome.scripting.executeScript({target:{tabId,documentIds:[documentId]},args:[token,href],func:(marker,url)=>{
        if(location.href!==url)return 'ROUTE_CHANGED';
        if(!document.hasFocus()||document.visibilityState!=='visible')return 'DOCUMENT_NOT_FOCUSED';
        const nodes=[...document.querySelectorAll('[data-noxoz-native-paste]')].filter(n=>n.getAttribute('data-noxoz-native-paste')===marker);
        if(nodes.length!==1)return 'MARKER_MISSING';
        const node=nodes[0];
        if(!node.isConnected||!node.getClientRects().length||!(node.isContentEditable||node instanceof HTMLTextAreaElement)||node.closest('[role="dialog"]'))return 'COMPOSER_INVALID';
        if((node.value||node.innerText||node.textContent||'').trim())return 'COMPOSER_NOT_EMPTY';
        return document.activeElement===node?'OK':'COMPOSER_NOT_FOCUSED';
      }});
      if(check?.frameId!==0||check?.documentId!==documentId)throw new Error('Originating document changed.');
      if(check.result!=='OK')throw new Error(`Native paste target: ${check.result||'UNKNOWN'}`);
    };
    await verify();
    phase='DEBUGGER_ATTACH';await chrome.debugger.attach(target,'1.3');attached=true;
    phase='VERIFY_FOCUSED_TARGET';await verify();
    const key={modifiers:10,key:'V',code:'KeyV',windowsVirtualKeyCode:86,nativeVirtualKeyCode:86};
    // V7.3.0: dispatch only Ctrl+Shift+V (Control=2, Shift=8).
    // The old explicit editing command could execute an additional paste alongside
    // the shortcut's own default action (duplicate corpus observed in V7.2.9).
    // Historical keydown: {type:'rawKeyDown',...key,commands:['PasteAndMatchStyle']}
    phase='KEY_DOWN';await chrome.debugger.sendCommand(target,'Input.dispatchKeyEvent',{type:'rawKeyDown',...key});
    phase='KEY_UP';await chrome.debugger.sendCommand(target,'Input.dispatchKeyEvent',{type:'keyUp',...key});
    return {ok:true};
  }catch(error){
    // Only explicit pre-key focus/marker failures are eligible for recovery.
    // No retry after an attempted keydown, a transport error or a detach failure.
    const retryable=['VERIFY_TARGET','VERIFY_FOCUSED_TARGET'].includes(phase)&&/^Native paste target: (COMPOSER_NOT_FOCUSED|MARKER_MISSING)$/.test(error.message);
    return {ok:false,retryable,error:`${phase}: ${error.message}`};
  }finally{
    try{if(attached)await chrome.debugger.detach(target);}
    catch(error){debug('Native paste debugger detach:',error.message);throw new Error(`DEBUGGER_DETACH (after ${phase}): ${error.message}`);}
    finally{nativePasteTabs.delete(tabId);}
  }
}
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if(message?.type==='SOLO_NATIVE_PLAIN_PASTE'){
    nativePlainPaste(sender,message).then(sendResponse).catch(error=>sendResponse({ok:false,error:String(error.message||error)}));
    return true;
  }

  if (!message || typeof message !== 'object') return false;
  if(message.type==='SOLO_OPEN_MODE_PASSWORD'){
    (async()=>{validateChatGPTSender(sender);if(sender.frameId!==0||!Number.isInteger(sender.tab?.id)||!sender.documentId)throw new Error('Invalid password dialog target.');
      const url=chrome.runtime.getURL('mode-password.html')+'?tab='+sender.tab.id+'&doc='+encodeURIComponent(sender.documentId);
      await chrome.windows.create({url,type:'popup',width:460,height:290,focused:true});return {ok:true};
    })().then(sendResponse).catch(()=>sendResponse({ok:false,error:'Could not open password dialog.'}));return true;
  }
  if(message.type==='SOLO_WINDOWS_REPO_VERIFY'){
    registerWindowsRepoCheck(message,sender).then(sendResponse).catch(error=>sendResponse({ok:false,error:String(error.message||error)}));
    return true;
  }
  if(['SOLO_LOG_GET','SOLO_LOG_SET'].includes(message.type)){
    (async()=>{
      validateChatGPTSender(sender);
      const id=sender.tab?.id;if(!Number.isInteger(id))throw new Error('Missing tab ID.');
      const key='noxoz.solo.debugTab:'+id;
      if(message.type==='SOLO_LOG_GET')return {ok:true,lines:(await chrome.storage.session.get(key))[key]||[]};
      if(!Array.isArray(message.lines)||message.lines.length>500||message.lines.some(l=>typeof l!=='string')||message.lines.join('\n').length>250000)throw new Error('Invalid Developer log history.');
      await chrome.storage.session.set({[key]:message.lines});return {ok:true};
    })().then(sendResponse).catch(e=>sendResponse({ok:false,error:e.message}));return true;
  }
  if(['SOLO_UI_TAB_GET','SOLO_UI_TAB_SET'].includes(message.type)){
    (async()=>{
      validateChatGPTSender(sender);const id=sender.tab?.id;if(!Number.isInteger(id))throw new Error('Missing tab ID.');
      const key=`noxoz.solo.uiTab:${id}`;
      if(message.type==='SOLO_UI_TAB_GET')return {ok:true,...(await chrome.storage.session.get(key))[key]};
      if(!['button','mini','maxiUser','maxiDev'].includes(message.mode))throw new Error('Invalid UI mode.');
      await chrome.storage.session.set({[key]:{mode:message.mode,visible:message.visible===true}});return {ok:true};
    })().then(sendResponse).catch(e=>sendResponse({ok:false,error:e.message}));return true;
  }
  if(message.type==='SOLO_LOCAL_REPO_CLEAR'){
    (async()=>{
      validateChatGPTSender(sender);windowsRepoGeneration++;windowsRepoChecks.clear();const db=await localDB();
      try{await new Promise((resolve,reject)=>{const tx=db.transaction(LOCAL_STORE,'readwrite');tx.objectStore(LOCAL_STORE).delete(LOCAL_HANDLE_KEY);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||new Error('Clear aborted'));});}finally{db.close();}
      await chrome.storage.local.remove('noxoz_solo_local_fallback_v401');
      for(const tab of await chrome.tabs.query({url:['https://chatgpt.com/*','https://chat.openai.com/*']})){
        if(tab.id!==sender.tab?.id)chrome.tabs.sendMessage(tab.id,{type:'SOLO_LOCAL_REPO_UPDATED',name:null,permission:'none',items:[]}).catch(()=>{});
      }
      return {ok:true};
    })().then(sendResponse).catch(e=>sendResponse({ok:false,error:e.message}));return true;
  }
  if (message.type === 'SOLO_OPEN_LOCAL_REPO_PICKER') {
    openLocalPicker(sender).then(sendResponse)
      .catch(e=>sendResponse({ok:false,error:e.message}));
    return true;
  }
  if (message.type === 'SOLO_LOCAL_REPO_STATUS') {
    localStatus(sender).then(sendResponse)
      .catch(e=>sendResponse({ok:false,error:e.message}));
    return true;
  }
  if (message.type === 'SOLO_LOCAL_REPO_LIST') {
    localRules(sender,message.category,message.password||'').then(sendResponse)
      .catch(e=>sendResponse({ok:false,error:e.message}));
    return true;
  }
  if(message.type==='SOLO_PREPARE_OPE_ZIP'){
    prepareOpeArchive(sender,message.href).then(sendResponse).catch(e=>sendResponse({ok:false,error:e.message}));
    return true;
  }
  if (message.type === 'SOLO_PREPARE_LOCAL_RULES') {
    prepareLocalRules(sender,message.names,message.category,message.password||'').then(sendResponse)
      .catch(e=>sendResponse({ok:false,error:e.message}));
    return true;
  }
  if(message.type==='SOLO_LIST_CI'){
    ciEntries(sender,message.source,message.password||'').then(items=>sendResponse({ok:true,items})).catch(e=>sendResponse({ok:false,error:e.message}));return true;
  }
  if(message.type==='SOLO_COMPARE_CI'){
    compareCI(sender,message.password||'').then(sendResponse).catch(e=>sendResponse({ok:false,error:e.message}));return true;
  }
  if (message.type === 'SOLO_GET_CI') {
    selectedCI(sender,message.source,message.password||'',message.name||null).then(sendResponse)
      .catch(error => {debug('CI fetch failed:', error.message);sendResponse({ok:false,error:String(error.message || error)});});
    return true;
  }
  if (message.type === 'SOLO_APPLY_CI_SESSION') {
    applyAuthenticatedCI(sender, message.expectedText,message.source,message.password||'',message.name||null).then(sendResponse)
      .catch(error => sendResponse({ok:false,error:String(error.message || error)}));
    return true;
  }
  if(message.type==='SOLO_COMPARE_MODE_VERSIONS'){
    compareModeVersions(sender,message.password).then(sendResponse).catch(e=>sendResponse({ok:false,error:String(e.message||e)}));return true;
  }
  if(message.type==='SOLO_COMPARE_PUBLIC_VERSIONS'){
    comparePublicVersions(sender,message.password||'').then(sendResponse).catch(e=>sendResponse({ok:false,error:String(e.message||e)}));return true;
  }
  if(message.type==='SOLO_RESOLVE_DEDICATED_MODE'){
    resolveDedicatedMode(sender,message.source??'local',message.family).then(sendResponse).catch(e=>sendResponse({ok:false,error:String(e.message||e)}));return true;
  }
  if(message.type==='SOLO_RESOLVE_DOCUMENT_MODE'){
    resolveDocumentMode(sender,message.source??'local').then(sendResponse).catch(e=>sendResponse({ok:false,error:String(e.message||e)}));return true;
  }
  if (message.type === 'SOLO_LIST_PUBLIC_RULES') {
    listPublicRules(sender,message.category??'public',message.password||'').then(sendResponse)
      .catch(error => {debug('Public SOLO discovery failed:', error.message);sendResponse({ok:false,error:String(error.message || error)});});
    return true;
  }
  if (message.type === 'SOLO_DOWNLOAD_PUBLIC_RULES') {
    downloadPublicRules(sender,message.names,message.category??'public',message.password||'').then(sendResponse)
      .catch(error => {debug('Public SOLO download failed:',error.message);sendResponse({ok:false,error:String(error.message||error)});});
    return true;
  }
  if (message.type === 'SOLO_CONSUME_RELOAD_RESTORE') {
    if (!Number.isInteger(sender.tab?.id)) {sendResponse({ok:false});return true;}
    (async()=>{
      const key=`noxoz.solo.reloadRestore:${sender.tab.id}`;
      const item=(await chrome.storage.local.get(key))[key];
      await chrome.storage.local.remove(key);
      return item && Date.now()-item.time < 120000 ? {ok:true,mode:item.mode} : {ok:false};
    })().then(sendResponse).catch(error=>sendResponse({ok:false,error:error.message}));
    return true;
  }
  if (message.type === 'SOLO_DEV_RELOAD') {
    if (!isChatGPT(sender.url || sender.tab?.url || sender.origin || '')) {
      sendResponse({ok:false,error:'Reload is available only from a ChatGPT tab.'});
      return false;
    }
    // Persist the triggering tab's display level before acknowledging Reload X.
    // The new runtime refreshes ChatGPT tabs; only this tab consumes the marker.
    (async()=>{
      const tabId=sender.tab?.id;
      if(!Number.isInteger(tabId)) throw new Error('Reload X needs a valid ChatGPT tab.');
      const allowed=['button','mini','maxiUser','maxiDev'];
      const mode=allowed.includes(message.restoreMode)?message.restoreMode:'maxiDev';
      await chrome.storage.local.set({[`noxoz.solo.reloadRestore:${tabId}`]:{time:Date.now(),mode}});
      const passwordTabs=await chrome.tabs.query({url:CHAT_URLS});
      await Promise.allSettled(passwordTabs.filter(t=>Number.isInteger(t.id)).map(t=>chrome.tabs.sendMessage(t.id,{type:'SOLO_MODE_PASSWORD_CLEAR'})));
      sendResponse({ok:true,version:VERSION});
      debug(`Reload X restoring ${mode} for tab ${tabId} after runtime restart.`);
      setTimeout(()=>chrome.runtime.reload(),150);
    })().catch(error=>sendResponse({ok:false,error:error.message}));
    return true;
  }
  if (message.type === 'SOLO_SAVE_DEBUG_LOG') {
    if (!isChatGPT(sender.url || sender.tab?.url || sender.origin || '')) {
      sendResponse({ok:false,error:'Log save is allowed only from a ChatGPT tab.'});
      return false;
    }
    const log = typeof message.content === 'string' ? message.content : '';
    if (!log || log.length > 250000) {
      sendResponse({ok:false,error:'Diagnostic log is empty or above the 250 KB limit.'});
      return false;
    }
    const stamp = new Date().toISOString().replace(/[:.]/g,'-');
    const filename = `NoXoZ_SOLO_Control_Center_v${VERSION}_DEBUG_${stamp}.log`;
    const url = `data:text/plain;charset=utf-8,${encodeURIComponent(log)}`;
    chrome.downloads.download({url, filename, saveAs: true})
      .then(downloadId => sendResponse({ok:true, filename, downloadId}))
      .catch(error => sendResponse({ok:false,error:`Save Log failed: ${error.message}`}));
    return true;
  }
  return false;
});

chrome.tabs.onRemoved.addListener(tabId=>{chrome.storage.session.remove([`noxoz.solo.uiTab:${tabId}`,`noxoz.solo.debugTab:${tabId}`]).catch(()=>{});});
