/*
################################################################################
# SCRIPT INFORMATION
################################################################################
# Script Name       : local-repo-picker.js
# Script Path       : /local-repo-picker.js
# Project           : NoXoZ SOLO Control Center
# Author            : Bruno DELNOZ / NoXoZ.be
# Email             : bruno.delnoz@protonmail.com
# Version           : V6.0.3
# Date              : 2026-11-27
# Description       : Read-only local repository chooser with persistent native directory
#                     handles or safe root-only drag/drop and small-file fallback.
# Changelog         : V6.0.3 - Verify logical new-chat transitions with reused SPA composers; add waiting diagnostics.
#                     V6.0.2 - New-chat composer isolation and 20-file attachment ceiling.
#                     V6.0.1 - Restore visible rule checkboxes; no injection logic change.
#                     V6.0.0 - Local Public/Private/Modes and independent Auto Inject / manual RELOAD.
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
const targetTab=Number(new URL(location.href).searchParams.get('tab'));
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
function version(name,content){
  const head=content.slice(0,16000);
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
async function enumerate(handle){
  const items=[];
  for await(const [name,entry] of handle.entries()){
    if(entry.kind!=='file'||!name.startsWith('_RULES_SOLOLAST_'))continue;
    const f=await entry.getFile();if(!f.size||f.size>800000)continue;
    items.push({name,version:version(name,await f.text()),size:f.size,modified:f.lastModified||0,source:'local'});
  }
  items.sort((a,b)=>a.name.localeCompare(b.name));return items;
}
async function report(name,items,permission){
  msg(`Local repository: ${name}\nPublic SOLO rules: ${items.length}\n\n${items.map(i=>i.name+' · '+(i.version||'?')).join('\n')}\n\nReturning to ChatGPT...`);
  if(!Number.isInteger(targetTab)||targetTab<=0)return;
  try{
    await chrome.tabs.sendMessage(targetTab,{type:'SOLO_LOCAL_REPO_UPDATED',name,items:items.map(({content,...metadata})=>metadata),permission});
    await chrome.tabs.update(targetTab,{active:true});
    const current=await chrome.tabs.getCurrent();
    if(current?.id) await chrome.tabs.remove(current.id);
  }catch(e){msg(`Local repository saved: ${name} (${items.length} public SOLO rule(s)).\nReturn to the ChatGPT tab manually if it is not active.`);}
}
async function pickFolder(){
  if(choose.disabled)return;
  // Call showDirectoryPicker directly in the user's click handler, before any await.
  if(typeof window.showDirectoryPicker!=='function'){
    msg('Native folder access is disabled in Brave. Drag your repository folder into the box below (reads root only), or select public rule / mode .md files individually. Private and Auto Inject require live access.');return;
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
    const handle=await storedHandle();
    if(!handle)throw new Error('No saved folder handle.');
    // requestPermission must be called from this direct user click.
    const result=await handle.requestPermission({mode:'read'});
    if(result!=='granted')throw new Error('Read access not granted.');
    const items=await enumerate(handle);
    await report(handle.name,items,'granted');
  }catch(e){msg(`Cannot restore folder access: ${e.message}`);}
  finally{grant.disabled=false;}
}
choose.addEventListener('click',pickFolder);
grant.addEventListener('click',restoreAccess);
// Read only the directory's direct children. Never descend into .git/.private or any subfolder.
function readEntryFile(entry){return new Promise((resolve,reject)=>entry.file(resolve,reject));}
function readDirectoryChunk(reader){return new Promise((resolve,reject)=>reader.readEntries(resolve,reject));}
async function readDroppedRoot(entry){
  if(!entry?.isDirectory)throw new Error('Drop the repository folder, not a file.');
  const reader=entry.createReader();
  const items=[];
  while(true){
    const chunk=await readDirectoryChunk(reader);
    if(!chunk.length)break;
    for(const sub of chunk){
      if(!sub.isFile || !/^_(?:RULES|MODE)_SOLOLAST_/.test(sub.name))continue;
      const file=await readEntryFile(sub);
      if(!file.size || file.size>800000)continue;
      const content=await file.text();
      items.push({name:file.name,version:version(file.name,content),size:file.size,modified:file.lastModified||0,source:'local-snapshot',content});
    }
  }
  items.sort((a,b)=>a.name.localeCompare(b.name));return items;
}
async function snapshot(name, items){
  if(!items.length)throw new Error('No root-level SOLOLAST rule or mode files found.');
  // A snapshot takes priority over any previously selected native handle.
  await forgetHandle();
  await chrome.storage.local.remove(AUTO_KEY);
  await chrome.storage.local.set({[FALLBACK]:{name,items}});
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
    if(!entry)throw new Error('Folder drag/drop not available: use Select Public Rule / Mode Files.');
    msg('Reading matching files at repository root only...');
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
      if(!/^_(?:RULES|MODE)_SOLOLAST_/.test(f.name) || !f.size || f.size>800000)continue;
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
    const p=await handle.queryPermission({mode:'read'});
    if(p==='granted'){
      const items=await enumerate(handle);await report(handle.name,items,'granted');
    }else{grant.hidden=false;msg(`Saved local folder: ${handle.name}\nClick Restore Local Folder Access or choose a different folder.`);}
  }catch(e){msg('Choose or drop a local repository folder.');}
})();

if(typeof window.showDirectoryPicker!=='function'){
  choose.title='Brave native folder API disabled; use drag/drop of repository root or select rule files';
  msg('Drag your local repository folder into the box above, or select public rule / mode .md files. Private and Auto Inject require live access. No recursive import.');
}
