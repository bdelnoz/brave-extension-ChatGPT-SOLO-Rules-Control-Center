/*
################################################################################
# SCRIPT INFORMATION
################################################################################
# Script Name       : local-repo-picker.js
# Script Path       : /local-repo-picker.js
# Project           : NoXoZ SOLO Control Center
# Author            : Bruno DELNOZ / NoXoZ.be
# Email             : bruno.delnoz@protonmail.com
# Version           : V7.6.18
# Date              : 2026-12-29 13:01:35 +0100
# Description       : Read-only local repository chooser with persistent native directory
#                     handles or safe root-only drag/drop and small-file fallback.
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
#                     V5.0.2 - UI integration release metadata only; folder picker behavior unchanged.
#                     V5.0.1 - Preserve validated extension-owned folder picker; no functional change.
#                     V5.0.0 - Keep folder picker behavior unchanged while updating visible release version.
#                     V4.0.3 - Persist explicitly selected local public rule file contents in snapshots for Apply Selected.
#                     V4.0.2 - Prevent recursive file import dialog; add folder drag/drop
#                     root-only reader and select-individual-rule-file fallback.
#                     V4.0.1 - Initial dedicated extension-origin chooser.
################################################################################
*/
'use strict';
const KEY='selected_repo_root', DB='noxoz_solo_local_repo_v400', STORE='handles';
const FALLBACK='noxoz_solo_local_fallback_v401';
const AUTO_KEY='noxoz_solo_auto_inject_v600';
const output=document.getElementById('result');
const choose=document.getElementById('choose');
const grant=document.getElementById('grant');
const input=document.getElementById('fallback');
const droparea=document.getElementById('droparea');
const selectfiles=document.getElementById('selectfiles');
const pickerQuery=new URL(location.href).searchParams;
const targetTab=Number(pickerQuery.get('tab'));
const windowsRestoreVisit=pickerQuery.get('restore')==='1';
let windowsStoredHandle=null;
const msg=(m)=>{output.textContent=m;};
function openDB(){return new Promise((resolve,reject)=>{
  const req=indexedDB.open(DB,1);
  req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(STORE))req.result.createObjectStore(STORE)};
  req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
});}
async function storedHandle(){
  const db=await openDB();try{return await new Promise((resolve,reject)=>{
    const tx=db.transaction(STORE,'readonly');const request=tx.objectStore(STORE).get(KEY);
    request.onsuccess=()=>resolve(request.result||null);request.onerror=()=>reject(request.error);
  });}finally{db.close();}}
async function saveHandle(handle){
  const previous=await storedHandle();
  let same=false;try{same=!!previous&&await previous.isSameEntry(handle);}catch{}
  if(!same)await chrome.storage.local.remove(AUTO_KEY);
  const db=await openDB();try{await new Promise((resolve,reject)=>{
    const tx=db.transaction(STORE,'readwrite');tx.objectStore(STORE).put(handle,KEY);
    tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);
    tx.onabort=()=>reject(tx.error||new Error('Folder storage aborted'));
  });}finally{db.close();}}
async function forgetHandle(){
  const db=await openDB();
  try{await new Promise((resolve,reject)=>{
    const tx=db.transaction(STORE,'readwrite');
    tx.objectStore(STORE).delete(KEY);
    tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);
    tx.onabort=()=>reject(tx.error||new Error('Cannot reset old folder handle'));
  });}finally{db.close();}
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

