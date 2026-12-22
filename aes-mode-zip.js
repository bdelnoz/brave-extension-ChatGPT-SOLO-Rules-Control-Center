/* NoXoZ SOLO Control Center 7.6.15 — bounded WinZip AES-256 reader.
 * Cryptographic primitives are provided by Web Crypto. No external service,
 * disk extraction, password storage, or ZipCrypto fallback. */
'use strict';
const SOLO_MODE_ZIP_MAX=850000;
const SOLO_MODE_TEXT_MAX=800000;
const SOLO_ZIP_ERROR='Invalid or unsupported AES-256 mode ZIP.';
function soloZipCrc32(bytes){
  let crc=0xffffffff;
  for(const byte of bytes){crc^=byte;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}
  return (crc^0xffffffff)>>>0;
}
async function soloOpenModeZip(input,password){
  if(typeof password!=='string'||!password.length)throw new Error('Password required. Use Set Password.');
  if(password.length>1024)throw new Error('Password is too long.');
  const fail=()=>{throw new Error(SOLO_ZIP_ERROR);};
  const b=input instanceof Uint8Array?input:new Uint8Array(input), v=new DataView(b.buffer,b.byteOffset,b.byteLength);
  if(b.length<22||b.length>SOLO_MODE_ZIP_MAX)fail();
  const u16=i=>{if(i<0||i+2>b.length)fail();return v.getUint16(i,true);},u32=i=>{if(i<0||i+4>b.length)fail();return v.getUint32(i,true);};
  let end=-1;
  for(let i=b.length-22;i>=Math.max(0,b.length-65557);i--)if(u32(i)===0x06054b50&&i+22+u16(i+20)===b.length){end=i;break;}
  if(end<0||u16(end+4)||u16(end+6)||u16(end+8)!==1||u16(end+10)!==1)fail();
  const cd=u32(end+16),cdSize=u32(end+12);
  if(cdSize<46||cd+cdSize!==end||u32(cd)!==0x02014b50)fail();
  const flags=u16(cd+8),method=u16(cd+10),crc=u32(cd+16),packed=u32(cd+20),size=u32(cd+24),
    n=u16(cd+28),x=u16(cd+30),comment=u16(cd+32),local=u32(cd+42);
  if(!(flags&1)||(flags&0x2040)||method!==99||!size||size>SOLO_MODE_TEXT_MAX||packed<28||packed>SOLO_MODE_ZIP_MAX||cd+46+n+x+comment!==end||u16(cd+34)!==0||local!==0)fail();
  const decodeName=(start,len)=>{try{return new TextDecoder('utf-8',{fatal:true}).decode(b.subarray(start,start+len));}catch{fail();}};
  const name=decodeName(cd+46,n);
  if(!/^[^\\/\x00-\x1f]+\.md$/i.test(name)||name==='..md')fail();
  // Only a regular file: reject Unix symlinks, directories and device entries.
  const attrs=u32(cd+38),unixType=(attrs>>>16)&0xf000;
  if((attrs&0x10)||(unixType&&unixType!==0x8000))fail();
  const aes=(start,len)=>{
    let at=start,found=null;
    while(at<start+len){if(at+4>start+len)fail();const id=u16(at),l=u16(at+2);at+=4;if(at+l>start+len)fail();
      if(id===0x9901){if(found||l!==7)fail();const version=u16(at),vendor=u16(at+2),strength=b[at+4],compression=u16(at+5);
        if(![1,2].includes(version)||vendor!==0x4541||strength!==3||![0,8].includes(compression))fail();found={version,compression};}
      at+=l;
    } if(!found)fail();return found;
  };
  const entry=aes(cd+46+n,x);
  if(u32(local)!==0x04034b50||u16(local+6)!==flags||u16(local+8)!==99)fail();
  const ln=u16(local+26),lx=u16(local+28),start=local+30+ln+lx;
  if(start>cd||start+packed>cd||decodeName(local+30,ln)!==name)fail();
  const localAes=aes(local+30+ln,lx);
  if(localAes.version!==entry.version||localAes.compression!==entry.compression)fail();
  if(!(flags&8)&&(u32(local+14)!==crc||u32(local+18)!==packed||u32(local+22)!==size))fail();
  // Reject hidden local entries/trailing data; only a valid optional descriptor can follow ciphertext.
  const dataEnd=start+packed;
  if(flags&8){
    let descriptor=dataEnd;
    if(cd-dataEnd===16&&u32(descriptor)===0x08074b50)descriptor+=4;
    if(cd-descriptor!==12||u32(descriptor)!==crc||u32(descriptor+4)!==packed||u32(descriptor+8)!==size)fail();
  }else if(dataEnd!==cd)fail();
  // WinZip AES: 16-byte salt, 2-byte password verifier, ciphertext, 10-byte HMAC-SHA1.
  const salt=b.subarray(start,start+16),verifier=b.subarray(start+16,start+18),cipher=b.subarray(start+18,start+packed-10),tag=b.subarray(start+packed-10,start+packed);
  const pass=new TextEncoder().encode(password);
  let keys,plain;
  try{
    const base=await crypto.subtle.importKey('raw',pass,'PBKDF2',false,['deriveBits']);
    keys=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-1',salt,iterations:1000},base,528));
    const hmac=await crypto.subtle.importKey('raw',keys.subarray(32,64),{name:'HMAC',hash:'SHA-1'},false,['sign']);
    const mac=new Uint8Array(await crypto.subtle.sign('HMAC',hmac,cipher));
    let diff=(keys[64]^verifier[0])|(keys[65]^verifier[1]);for(let i=0;i<10;i++)diff|=mac[i]^tag[i];
    mac.fill(0);if(diff)throw new Error('Incorrect password or damaged protected mode ZIP.');
    const key=await crypto.subtle.importKey('raw',keys.subarray(0,32),'AES-CTR',false,['decrypt']);
    plain=new Uint8Array(cipher.length);
    // WinZip counts little-endian from 1, unlike Web Crypto's multi-block CTR.
    // Use one standard AES-CTR block per counter, with bounded parallelism.
    for(let startBlock=0;startBlock<Math.ceil(cipher.length/16);startBlock+=128){
      const tasks=[];
      for(let j=startBlock;j<Math.min(startBlock+128,Math.ceil(cipher.length/16));j++){
        const ctr=new Uint8Array(16);new DataView(ctr.buffer).setUint32(0,j+1,true);
        tasks.push(crypto.subtle.decrypt({name:'AES-CTR',counter:ctr,length:128},key,cipher.subarray(j*16,Math.min(j*16+16,cipher.length))).then(result=>{const bytes=new Uint8Array(result);plain.set(bytes,j*16);bytes.fill(0);}));
      }
      await Promise.all(tasks);
    }
    let output=plain;
    if(entry.compression===8){
      const reader=new Blob([plain]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
      output=new Uint8Array(size);let offset=0;
      try{for(;;){const {done,value}=await reader.read();if(done)break;if(offset+value.length>size)fail();output.set(value,offset);offset+=value.length;}if(offset!==size)fail();}
      catch(e){await reader.cancel().catch(()=>{});output.fill(0);throw new Error(SOLO_ZIP_ERROR);}
      finally{reader.releaseLock();}
    }
    try{
      if(output.length!==size||(entry.version===1&&soloZipCrc32(output)!==crc))fail();
      const content=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(output);
      if(!content.trim())fail();return {content,bytes:size};
    }finally{if(output!==plain)output.fill(0);}
  }finally{pass.fill(0);keys?.fill(0);plain?.fill(0);}
}
