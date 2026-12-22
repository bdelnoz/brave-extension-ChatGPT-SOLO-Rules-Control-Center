'use strict';
const params=new URL(location.href).searchParams;
const tabId=Number(params.get('tab')),documentId=params.get('doc');
const input=document.getElementById('password'),stars=document.getElementById('stars'),status=document.getElementById('status');
let busy=false;
function clear(){input.value='';stars.textContent='';}
input.addEventListener('input',()=>{stars.textContent='*'.repeat(input.value.length);stars.scrollLeft=stars.scrollWidth;});
async function send(password){
  if(busy)return;busy=true;clear();
  try{
    if(!Number.isInteger(tabId)||tabId<=0||!documentId)throw new Error('Invalid target.');
    const response=await chrome.tabs.sendMessage(tabId,{type:'SOLO_MODE_PASSWORD_SET',password},{documentId});
    if(!response?.ok)throw new Error('Target is no longer available.');
    window.close();
  }catch{status.textContent='Password was not set. The ChatGPT tab may have refreshed. Open Set Password again.';}
  finally{password='';busy=false;}
}
document.getElementById('form').addEventListener('submit',e=>{e.preventDefault();if(input.value)void send(input.value);});
document.getElementById('clear').addEventListener('click',()=>void send(''));
document.getElementById('cancel').addEventListener('click',()=>{clear();window.close();});
window.addEventListener('pagehide',clear);