function version(name,content){
  if(/^_RULES_SOLOLAST_(?:CONTEXTUALISATION|SCRIPTING|RULESOPERATOR)(?:_MODE_[A-Z0-9_]+)?\.md$/.test(name))return canonicalHeaderVersion(name,content);
  const head=content.slice(0,16000);
  if(name.includes('_MODE_')){
    const match=head.match(/^\s*(?:\*\*)?\s*(?:Mode\s+)?Version\s*(?:\*\*)?\s*[:=]\s*(?:\*\*)?\s*([A-Z0-9][A-Z0-9_.-]*\d[A-Z0-9_.-]*|\d)\b/im);
    if(match)return match[1];
  }
  for(const p of [
    /^\s*(?:\*\*)?\s*Version\s*(?:\*\*)?\s*[:=]\s*(?:\*\*)?\s*(SOLO\d+|CTX\d+|OP\d+|SCRIPT\d+|V\d+|\d+)\b/im,
    /^\s*(?:\*\*)?\s*Nom canonique\s*(?:\*\*)?\s*[:=]\s*(?:\*\*)?\s*(SOLO\d+|CTX\d+|OP\d+|SCRIPT\d+|V\d+|\d+)\b/im,
    /^\s*(?:\*\*)?\s*Version actuelle\s*(?:\*\*)?\s*[:=]\s*(?:\*\*)?\s*(SOLO\d+|CTX\d+|OP\d+|SCRIPT\d+|V\d+|\d+)\b/im
  ]){
    const m=head.match(p);if(!m)continue;
    const v=m[1].toUpperCase();
    if(v.startsWith('V'))return name.includes('CONTEXTUALISATION')?'CTX'+v.slice(1):v;
    if(/^\d+$/.test(v))return (name.includes('CONTEXTUALISATION')?'CTX':'SOLO')+v;
    return v;
  }
  return null;
}
// CI now uses the rule prefix but is not an injectable public rule.
const RULE_NAME=/^_RULES_SOLOLAST_(?!CUSTOM_INSTRUCTIONS\.md$)[A-Z0-9_]+\.md$/;
async function enumerate(handle){
  const items=[];
  const folder=await handle.getDirectoryHandle('SOLOLAST',{create:false});
  for await(const [name,entry] of folder.entries()){
    const protectedMode=/^_RULES_SOLOLAST_[A-Z0-9_]+\.md\.zip$/.test(name)&&name!=='_RULES_SOLOLAST_CUSTOM_INSTRUCTIONS.md.zip';
    if(entry.kind!=='file'||(!RULE_NAME.test(name)&&!protectedMode))continue;
    const f=await entry.getFile();if(!f.size||f.size>(protectedMode?850000:800000))continue;
    if(protectedMode){items.push({name,version:null,size:f.size,modified:f.lastModified||0,protected:true,error:'List the relevant category to check password.',source:'local'});continue;}
    items.push({name,version:version(name,await f.text()),size:f.size,modified:f.lastModified||0,source:'local'});
  }
  items.sort((a,b)=>a.name.localeCompare(b.name));return items;
}
async function report(name,items,permission,restoreAttempt=false){
  msg(`Local repository: ${name}\nPublic SOLO rules and modes: ${items.length}\n\n${items.map(i=>i.name+' · '+(i.version||'?')).join('\n')}\n\nReturning to ChatGPT...`);
  if(!Number.isInteger(targetTab)||targetTab<=0)return;
  try{
    const metadata=items.map(({content,...entry})=>entry);
    // Windows: check the read grant after the last picker page closes. A
    // grant observed while this page is open may only be temporary.
    const windows=permission==='granted'&&(await chrome.runtime.getPlatformInfo()).os==='win';
    const reply=windows
      ?await chrome.runtime.sendMessage({type:'SOLO_WINDOWS_REPO_VERIFY',targetTab,name,items:metadata,restoreAttempt:restoreAttempt||windowsRestoreVisit})
      :await chrome.tabs.sendMessage(targetTab,{type:'SOLO_LOCAL_REPO_UPDATED',name,items:metadata,permission});
    if(!reply?.ok)throw new Error(reply?.error||'ChatGPT did not acknowledge the folder selection.');
    await chrome.tabs.update(targetTab,{active:true});
    const current=await chrome.tabs.getCurrent();
    if(current?.id) await chrome.tabs.remove(current.id);
  }catch(e){msg(`Local repository saved: ${name} (${items.length} public SOLO rule/mode file(s)).\nReturn to the ChatGPT tab manually if it is not active.`);}
}
async function pickFolder(){
  if(choose.disabled)return;
  // Call showDirectoryPicker directly in the user's click handler, before any await.
  if(typeof window.showDirectoryPicker!=='function'){
    msg('Native folder access is disabled in Brave. Drag your repository folder into the box below (reads SOLOLAST only), or select public rule .md files individually. Private and Button Injection require live access.');return;
  }
  choose.disabled=true;
  try{
    const handle=await window.showDirectoryPicker({id:'noxoz-solo-repo',mode:'read'});
    const p=typeof handle.queryPermission==='function'?await handle.queryPermission({mode:'read'}):'granted';
    if(p!=='granted' && typeof handle.requestPermission==='function'){
      const permission=await handle.requestPermission({mode:'read'});
      if(permission!=='granted')throw new Error('Read permission not granted.');
    }
    const items=await enumerate(handle);
    await saveHandle(handle);
    await chrome.storage.local.remove(FALLBACK);
    await report(handle.name,items,'granted');
  }catch(e){if(e?.name!=='AbortError')msg(`Local folder selection failed: ${e.message}`);}
  finally{choose.disabled=false;}
}
async function restoreAccess(){
  grant.disabled=true;
  try{
    // On Windows retain the handle loaded when the page opened so the
    // permission request can start directly in this user gesture.
    const handle=windowsStoredHandle||await storedHandle();
    if(!handle)throw new Error('No saved folder handle.');
    // requestPermission must be called from this direct user click.
    const result=await handle.requestPermission({mode:'read'});
    if(result!=='granted')throw new Error('Read access not granted.');
    const items=await enumerate(handle);
    await report(handle.name,items,'granted',true);
  }catch(e){msg(`Cannot restore folder access: ${e.message}`);}
  finally{grant.disabled=false;}
}
choose.addEventListener('click',pickFolder);
grant.addEventListener('click',restoreAccess);
// Read only direct alias files inside the exact SOLOLAST folder; never traverse private or historical folders.
function readEntryFile(entry){return new Promise((resolve,reject)=>entry.file(resolve,reject));}
function readDirectoryChunk(reader){return new Promise((resolve,reject)=>reader.readEntries(resolve,reject));}
async function readDroppedRoot(entry){
  if(!entry?.isDirectory)throw new Error('Drop the repository folder, not a file.');
  const rootReader=entry.createReader();
  let folder;
  while(true){
    const chunk=await readDirectoryChunk(rootReader);if(!chunk.length)break;
    folder=chunk.find(sub=>sub.isDirectory&&sub.name==='SOLOLAST');
    if(folder)break;
  }
  if(!folder)throw new Error('SOLOLAST folder is missing from dropped repository root.');
  const reader=folder.createReader();
  const items=[];
  while(true){
    const chunk=await readDirectoryChunk(reader);
    if(!chunk.length)break;
    for(const sub of chunk){
      if(!sub.isFile || !RULE_NAME.test(sub.name))continue;
      const file=await readEntryFile(sub);
      if(!file.size || file.size>800000)continue;
      const content=await file.text();
      items.push({name:file.name,version:version(file.name,content),size:file.size,modified:file.lastModified||0,source:'local-snapshot',content});
    }
  }
  items.sort((a,b)=>a.name.localeCompare(b.name));return items;
}
async function snapshot(name, items){
  if(!items.length)throw new Error('No matching SOLOLAST rule files found.');
  // Never silently destroy a live or restorable directory selection.
  if(await storedHandle())throw new Error('A repository handle is already saved. Use Restore Local Folder Access, choose a new live folder, or explicitly clear the existing selection before using snapshots.');
  await chrome.storage.local.remove(AUTO_KEY);
  await chrome.storage.local.set({[FALLBACK]:{name,items,scope:'SOLOLAST'}});
  await report(name,items.filter(i=>i.name.startsWith('_RULES_SOLOLAST_')),'snapshot');
}
window.addEventListener('dragover',e=>{e.preventDefault();});
window.addEventListener('drop',e=>{e.preventDefault();});
droparea.addEventListener('dragover',e=>{e.preventDefault();droparea.classList.add('over');});
droparea.addEventListener('dragleave',()=>droparea.classList.remove('over'));
droparea.addEventListener('drop',async e=>{
  e.preventDefault();e.stopPropagation();droparea.classList.remove('over');
  if(choose.disabled)return;
  // Extract entry synchronously from the user drop (before any await).
  const dropped=Array.from(e.dataTransfer?.items||[]);
  const handlePromises=dropped.filter(x=>x.kind==='file'&&typeof x.getAsFileSystemHandle==='function').map(x=>x.getAsFileSystemHandle().catch(()=>null));
  const entry=dropped.map(x=>x.webkitGetAsEntry?.()).find(x=>x?.isDirectory);
  choose.disabled=true;
  try{
    const native=(await Promise.all(handlePromises)).find(h=>h?.kind==='directory');
    if(native&&await native.queryPermission({mode:'read'})==='granted'){
      const items=await enumerate(native);await saveHandle(native);await chrome.storage.local.remove(FALLBACK);await report(native.name,items,'granted');return;
    }
    if(!entry)throw new Error('Folder drag/drop not available: use Select Public Rule Files.');
    msg('Reading matching files inside SOLOLAST only...');
    const items=await readDroppedRoot(entry);
    await snapshot(entry.name,items);
  }catch(err){msg(`Local folder selection failed: ${err.message}`);}
  finally{choose.disabled=false;}
});
selectfiles.addEventListener('click',()=>input.click());
input.addEventListener('change',async()=>{
  const files=Array.from(input.files||[]);input.value='';if(!files.length)return;
  choose.disabled=true;
  try{
    const items=[];
    for(const f of files){
      if(!RULE_NAME.test(f.name) || !f.size || f.size>800000)continue;
      const content=await f.text();
      items.push({name:f.name,version:version(f.name,content),size:f.size,modified:f.lastModified||0,source:'local-snapshot',content});
    }
    items.sort((a,b)=>a.name.localeCompare(b.name));
    await snapshot('Selected public SOLO rule files',items);
  }catch(err){msg(`Local rule files read failed: ${err.message}`);}
  finally{choose.disabled=false;}
});
(async()=>{
  try{const handle=await storedHandle();
    if(!handle)return;
    if((await chrome.runtime.getPlatformInfo()).os==='win')windowsStoredHandle=handle;
    const p=await handle.queryPermission({mode:'read'});
    if(windowsRestoreVisit){
      grant.hidden=false;
      msg(`Saved local folder: ${handle.name}. Windows needs a persistent read grant. Click Restore Local Folder Access and, if offered, choose Allow on every visit. This selector closes after approval.`);
      return;
    }
    if(p==='granted'){
      // Opening the selector must not immediately return to the old folder.
      grant.hidden=false;msg(`Saved local folder: ${handle.name} · live access granted.
Click Restore Local Folder Access to reuse it, or select a different repository.`);
    }else{grant.hidden=false;msg(`Saved local folder: ${handle.name}\nClick Restore Local Folder Access or choose a different folder.`);}
  }catch(e){msg('Choose or drop a local repository folder.');}
})();

if(typeof window.showDirectoryPicker!=='function'){
  choose.title='Brave native folder API disabled; use drag/drop of repository root or select rule files';
  msg('Drag your local repository folder into the box above, or select public rule .md files. Private and Button Injection require live access. No recursive import.');
}
