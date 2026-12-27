const API='https://api.nexadev.my.id',UP='https://clooud.my.id/uploder/',DOCS=API;
const TIMEOUT=120000;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SP='<i data-lucide="loader-circle" class="spin"></i>';
const pad=n=>String(n).padStart(2,'0');
const today=()=>{const d=new Date();return pad(d.getDate())+'/'+pad(d.getMonth()+1)+'/'+d.getFullYear()};
const hm=s=>{const d=new Date();return pad(d.getHours())+s+pad(d.getMinutes())};
const toast=m=>{const t=$('#toast');t.textContent=m;t.style.bottom=document.querySelector('body>.sheet:not([hidden])')?'calc(96px + env(safe-area-inset-bottom))':'';t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2600)};
const view=$('#view');
let curAyat=[],ARGS=[],kreq=0;
$('#docs').href=DOCS;

/* ===== set ikon garis (24x24) ===== */
const ICN={
'arrow-up-right':'<path d="M7 17 17 7"/><path d="M8 7h9v9"/>',
'log-in':'<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M4 12h11"/><path d="m11 8 4 4-4 4"/>',
'log-out':'<path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4"/><path d="M9 12h11"/><path d="m16 8 4 4-4 4"/>',
'user-plus':'<circle cx="9.5" cy="8" r="3.8"/><path d="M2.5 20c0-3.6 3.1-6 7-6s7 2.4 7 6"/><path d="M19 8v6M16 11h6"/>',
'lock':'<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><path d="M12 15v2"/>',
'mail':'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7.5 8.5 6 8.5-6"/>',
'eye':'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
'eye-off':'<path d="M4 4l16 16"/><path d="M9.9 5.8A9.7 9.7 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-2.7 3.5"/><path d="M6.1 7.6A16 16 0 0 0 2.5 12S6 18.5 12 18.5c1.3 0 2.5-.3 3.6-.8"/><path d="M10 10a3 3 0 0 0 4 4"/>',
'shield-check':'<path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.2 7.5 9.5 4.4-1.3 7.5-4.9 7.5-9.5V6z"/><path d="m8.8 12.2 2.3 2.3 4.3-4.6"/>',
'layout-dashboard':'<rect x="3.5" y="3.5" width="7.5" height="9" rx="2"/><rect x="13" y="3.5" width="7.5" height="5.5" rx="2"/><rect x="13" y="11.5" width="7.5" height="9" rx="2"/><rect x="3.5" y="15" width="7.5" height="5.5" rx="2"/>',
'home':'<path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5.5h4V20"/>',
'star':'<path d="m12 3.2 2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 17.1l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
'history':'<path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3.5 8.5"/><path d="M3.5 4v4.5H8"/><path d="M12 8v4.5l3 1.8"/>',
'trash':'<path d="M4 7h16"/><path d="M9 7V4.5h6V7"/><path d="M6 7l1 13h10l1-13"/><path d="M10 11v5M14 11v5"/>',
'layers':'<path d="M12 3 3 8l9 5 9-5-9-5z"/><path d="m3 12.5 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
'trending-up':'<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
'code-xml':'<path d="m8 8-4 4 4 4"/><path d="m16 8 4 4-4 4"/><path d="m13.5 6-3 12"/>',
'sun':'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>',
'moon':'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',
'users':'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.7a3.5 3.5 0 0 1 0 6.6"/><path d="M18 14.3c2.2.7 3.5 2.6 3.5 5.7"/>',
'user':'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
'message-square-text':'<path d="M4 4h16v12H9l-5 4V4z"/><path d="M8 9h8"/><path d="M8 12.5h5"/>',
'message-square-quote':'<path d="M4 4h16v12H9l-5 4V4z"/><path d="M9 8.5h2v2.5H9z"/><path d="M13 8.5h2v2.5h-2z"/>',
'smartphone':'<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
'message-circle':'<path d="M4 20l1.3-4.2A8.5 8.5 0 1 1 8.2 18.7z"/>',
'music-2':'<circle cx="8" cy="18" r="3"/><path d="M11 18V5l10-2v13"/><circle cx="18" cy="16" r="3"/>',
'message-square':'<rect x="3.5" y="4" width="17" height="12" rx="3"/><path d="M8 16v4l4-4"/>',
'camera':'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
'phone-call':'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/><path d="M15 3.5a6 6 0 0 1 5.5 5.5"/><path d="M15 7a3 3 0 0 1 2 2"/>',
'video':'<rect x="3" y="6" width="13" height="12" rx="2.5"/><path d="m16 10.5 5-3v9l-5-3z"/>',
'clapperboard':'<rect x="3.5" y="9" width="17" height="11" rx="2"/><path d="m3.5 9 1.2-4.5 15.8-1.5 0 6"/><path d="m8 5 2 4"/><path d="m13 4.4 2 4.6"/>',
'headphones':'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3.5" y="14" width="4" height="6.5" rx="1.5"/><rect x="16.5" y="14" width="4" height="6.5" rx="1.5"/>',
'disc-3':'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M5.5 12A6.5 6.5 0 0 1 12 5.5"/>',
'hard-drive-download':'<rect x="3" y="14" width="18" height="6" rx="2"/><path d="M12 3v7"/><path d="m9 7.5 3 3 3-3"/><path d="M7 17h.01"/>',
'pin':'<path d="M9 4h6l-.8 5.5 3.3 3.5H6.5l3.3-3.5z"/><path d="M12 13v8"/>',
'crosshair':'<circle cx="12" cy="12" r="8"/><path d="M12 2v6M12 16v6M2 12h6M16 12h6"/>',
'sliders-horizontal':'<path d="M3 7h10M17 7h4M3 17h4M11 17h10"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
'sparkles':'<path d="M10 3.5 12 9l5.5 2-5.5 2-2 5.5L8 13l-5.5-2L8 9z"/><path d="M18.5 3v4M16.5 5h4"/>',
'cloud-upload':'<path d="M7 18a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 9.5 4 4 0 0 1 17.5 18"/><path d="M12 21v-8"/><path d="m9 15.5 3-3 3 3"/>',
'search':'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 5 5"/>',
'upload':'<path d="M12 16V4"/><path d="m7 8.5 5-5 5 5"/><path d="M4 15v4.5h16V15"/>',
'clipboard-paste':'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9z"/><path d="M9 13h6M9 17h4"/>',
'arrow-left':'<path d="M19 12H5"/><path d="m11 6-6 6 6 6"/>',
'arrow-right':'<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
'play':'<path d="M7 4.5v15l12-7.5z"/>',
'loader-circle':'<path d="M21 12a9 9 0 1 1-6.2-8.55"/>',
'triangle-alert':'<path d="M12 3.5 22 20H2z"/><path d="M12 10v4.5"/><path d="M12 17.5h.01"/>',
'check':'<path d="m4 12.5 5 5L20 6.5"/>',
'copy':'<rect x="8.5" y="8.5" width="12" height="12" rx="2"/><path d="M15.5 8.5V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7.5a2 2 0 0 0 2 2h2.5"/>',
'download':'<path d="M12 4v12"/><path d="m7 11.5 5 5 5-5"/><path d="M4 20h16"/>',
'external-link':'<path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 19V8a1.5 1.5 0 0 1 1.5-1.5H10"/>',
'music':'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
'film':'<rect x="3.5" y="3.5" width="17" height="17" rx="2.5"/><path d="M8 3.5v17M16 3.5v17M3.5 12h17"/>',
'file-down':'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M12 11.5v6"/><path d="m9.5 15 2.5 2.5 2.5-2.5"/>',
'file':'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>',
'link':'<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/>',
'image':'<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="m4 18 5-5 4 4 3-3 4.5 4"/>',
'hard-drive':'<rect x="3" y="14" width="18" height="6" rx="2"/><path d="m5 14 2-9h10l2 9"/><path d="M7 17h.01"/>',
'bot':'<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V4.5"/><circle cx="12" cy="3.5" r="1"/><circle cx="9" cy="14" r="1.2"/><circle cx="15" cy="14" r="1.2"/>',
'qr-code':'<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><path d="M14 14h3v3h-3zM20.5 14v3.5H17M14 20.5h3"/>',
'book-open':'<path d="M12 6.5C10.5 5 8 4.5 3.5 4.5v14c4.5 0 7 .5 8.5 2 1.5-1.5 4-2 8.5-2v-14C16 4.5 13.5 5 12 6.5z"/><path d="M12 6.5v14"/>',
'library':'<path d="M4 4.5v15"/><path d="M9 4.5v15"/><path d="m13.5 5.5 4.2-1 3 14.5-4.2 1z"/>',
'send':'<path d="M21 3 10 14"/><path d="M21 3l-6.5 18-4-7-7-4z"/>',
'sticker':'<path d="M21 12.5V6a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h6.5z"/><path d="M12.5 21v-4.5a4 4 0 0 1 4-4H21"/><path d="M8.5 9.5h.01M15.5 9.5h.01"/>',
'refresh-cw':'<path d="M20 11a8 8 0 0 0-14.3-4.5L4 8.5"/><path d="M4 4v4.5h4.5"/><path d="M4 13a8 8 0 0 0 14.3 4.5L20 15.5"/><path d="M20 20v-4.5h-4.5"/>',
'key-round':'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9"/><path d="m17 6 3 3"/><path d="m14.5 8.5 2 2"/>',
'type':'<path d="M5 6.5V4.5h14v2"/><path d="M12 4.5v15"/><path d="M9 19.5h6"/>',
'x':'<path d="M6 6l12 12"/><path d="M18 6 6 18"/>',
'crop':'<path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M18 22V8a2 2 0 0 0-2-2H2"/>',
'pause':'<path d="M8 5v14"/><path d="M16 5v14"/>',
'save':'<path d="M5 3.5h11l3.5 3.5v12a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V5A1.5 1.5 0 0 1 5 3.5z"/><path d="M7.5 3.5v5h8v-5"/><rect x="7" y="13" width="10" height="7.5" rx="1"/>',
'gamepad-2':'<rect x="2.5" y="7" width="19" height="11" rx="4.5"/><path d="M7.5 10.5v4M5.5 12.5h4"/><path d="M15.5 12h.01M18 14h.01"/>',
'at-sign':'<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>',
'eraser':'<path d="m7 21-4.3-4.3a1.5 1.5 0 0 1 0-2.1L13.4 3.9a1.5 1.5 0 0 1 2.1 0l5.6 5.6a1.5 1.5 0 0 1 0 2.1L11 21"/><path d="M22 21H7"/><path d="m5.5 10.5 8 8"/>',
'clock':'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
'map-pin':'<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
'calendar':'<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
'moon-star':'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/><path d="M17.5 3v4M15.5 5h4"/>',
'gem':'<path d="M6 3.5h12l3.5 5L12 20.5 2.5 8.5z"/><path d="M2.5 8.5h19"/><path d="m9 3.5-1.5 5L12 20.5l4.5-12-1.5-5"/>',
'pen-tool':'<path d="m12 19 7-7 3 3-7 7z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18z"/><path d="m2 2 7.6 7.6"/><circle cx="11" cy="11" r="2"/>',
'file-image':'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><circle cx="9.5" cy="12.5" r="1.3"/><path d="m7 18 3.5-3 2.5 2 2-1.5 2 2.5"/>',
'audio-lines':'<path d="M3 10v4M7 6v12M11 3v18M15 8v8M19 5v14M22 10v4"/>',
'megaphone':'<path d="m3 11 15-6v14L3 13z"/><path d="M3 11v2"/><path d="M7 14.5 8.5 20h3L10 15.8"/><path d="M21 9.5v5"/>',
'plus-circle':'<circle cx="12" cy="12" r="9"/><path d="M12 7.5v9M7.5 12h9"/>'
};
const dash=s=>s.replace(/<(path|circle|rect|line|polyline|ellipse)\b/g,'<$1 pathLength="1"');
function ic(){
  $$('i[data-lucide]').forEach(el=>{
    const t=document.createElement('template');
    t.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">'+dash(ICN[el.dataset.lucide]||ICN.file)+'</svg>';
    const s=t.content.firstChild;
    s.setAttribute('class',((el.getAttribute('class')||'')+' ico').trim());
    el.replaceWith(s);
  });
}

/* ===== status API ===== */
async function ping(){
  const st=$('#st'),ac=new AbortController(),t=setTimeout(()=>ac.abort(),9000);
  try{await fetch(API+'/',{mode:'no-cors',cache:'no-store',signal:ac.signal});st.className='st';$('span',st).textContent='API aktif'}
  catch{st.className='st off';$('span',st).textContent='API offline'}
  finally{clearTimeout(t)}
}

/* ===== network ===== */
const PROXY='';
const PX=[
  PROXY&&(u=>PROXY+encodeURIComponent(u)),
  u=>'https://corsproxy.io/?url='+encodeURIComponent(u),
  u=>'https://api.allorigins.win/raw?url='+encodeURIComponent(u),
  u=>'https://api.codetabs.com/v1/proxy/?quest='+encodeURIComponent(u),
  u=>'https://thingproxy.freeboard.io/fetch/'+u,
  u=>'https://cors.eu.org/'+u
].filter(Boolean);
const noCors=new Set();
async function smart(url,opt={},timeout=TIMEOUT,strict=false){
  const host=new URL(url).origin,order=[];
  if(PROXY)order.push({u:PX[0](url)});
  if(!noCors.has(host))order.push({u:url,direct:1});
  PX.slice(PROXY?1:0).forEach(p=>order.push({u:p(url)}));
  const end=Date.now()+timeout;
  let bad=null,last,timedOut=false;
  for(const s of order){
    const left=end-Date.now();
    if(left<=0){timedOut=true;break}
    const ac=new AbortController(),t=setTimeout(()=>ac.abort(),left);
    try{
      const r=await fetch(s.u,{...opt,signal:ac.signal});
      clearTimeout(t);
      if(r.ok)return r;
      if(!strict&&(s.direct||[400,401,404,422].includes(r.status)))return r;
      bad=bad||r;
    }catch(e){
      clearTimeout(t);last=e;
      if(e.name==='AbortError'){timedOut=true;break}
      if(s.direct)noCors.add(host);
    }
  }
  if(bad&&!strict)return bad;
  const er=new Error(timedOut?'Waktu habis (2 menit). Coba lagi.':'Gagal terhubung ke server (CORS/jaringan). Coba lagi.');
  er.net=true;er.timeout=timedOut;throw er;
}
async function upload(file){
  if(file.size>100*1024*1024)throw new Error('Melebihi 100 MB');
  const fd=new FormData();fd.append('files[]',file);
  let r;
  try{r=await smart(UP,{method:'POST',body:fd})}
  catch(e){if(e.net&&!e.timeout)throw new Error('Upload diblokir CORS: aktifkan header CORS di server uploader');throw e}
  let j;try{j=await r.json()}catch{throw new Error('Respons uploader tidak valid')}
  const u=j&&j.files&&j.files[0]&&j.files[0].url;
  if(!j.success||!u)throw new Error(j.error||j.message||'Upload gagal');
  return u;
}

/* ===== unduh ===== */
const EXT={'image/jpeg':'jpg','image/png':'png','image/webp':'webp','image/gif':'gif','video/mp4':'mp4','audio/mpeg':'mp3','audio/mp4':'m4a','application/zip':'zip','application/xml':'xml','text/xml':'xml'};
const ext=m=>EXT[(m||'').split(';')[0]]||'';
function save(b,n){const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),8000)}
async function dl(url,name,btn){
  const old=btn&&btn.innerHTML;
  if(btn){btn.disabled=true;btn.innerHTML=SP+' Konversi...';ic()}
  try{
    const r=await smart(url,{},TIMEOUT,true);
    const b=await r.blob();
    const n=name||'file';
    save(b,/\.\w{2,5}$/.test(n)?n:n+'.'+(ext(b.type)||'bin'));
    toast('Berhasil diunduh');
  }catch(e){
    window.open(url,'_blank');
    toast('Konversi gagal, dibuka di tab baru');
  }finally{if(btn){btn.disabled=false;btn.innerHTML=old;ic()}}
}

/* HLS (SoundCloud): ambil playlist, unduh semua potongan, gabung jadi satu file audio */
async function hlsGet(u){
  for(let k=0;;k++){
    const ac=new AbortController(),t=setTimeout(()=>ac.abort(),60000);
    try{
      const r=await fetch(u,{signal:ac.signal,referrerPolicy:'no-referrer'});
      if(!r.ok)throw new Error('HTTP '+r.status);
      return await r.arrayBuffer();
    }catch(e){
      if(k>=2)throw e;
      await new Promise(ok=>setTimeout(ok,800*(k+1)));
    }finally{clearTimeout(t)}
  }
}
async function hlsDl(url,name,btn){
  const old=btn.innerHTML;btn.disabled=true;
  const say=x=>{btn.innerHTML=SP+' '+x;ic()};say('Menyiapkan');
  try{
    const read=async u=>new TextDecoder().decode(await hlsGet(u));
    const lines=x=>x.split('\n').map(l=>l.trim()).filter(Boolean);
    let base=url,m=await read(base);
    if(m.includes('#EXT-X-STREAM-INF')){
      const L=lines(m),i=L.findIndex(l=>l.startsWith('#EXT-X-STREAM-INF'));
      base=new URL(L.slice(i+1).find(l=>l[0]!=='#'),base).href;m=await read(base);
    }
    if(!m.startsWith('#EXTM3U'))throw new Error('Playlist audio tidak valid');
    if(/#EXT-X-KEY:(?!METHOD=NONE)/.test(m))throw new Error('Stream ini terenkripsi, tidak bisa diunduh');
    const map=(m.match(/#EXT-X-MAP:URI="([^"]+)"/)||[])[1];
    const urls=(map?[map]:[]).concat(lines(m).filter(l=>l[0]!=='#')).map(l=>new URL(l,base).href);
    const parts=new Array(urls.length);let next=0,done=0,stop=false;
    const worker=async()=>{
      while(next<urls.length&&!stop){
        const i=next++;
        try{parts[i]=await hlsGet(urls[i])}catch(e){stop=true;throw e}
        say(Math.round(++done/urls.length*100)+'%');
      }
    };
    await Promise.all(Array.from({length:Math.min(4,urls.length)},worker));
    save(new Blob(parts,{type:map?'audio/mp4':'audio/mpeg'}),name);
    toast('Berhasil diunduh');
  }catch(e){
    toast(/terenkripsi|Playlist/.test(e.message)?e.message:'Gagal mengunduh. Link mungkin kedaluwarsa, tekan Proses lagi.');
  }finally{btn.disabled=false;btn.innerHTML=old;ic()}
}

/* ===== helper parser ===== */
const U=x=>!x?null:typeof x==='string'?x:(x.url||x.imageUrl||null);
const nl=s=>{s=String(s??'');return /\n/.test(s)?s:s.replace(/\\n/g,'\n')};
const strip=h=>{try{return new DOMParser().parseFromString(String(h||''),'text/html').body.textContent.trim()}catch{return String(h||'')}};
const FENCE='`'.repeat(3);
function md(s){
  s=String(s||'').replace(/\r\n?/g,'\n');
  const inl=t=>esc(t).replace(/`([^`\n]+)`/g,'<code>$1</code>').replace(/\*\*([^*\n]+)\*\*/g,'<b>$1</b>');
  const para=t=>t.split(/\n{2,}/).map(p=>p.trim()).filter(Boolean).map(p=>'<p>'+inl(p).replace(/\n/g,'<br>')+'</p>').join('');
  const re=new RegExp(FENCE+'(\\w*)\\n?([\\s\\S]*?)'+FENCE,'g');
  const out=[];let last=0,m;
  while((m=re.exec(s))){out.push(para(s.slice(last,m.index)));out.push('<pre><code>'+esc(m[2].replace(/\n$/,''))+'</code></pre>');last=re.lastIndex}
  out.push(para(s.slice(last)));
  return out.join('');
}
const fext=(u,d)=>((String(u).split('?')[0].match(/\.(\w{3,4})$/)||[])[1]||d);
const nfmt=n=>n==null||n===''?null:isNaN(+n)?String(n):Number(n).toLocaleString('id-ID');
const cfmt=n=>{if(n==null||n==='')return '-';if(isNaN(+n))return String(n);try{return new Intl.NumberFormat('id-ID',{notation:'compact',maximumFractionDigits:1}).format(+n)}catch{return nfmt(n)}};
const fdate=s=>{if(!s)return null;const d=new Date(s);return isNaN(d)?String(s):d.toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'})};
const ageOf=s=>{
  const d=new Date(s);if(!s||isNaN(d))return null;
  const n=new Date();let y=n.getFullYear()-d.getFullYear(),m=n.getMonth()-d.getMonth();
  if(n.getDate()<d.getDate())m--;if(m<0){y--;m+=12}
  return (y?y+' tahun ':'')+(m?m+' bulan':'')||'< 1 bulan';
};
const userNorm=s=>String(s||'').trim().replace(/^https?:\/\/(www\.)?[^/]+\//i,'').replace(/^@/,'').split(/[/?#\s]/)[0];

/* ===== parser hasil JSON ===== */
const safeName=s=>String(s||'').replace(/[\\/:*?"<>|\u0000-\u001f]+/g,' ').replace(/\s+/g,' ').trim().slice(0,80)||'audio';
const scNorm=s=>{try{const u=new URL(s);[...u.searchParams.keys()].forEach(k=>{if(k==='in'||k==='si'||k.startsWith('utm_'))u.searchParams.delete(k)});return u.href}catch{return s}};
const P={
  sc:j=>{
    const d=j.result||j.data||{},a=d.artist||{},art=d.artwork||{},st=d.stats||{};
    const streams=(d.streams&&d.streams.length?d.streams:[d.best_stream]).filter(x=>x&&x.url);
    if(!streams.length)throw new Error('Lagu ini tidak punya stream audio yang bisa diunduh.');
    const name=safeName(d.title||'soundcloud'),cover=art.original||art.large||art.medium||art.small;
    const snip=(d.transcodings||[]).some(x=>x&&x.snipped);
    const btn=(u,n,how,i,ico,title,sub)=>`<div class="li" style="--i:${i}"><i data-lucide="${ico}"></i><div class="g1"><b>${esc(title)}</b><p>${esc(sub)}</p></div><button type="button" class="b k sm" data-a="${how}" data-u="${esc(u)}" data-n="${esc(n)}"><i data-lucide="download"></i>Unduh</button></div>`;
    const html=streams.map((x,i)=>{
      const kb=(String(x.preset||'').match(/(\d+)k/)||[])[1],ex=/mp4|aac/i.test(x.mime_type||'')?'m4a':'mp3';
      return btn(x.url,name+'.'+ex,/hls/i.test(x.protocol||'')?'hls':'dl',i,'music',ex.toUpperCase()+(kb?' · '+kb+' kbps':''),snip?'Cuplikan saja (lagu berbayar)':'Audio');
    }).join('')+(cover?btn(cover,name+'.jpg','dl',streams.length,'image','Cover','Gambar sampul'):'');
    return{title:d.title,sub:a.username,thumb:art.large||cover,
      stats:[['Diputar',st.plays],['Suka',st.likes],['Repost',st.reposts],['Komentar',st.comments]],
      info:[['Durasi',d.duration],['Rilis',fdate(d.release_date||d.created_at)],['Genre',d.genre]],html};
  },
  trace:j=>{
    const u=j.download||(j.result&&j.result.download)||j.url;
    if(!u)throw new Error('Link XML tidak ada di respons.');
    return{title:'Auto Trace selesai',sub:'Project Alight Motion (.xml)',
      info:[['Cara pakai','Unduh file XML, lalu impor ke Alight Motion']],
      dl:[{t:'file',l:'File XML Alight Motion',u,n:'FRUYX-AutoTrace-'+Date.now().toString(36)+'.xml'}]};
  },
apple:j=>{const d=j.data||{},a=d.audio||{};return{title:d.title,sub:d.album,thumb:d.thumbnail,info:[['Album',d.album],['Rilis',d.published],['Sumber',d.source]],dl:[{t:'audio',l:'Preview',u:d.preview,n:'preview.m4a'},{t:'audio',l:'Full MP3 '+(a.size||''),u:a.url,n:a.filename}]}},

ig:j=>{
  const r=j.result||j,dl=[];
  let v=0,a=0,im=0;
  (Array.isArray(r.urls)?r.urls:[]).forEach(x=>{
    const s=U(x);if(!s)return;
    if(/[?&]sf=mp3/i.test(s)||/\.(mp3|m4a)(\?|$)/i.test(s)){a++;dl.push({t:'audio',l:'Audio '+a,u:s,n:'ig-audio-'+a+'.mp3'})}
    else if(/\.(jpe?g|png|webp)(\?|$)/i.test(s)){im++;dl.push({t:'image',l:'Foto '+im,u:s,n:'ig-foto-'+im+'.jpg'})}
    else{v++;dl.push({t:'video',l:'Video '+v,u:s,n:'ig-video-'+v+'.mp4'})}
  });
  if(!dl.length&&j.media){
    const m=j.media;
    (m.video||[]).forEach((x,i)=>dl.push({t:'video',l:'Video '+(i+1),u:x.url,n:x.filename||'ig-video-'+(i+1)+'.mp4'}));
    (m.image||[]).filter(x=>!/\/thumb\?/.test(x.url)).forEach((x,i)=>dl.push({t:'image',l:'Foto '+(i+1),u:x.url,n:x.filename||'ig-foto-'+(i+1)+'.jpg'}));
    (m.audio||[]).forEach((x,i)=>dl.push({t:'audio',l:'Audio '+(i+1),u:x.url,n:x.filename||'ig-audio.mp3'}));
  }
  const x=j.meta||{};
  return{title:x.author?'@'+x.author:'Instagram',sub:x.caption||r.original_url,info:[['Total file',r.total_files],['Likes',x.likes],['Views',x.views],['Durasi',x.duration]],dl}
},

cap:j=>{
  const r=j.result||j.data||j,dl=[];
  if(r.video_url)dl.push({t:'video',l:'Video',u:r.video_url,n:'capcut.mp4'});
  if(r.direct_url&&r.direct_url!==r.video_url)dl.push({t:'video',l:'Video (direct)',u:r.direct_url,n:'capcut-direct.mp4'});
  if(!dl.length&&r.url)dl.push({t:'video',l:'Video',u:r.url,n:'capcut.mp4'});
  return{title:String(r.title||j.caption||'CapCut').trim(),sub:r.author_name||j.caption,thumb:r.cover_url,info:[['Author',r.author_name]],dl}
},

tt:j=>({title:j.title,thumb:j.thumbnail,dl:(j.download_links||[]).map((x,i)=>{const a=/mp3|audio/i.test(x.type);return{t:a?'audio':'video',l:x.type,u:x.url,n:'tiktok-'+(i+1)+(a?'.mp3':'.mp4')}})}),
spo:j=>{const d=j.data||{};return{title:d.title,sub:d.artist,thumb:d.thumbnail,info:[['Durasi',d.duration]],dl:[{t:'audio',l:'Preview',u:d.preview,n:'preview.mp3'},{t:'audio',l:'Full MP3',u:d.url,n:(d.title||'spotify')+'.mp3'}]}},
mf:j=>{
  const d=j.result||j.data||{};
  const name=d.filename||d.title||d.name||'file';
  const size=d.filesize||d.size;
  const dl=[];
  const du=d.download_url||d.downloadUrl||d.direct||d.link;
  if(du)dl.push({t:'file',l:name+(size?' · '+size:''),u:du,n:name,direct:1});
  if(d.url&&d.url!==du)dl.push({t:'link',l:'Buka halaman MediaFire',u:d.url});
  return{title:name,sub:[size,d.extension&&String(d.extension).toUpperCase()].filter(Boolean).join(' · '),
    info:[['Nama file',name],['Ukuran',size],['Ekstensi',d.extension],['Tipe',d.mime||d.mimetype],['Diunggah',d.uploaded||d.uploadedAt||d.date]],dl}
},

pin:j=>{
  const d=j.result||j.data||{};
  if(Array.isArray(d))return{title:'Pinterest',dl:d.map((x,i)=>({t:'image',l:x.width+'×'+x.height,u:x.url,n:'pin-'+(i+1)}))};
  const p=d.post||{},us=d.user||{},c=d.content||{},dl=[],seen=new Set();
  const vids=(c.videos||[]).map(U).filter(Boolean);
  if(d.video_url)vids.unshift(d.video_url);
  vids.forEach((s,i)=>{if(seen.has(s))return;seen.add(s);dl.push({t:'video',l:'Video '+(i+1),u:s,n:'pin-video-'+(i+1)+'.mp4'})});
  const imgs=[...(c.images||[])];
  const main=d.image_url||d.download_url||d.image;
  if(main&&d.type!=='video')imgs.unshift({url:main,name:'orig'});
  imgs.forEach(x=>{
    const s=U(x);if(!s||seen.has(s))return;seen.add(s);
    const nm=x.name||'img';
    dl.push({t:'image',l:nm==='orig'?'Original':nm,u:s,n:'pin-'+nm+'.'+fext(s,'jpg')});
  });
  const title=p.title&&p.title!=='(no title)'?p.title:'Pinterest';
  return{
    title,thumb:main||U((c.images||[])[0]),
    sub:[us.fullName,us.username&&'@'+us.username].filter(Boolean).join(' · '),
    info:[['Tipe',d.type],['Deskripsi',p.description],['Likes',p.likesCount],['Komentar',p.commentCount],['Dibuat',p.createdAt]],
    dl
  }
},

wink:j=>{const d=j.data||{};return{title:'Wink HD',info:[['Resolusi',d.width&&d.width+'×'+d.height],['Ukuran',d.size],['Mode',d.mode]],dl:[{t:'image',l:'Hasil',u:j.resultUrl||d.url,n:'wink'}]}},
amp:j=>{const a=j.author||{},v=j.video||{};return{title:'@'+(a.username||''),sub:v.description,thumb:v.cover,info:[['Total preset',j.total],['Views',v.views],['Likes',v.likes],['Komentar',v.comments]],dl:(j.presets||[]).map((p,i)=>p.type==='xml'?{t:'file',l:'XML · '+p.commenter,u:p.download||p.url,n:'preset-'+(i+1)+'.xml'}:{t:'link',l:'5MB · '+p.commenter,u:p.url})}},
ff:j=>{
  const p=j.profile||{},a=p.assets||{},d=p.dates||{},e=p.estimate||{},r=p.ranks||{},br=r.br||{},cs=r.cs||{},c=p.clan,pt=p.pet,so=p.social||{},ex=p.externalIcon||{},cr=p.creditScore||{},bp=p.booyahPass||{},bd=a.badge||{};
  const g=[],info=[];
  const im=(l,x,n)=>{const u=U(x);if(u)g.push({t:'image',l,u,n})};
  const sec=(t,rows)=>{const v=rows.filter(x=>x[1]!=null&&x[1]!==''&&x[1]!==false);if(v.length)info.push(['#',t],...v)};
  const cut=s=>s?String(s).replace(/^[A-Za-z]+_/,''):s;
  const cek=(((j.discord||{}).embeds||[])[0]||{}).fields;
  const wk=cek&&cek.find(f=>/waktu/i.test(f.name));
  const sk=(p.skills||[]).map(s=>typeof s==='object'?(s.name||s.id):s).join(', ');
  sec('Akun',[
    ['Nickname',p.nickname],['UID',p.uid],['Level',p.level],['EXP',p.exp],
    ['Server',p.server],['Region',p.region],['Versi rilis',p.releaseVersion],['Season',p.seasonId],
    ['Role',p.role],['Tipe akun',p.accountType],['Status',p.verified?'Verified':'Tidak Verified'],
    ['Total likes',p.likesText||p.likes],['Prime level',p.prime&&p.prime.level],['Signature',p.signature]
  ]);
  sec('Rank BR',[
    ['Poin',br.pointsText||(br.points!=null?br.points+' pts':null)],['Tier',br.tier||'-'],
    ['Rank ID',br.rankId!=null?br.rankId+' / maks '+br.maxRank:null],
    ['Tampil di profil',br.showInProfile!=null?(br.showInProfile?'Ya':'Tidak'):null]
  ]);
  sec('Rank CS',[
    ['Tier',cs.tier],['Bintang','★ '+(cs.star||0)],['Poin',cs.points],
    ['Rank ID',cs.rankId!=null?cs.rankId+' / maks '+cs.maxRank:null],
    ['Tampil di profil',cs.showInProfile!=null?(cs.showInProfile?'Ya':'Tidak'):null]
  ]);
  sec('Pass & skor',[
    ['Booyah Pass',bp.text],['Credit score',cr.value!=null?cr.value:'Tidak ada'],
    ['Status reward',cr.rewardState],['Periode berakhir',cr.periodEnd]
  ]);
  sec('Clan & pet',[
    ['Clan',c?c.name+' · Lv.'+c.level+' · '+c.memberNum+'/'+c.capacity:'Tidak ada clan'],
    ['ID captain',c&&c.captainId],
    ['Pet',pt?(pt.name||'Pet')+(pt.level!=null?' · Lv.'+pt.level:''):'Tidak ada pet']
  ]);
  sec('Tanggal',[
    ['Akun dibuat',d.createdAtText],['Login terakhir',d.lastLoginAtText],
    ['Umur akun',d.accountAgeText],['Total hari',d.accountAgeDays!=null?d.accountAgeDays+' hari':null]
  ]);
  sec('Estimasi akun',[
    ['Estimasi top up',e.text||(e.idr!=null?'Rp '+e.idr:null)],['Diamond',e.diamonds],
    ['USD',e.usd!=null?'$'+e.usd:null],['MYR',e.myr!=null?'RM '+e.myr:null],['Rumus',e.source]
  ]);
  sec('Aset',[
    ['Badge ID',bd.id],['Badge dimiliki',bd.count],['Catatan badge',bd.note],
    ['Skill',sk||'Tidak ada'],
    ['Outfit',(a.clothes||[]).length+' item'],['Skin senjata',(a.weaponSkins||[]).length+' item']
  ]);
  sec('Lainnya',[
    ['Account ID',so.accountId],['Bahasa',so.language],['Mode favorit',so.modePrefer],['Tampilkan rank',so.rankShow],
    ['External icon',cut(ex.status)],['Tampil ke',cut(ex.showType)],
    ['Waktu pengecekan',wk?String(wk.value).replace(/`/g,''):null]
  ]);
  im('Avatar',a.avatar,'avatar');im('Profil',a.profileAvatar,'profil');im('Title',a.title,'title');
  im('Pin',a.pin,'pin');im('Banner',a.banner,'banner');im('Badge',bd,'badge');
  im('Prime',a.primeImage,'prime');im('Verified',a.verifiedBadge,'verified');
  im('Rank BR',a.brRankImage,'rank-br');im('Rank CS',a.csRankImage,'rank-cs');im('Pet',a.pet,'pet');
  (a.clothes||[]).forEach((x,i)=>im('Outfit '+(i+1),x,'outfit-'+(i+1)));
  (a.weaponSkins||[]).forEach((x,i)=>im('Senjata '+(i+1),x,'senjata-'+(i+1)));
  const pa=a.profileAvatar;
  if(pa&&pa.garenaUrl)g.push({t:'link',l:'Avatar di Garena',u:pa.garenaUrl});
  return{title:p.nickname,sub:'UID '+p.uid+(p.server?' · '+p.server:''),thumb:U(a.avatar)||U(a.profileAvatar),info,dl:g}
},
qr:j=>{
  const d=j.data||j,af=d.audioFull||[];
  return{
    title:(d.namaLatin||'')+(d.nama?' · '+d.nama:''),sub:d.arti,
    info:[['Nomor surat',d.nomor],['Nama Arab',d.nama],['Arti',d.arti],['Jumlah ayat',d.jumlahAyat],['Tempat turun',d.tempatTurun]],
    desc:strip(d.deskripsi),
    dl:af.map(a=>({t:'audio',l:'Full · '+a.qari,u:a.url,n:(d.namaLatin||'surat')+' - '+a.qari+'.mp3'})),
    ayat:d.ayat||[],
    qari:af.map(a=>({id:a.qari_id,n:a.qari}))
  }
},
gpt:j=>{
  const d=j.data;
  const t=nl(typeof d==='string'?d:((d&&(d.message||d.text||d.answer||d.result))||j.message||j.result||''));
  return{text:t}
},
rbx:j=>{
  const d=j.data||j.result||{};
  const games=[...(d.games||[])].sort((a,b)=>(+b.placeVisits||0)-(+a.placeVisits||0));
  const inv=[...(d.inventory||[])].sort((a,b)=>(+b.recentAveragePrice||0)-(+a.recentAveragePrice||0));
  const rap=inv.reduce((s,x)=>s+(+x.recentAveragePrice||0),0);
  const visits=games.reduce((s,g)=>s+(+g.placeVisits||0),0);
  const gRow=(g,i)=>{
    const pid=g.rootPlace&&g.rootPlace.id;
    return `<a class="li" href="https://www.roblox.com/games/${esc(pid||'')}" target="_blank" rel="noopener" style="--i:${Math.min(i,10)}"><i data-lucide="gamepad-2"></i><div class="g1"><b>${esc(g.name)}</b><p>${esc(nfmt(g.placeVisits)||0)} kunjungan · update ${esc(fdate(g.updated)||'-')}</p></div><i data-lucide="external-link"></i></a>`;
  };
  const iCard=(x,i)=>`<a class="inv" href="https://www.roblox.com/catalog/${esc(x.assetId)}" target="_blank" rel="noopener" style="--i:${Math.min(i,12)}"><b>${esc(x.name)}</b><span class="rp">R$ ${esc(nfmt(x.recentAveragePrice)||0)}</span><span>Stok ${esc(nfmt(x.assetStock)||'-')} · Awal R$ ${esc(nfmt(x.originalPrice)||0)}${x.serialNumber?' · #'+esc(x.serialNumber):''}</span></a>`;
  const more=(arr,n,fn,wrap)=>{
    const a=arr.slice(0,n).map(fn).join(''),b=arr.slice(n).map((x,i)=>fn(x,i)).join('');
    return wrap(a)+(arr.length>n?`<details class="more"><summary>Lihat ${arr.length-n} lainnya</summary>${wrap(b)}</details>`:'');
  };
  let html='';
  if(games.length)html+=`<div class="sec">Game (${games.length})</div>`+more(games,6,gRow,s=>s);
  if(inv.length)html+=`<div class="sec">Limited · total RAP R$ ${esc(nfmt(rap))}</div>`+more(inv,12,iCard,s=>`<div class="invg">${s}</div>`);
  return{
    title:d.displayName||d.name,sub:'@'+(d.name||'')+(d.id?' · ID '+d.id:''),thumb:d.avatar,
    tags:[d.hasVerifiedBadge&&'Verified',d.isBanned&&'Banned'],
    stats:[['Teman',d.friends],['Pengikut',d.followers],['Mengikuti',d.followings],['Game',games.length],['Limited',inv.length]],
    info:[['Username',d.name],['Display name',d.displayName],['User ID',d.id],['Akun dibuat',fdate(d.created)],['Umur akun',ageOf(d.created)],
      ['Status',d.isBanned?'Banned':'Aktif'],['Badge',(d.badges||[]).length],['Total kunjungan game',nfmt(visits)],['Total RAP limited',rap?'R$ '+nfmt(rap):null]],
    desc:d.description,descLabel:'Deskripsi profil',descOpen:1,
    dl:[{t:'image',l:'Avatar',u:d.avatar,n:'roblox-'+(d.name||'avatar')+'.png'},d.id&&{t:'link',l:'Buka profil Roblox',u:'https://www.roblox.com/users/'+d.id+'/profile'}].filter(Boolean),
    html
  }
},
igs:j=>{
  const d=j.data||j.result||{},u=d.username||'';
  return{
    title:d.name||u,sub:'@'+u,thumb:d.photo,
    tags:[d.verified&&'Verified',d.private&&'Private'],
    stats:[['Postingan',d.posts],['Pengikut',d.followers],['Mengikuti',d.following],['Likes',d.likes]],
    info:[['Username','@'+u],['Nama',d.name],['ID',d.id],['Verified',d.verified?'Ya':'Tidak'],['Akun privat',d.private?'Ya':'Tidak']],
    desc:d.bio,descLabel:'Bio',descOpen:1,
    dl:[{t:'image',l:'Foto profil',u:d.photo,n:'ig-'+(u||'foto')+'.jpg'},u&&{t:'link',l:'Buka profil Instagram',u:'https://www.instagram.com/'+u}].filter(Boolean)
  }
},
gen:j=>{
  const info=[];
  const walk=(o,pre)=>Object.entries(o).forEach(([k,v])=>{
    const key=pre?pre+'.'+k:k;
    if(v&&typeof v==='object'&&!Array.isArray(v)&&key.split('.').length<3)walk(v,key);
    else info.push([key,Array.isArray(v)||(v&&typeof v==='object')?JSON.stringify(v):String(v)]);
  });
  walk(j,'');
  const msg=j.message||j.msg||(j.data&&j.data.message);
  return{title:'Hasil',sub:typeof msg==='string'?msg:'',info}
}
};

/* ===== daftar tools ===== */
const VIDLIST=[{"id":"074hq2cfp","url":"https://cdn2.vdozq.de/074hq2cfp.mp4"},{"id":"0fvzv8xi2","url":"https://cdn2.vdozq.de/0fvzv8xi2.mp4"},{"id":"0lk1o9pxy","url":"https://cdn2.vdozq.de/0lk1o9pxy.mp4"},{"id":"0ny6pnckg","url":"https://cdn2.vdozq.de/0ny6pnckg.mp4"},{"id":"0sj2e6rxu","url":"https://cdn2.vdozq.de/0sj2e6rxu.mp4"},{"id":"0z2d42561","url":"https://cdn2.vdozq.de/0z2d42561.mp4"},{"id":"18xxfh5qp","url":"https://cdn2.vdozq.de/18xxfh5qp.mp4"},{"id":"19h9vu5vk","url":"https://cdn2.vdozq.de/19h9vu5vk.mp4"},{"id":"1gp3sehwx","url":"https://cdn2.vdozq.de/1gp3sehwx.mp4"},{"id":"1khs9biza","url":"https://cdn2.vdozq.de/1khs9biza.mp4"},{"id":"1llaqzhzm","url":"https://cdn2.vdozq.de/1llaqzhzm.mp4"},{"id":"1tueyut4d","url":"https://cdn2.vdozq.de/1tueyut4d.mp4"},{"id":"1vz0w6kkl","url":"https://cdn2.vdozq.de/1vz0w6kkl.mp4"},{"id":"216wqitlv","url":"https://cdn2.vdozq.de/216wqitlv.mp4"},{"id":"24r62c8te","url":"https://cdn2.vdozq.de/24r62c8te.mp4"},{"id":"2axcqam2p","url":"https://cdn2.vdozq.de/2axcqam2p.mp4"},{"id":"2cusnnhhq","url":"https://cdn2.vdozq.de/2cusnnhhq.mp4"},{"id":"2dgttvnhq","url":"https://cdn2.vdozq.de/2dgttvnhq.mp4"},{"id":"2edmzmfwo","url":"https://cdn2.vdozq.de/2edmzmfwo.mp4"},{"id":"2evvfmfgx","url":"https://cdn2.vdozq.de/2evvfmfgx.mp4"},{"id":"2htgnvzhl","url":"https://cdn2.vdozq.de/2htgnvzhl.mp4"},{"id":"2llbpkgeh","url":"https://cdn2.vdozq.de/2llbpkgeh.mp4"},{"id":"2pp52bi93","url":"https://cdn2.vdozq.de/2pp52bi93.mp4"},{"id":"2q87dhgwk","url":"https://cdn2.vdozq.de/2q87dhgwk.mp4"},{"id":"2qxl5tpmi","url":"https://cdn2.vdozq.de/2qxl5tpmi.mp4"},{"id":"2rmntw429","url":"https://cdn2.vdozq.de/2rmntw429.mp4"},{"id":"2tl51y65t","url":"https://cdn2.vdozq.de/2tl51y65t.mp4"},{"id":"2urkt8ius","url":"https://cdn2.vdozq.de/2urkt8ius.mp4"},{"id":"2wus48bcw","url":"https://cdn2.vdozq.de/2wus48bcw.mp4"},{"id":"316soa15u","url":"https://cdn2.vdozq.de/316soa15u.mp4"},{"id":"3c5ga4xfj","url":"https://cdn2.vdozq.de/3c5ga4xfj.mp4"},{"id":"3d3w3rmxa","url":"https://cdn2.vdozq.de/3d3w3rmxa.mp4"},{"id":"3dwmksuro","url":"https://cdn2.vdozq.de/3dwmksuro.mp4"},{"id":"3ewnvpq8y","url":"https://cdn2.vdozq.de/3ewnvpq8y.mp4"},{"id":"3jik7u4ni","url":"https://cdn2.vdozq.de/3jik7u4ni.mp4"},{"id":"3s8zytuwk","url":"https://cdn2.vdozq.de/3s8zytuwk.mp4"},{"id":"3somjmmc3","url":"https://cdn2.vdozq.de/3somjmmc3.mp4"},{"id":"3tkdphtvv","url":"https://cdn2.vdozq.de/3tkdphtvv.mp4"},{"id":"3wei5xywg","url":"https://cdn2.vdozq.de/3wei5xywg.mp4"},{"id":"3ywlykwx6","url":"https://cdn2.vdozq.de/3ywlykwx6.mp4"},{"id":"45cg5ej40","url":"https://cdn2.vdozq.de/45cg5ej40.mp4"},{"id":"49coi2xo9","url":"https://cdn2.vdozq.de/49coi2xo9.mp4"},{"id":"4eq14356f","url":"https://cdn2.vdozq.de/4eq14356f.mp4"},{"id":"4hj4ayvm4","url":"https://cdn2.vdozq.de/4hj4ayvm4.mp4"},{"id":"4lc1de2wj","url":"https://cdn2.vdozq.de/4lc1de2wj.mp4"},{"id":"4n2gs4u0j","url":"https://cdn2.vdozq.de/4n2gs4u0j.mp4"},{"id":"4qefas14l","url":"https://cdn2.vdozq.de/4qefas14l.mp4"},{"id":"52j7tjzms","url":"https://cdn2.vdozq.de/52j7tjzms.mp4"},{"id":"52vdikckm","url":"https://cdn2.vdozq.de/52vdikckm.mp4"},{"id":"572gdqmj7","url":"https://cdn2.vdozq.de/572gdqmj7.mp4"},{"id":"57ozaze7j","url":"https://cdn2.vdozq.de/57ozaze7j.mp4"},{"id":"5cxg5mi0r","url":"https://cdn2.vdozq.de/5cxg5mi0r.mp4"},{"id":"5fczjs8ps","url":"https://cdn2.vdozq.de/5fczjs8ps.mp4"},{"id":"5fwaj5ooo","url":"https://cdn2.vdozq.de/5fwaj5ooo.mp4"},{"id":"5yqxxez6y","url":"https://cdn2.vdozq.de/5yqxxez6y.mp4"},{"id":"6209kkpxc","url":"https://cdn2.vdozq.de/6209kkpxc.mp4"},{"id":"626lw8khr","url":"https://cdn2.vdozq.de/626lw8khr.mp4"},{"id":"62lw482o1","url":"https://cdn2.vdozq.de/62lw482o1.mp4"},{"id":"63dljokqd","url":"https://cdn2.vdozq.de/63dljokqd.mp4"},{"id":"642iswwk1","url":"https://cdn2.vdozq.de/642iswwk1.mp4"},{"id":"657yn73fz","url":"https://cdn2.vdozq.de/657yn73fz.mp4"},{"id":"65vbz18wj","url":"https://cdn2.vdozq.de/65vbz18wj.mp4"},{"id":"6c6ppmqfp","url":"https://cdn2.vdozq.de/6c6ppmqfp.mp4"},{"id":"6kfk8y5j3","url":"https://cdn2.vdozq.de/6kfk8y5j3.mp4"},{"id":"6t46gpueq","url":"https://cdn2.vdozq.de/6t46gpueq.mp4"},{"id":"6ymkadib5","url":"https://cdn2.vdozq.de/6ymkadib5.mp4"},{"id":"72pm6dqrf","url":"https://cdn2.vdozq.de/72pm6dqrf.mp4"},{"id":"73eu8q5a7","url":"https://cdn2.vdozq.de/73eu8q5a7.mp4"},{"id":"77bidviiu","url":"https://cdn2.vdozq.de/77bidviiu.mp4"},{"id":"7cdlb89rd","url":"https://cdn2.vdozq.de/7cdlb89rd.mp4"},{"id":"7coh7661r","url":"https://cdn2.vdozq.de/7coh7661r.mp4"},{"id":"7g5qgnp99","url":"https://cdn2.vdozq.de/7g5qgnp99.mp4"},{"id":"7lbbmpgpr","url":"https://cdn2.vdozq.de/7lbbmpgpr.mp4"},{"id":"7mkxdv9qu","url":"https://cdn2.vdozq.de/7mkxdv9qu.mp4"},{"id":"7qvjyrvpf","url":"https://cdn2.vdozq.de/7qvjyrvpf.mp4"},{"id":"7wlfnwkjx","url":"https://cdn2.vdozq.de/7wlfnwkjx.mp4"},{"id":"808rbcwsp","url":"https://cdn2.vdozq.de/808rbcwsp.mp4"},{"id":"82ags55l4","url":"https://cdn2.vdozq.de/82ags55l4.mp4"},{"id":"84t6litv5","url":"https://cdn2.vdozq.de/84t6litv5.mp4"},{"id":"8a0lgpwps","url":"https://cdn2.vdozq.de/8a0lgpwps.mp4"},{"id":"8c4fv7lpy","url":"https://cdn2.vdozq.de/8c4fv7lpy.mp4"},{"id":"8dxrw32yj","url":"https://cdn2.vdozq.de/8dxrw32yj.mp4"},{"id":"8e6gkdutn","url":"https://cdn2.vdozq.de/8e6gkdutn.mp4"},{"id":"8yhuzmrpu","url":"https://cdn2.vdozq.de/8yhuzmrpu.mp4"},{"id":"967nf6pgw","url":"https://cdn2.vdozq.de/967nf6pgw.mp4"},{"id":"9bo5o1b8i","url":"https://cdn2.vdozq.de/9bo5o1b8i.mp4"},{"id":"9cpop499x","url":"https://cdn2.vdozq.de/9cpop499x.mp4"},{"id":"9h1icknvz","url":"https://cdn2.vdozq.de/9h1icknvz.mp4"},{"id":"9jd5wbq2t","url":"https://cdn2.vdozq.de/9jd5wbq2t.mp4"},{"id":"9mwmjz4si","url":"https://cdn2.vdozq.de/9mwmjz4si.mp4"},{"id":"9tiqr08t7","url":"https://cdn2.vdozq.de/9tiqr08t7.mp4"},{"id":"9uwfnnhs4","url":"https://cdn2.vdozq.de/9uwfnnhs4.mp4"},{"id":"9wau02ray","url":"https://cdn2.vdozq.de/9wau02ray.mp4"},{"id":"a0cw33tgj","url":"https://cdn2.vdozq.de/a0cw33tgj.mp4"},{"id":"a3d44y0w2","url":"https://cdn2.vdozq.de/a3d44y0w2.mp4"},{"id":"abm1t6lwn","url":"https://cdn2.vdozq.de/abm1t6lwn.mp4"},{"id":"afd9dwfxl","url":"https://cdn2.vdozq.de/afd9dwfxl.mp4"},{"id":"apjan1bt4","url":"https://cdn2.vdozq.de/apjan1bt4.mp4"},{"id":"aqchlu44c","url":"https://cdn2.vdozq.de/aqchlu44c.mp4"},{"id":"areu48kku","url":"https://cdn2.vdozq.de/areu48kku.mp4"},{"id":"at2ddj3or","url":"https://cdn2.vdozq.de/at2ddj3or.mp4"},{"id":"ax6elhi9i","url":"https://cdn2.vdozq.de/ax6elhi9i.mp4"},{"id":"aydt3iwgm","url":"https://cdn2.vdozq.de/aydt3iwgm.mp4"},{"id":"b2ydrm5o6","url":"https://cdn2.vdozq.de/b2ydrm5o6.mp4"},{"id":"b4u8un7z3","url":"https://cdn2.vdozq.de/b4u8un7z3.mp4"},{"id":"bf64zu04u","url":"https://cdn2.vdozq.de/bf64zu04u.mp4"},{"id":"bilrsfq4h","url":"https://cdn2.vdozq.de/bilrsfq4h.mp4"},{"id":"bkzzpdfe9","url":"https://cdn2.vdozq.de/bkzzpdfe9.mp4"},{"id":"bm9d69b8s","url":"https://cdn2.vdozq.de/bm9d69b8s.mp4"},{"id":"bn6kek6k0","url":"https://cdn2.vdozq.de/bn6kek6k0.mp4"},{"id":"br82sk988","url":"https://cdn2.vdozq.de/br82sk988.mp4"},{"id":"bsbcvoi7z","url":"https://cdn2.vdozq.de/bsbcvoi7z.mp4"},{"id":"bsgadxyeb","url":"https://cdn2.vdozq.de/bsgadxyeb.mp4"},{"id":"bsj96falg","url":"https://cdn2.vdozq.de/bsj96falg.mp4"},{"id":"bwubvkj6c","url":"https://cdn2.vdozq.de/bwubvkj6c.mp4"},{"id":"byolfe1tn","url":"https://cdn2.vdozq.de/byolfe1tn.mp4"},{"id":"c1ass7912","url":"https://cdn2.vdozq.de/c1ass7912.mp4"},{"id":"c3cdpoxnp","url":"https://cdn2.vdozq.de/c3cdpoxnp.mp4"},{"id":"c4cuasaid","url":"https://cdn2.vdozq.de/c4cuasaid.mp4"},{"id":"c93yjpgwy","url":"https://cdn2.vdozq.de/c93yjpgwy.mp4"},{"id":"caqr21ok1","url":"https://cdn2.vdozq.de/caqr21ok1.mp4"},{"id":"cblchliar","url":"https://cdn2.vdozq.de/cblchliar.mp4"},{"id":"cch4q9mfi","url":"https://cdn2.vdozq.de/cch4q9mfi.mp4"},{"id":"ccqr0m9fc","url":"https://cdn2.vdozq.de/ccqr0m9fc.mp4"},{"id":"cjv7ak2ji","url":"https://cdn2.vdozq.de/cjv7ak2ji.mp4"},{"id":"clz8j9umv","url":"https://cdn2.vdozq.de/clz8j9umv.mp4"},{"id":"cmkkq8o01","url":"https://cdn2.vdozq.de/cmkkq8o01.mp4"},{"id":"cp8f0ogli","url":"https://cdn2.vdozq.de/cp8f0ogli.mp4"},{"id":"cprpfg3uw","url":"https://cdn2.vdozq.de/cprpfg3uw.mp4"},{"id":"crbip88st","url":"https://cdn2.vdozq.de/crbip88st.mp4"},{"id":"cye0b99vn","url":"https://cdn2.vdozq.de/cye0b99vn.mp4"},{"id":"db03w3u5n","url":"https://cdn2.vdozq.de/db03w3u5n.mp4"},{"id":"df78789m8","url":"https://cdn2.vdozq.de/df78789m8.mp4"},{"id":"dhjsuz301","url":"https://cdn2.vdozq.de/dhjsuz301.mp4"},{"id":"dp1b8tyum","url":"https://cdn2.vdozq.de/dp1b8tyum.mp4"},{"id":"dtvsesv7v","url":"https://cdn2.vdozq.de/dtvsesv7v.mp4"},{"id":"dvj8tom9w","url":"https://cdn2.vdozq.de/dvj8tom9w.mp4"},{"id":"dxhfsv60n","url":"https://cdn2.vdozq.de/dxhfsv60n.mp4"},{"id":"dy7324tta","url":"https://cdn2.vdozq.de/dy7324tta.mp4"},{"id":"dyprldany","url":"https://cdn2.vdozq.de/dyprldany.mp4"},{"id":"dzv9kid90","url":"https://cdn2.vdozq.de/dzv9kid90.mp4"},{"id":"e4oapc0ov","url":"https://cdn2.vdozq.de/e4oapc0ov.mp4"},{"id":"e5iqj8526","url":"https://cdn2.vdozq.de/e5iqj8526.mp4"},{"id":"e8aa5onaf","url":"https://cdn2.vdozq.de/e8aa5onaf.mp4"},{"id":"ecn9iuybq","url":"https://cdn2.vdozq.de/ecn9iuybq.mp4"},{"id":"ecpfqrq3i","url":"https://cdn2.vdozq.de/ecpfqrq3i.mp4"},{"id":"ed290m9st","url":"https://cdn2.vdozq.de/ed290m9st.mp4"},{"id":"eelx4rn66","url":"https://cdn2.vdozq.de/eelx4rn66.mp4"},{"id":"ehrq8fgte","url":"https://cdn2.vdozq.de/ehrq8fgte.mp4"},{"id":"fikhjo9xc","url":"https://cdn2.vdozq.de/fikhjo9xc.mp4"},{"id":"fk43vmkju","url":"https://cdn2.vdozq.de/fk43vmkju.mp4"},{"id":"flg8g3sek","url":"https://cdn2.vdozq.de/flg8g3sek.mp4"},{"id":"fmycacch1","url":"https://cdn2.vdozq.de/fmycacch1.mp4"},{"id":"fneqfypf7","url":"https://cdn2.vdozq.de/fneqfypf7.mp4"},{"id":"fo23byl3u","url":"https://cdn2.vdozq.de/fo23byl3u.mp4"},{"id":"fodopwmpa","url":"https://cdn2.vdozq.de/fodopwmpa.mp4"},{"id":"fosnoyi6f","url":"https://cdn2.vdozq.de/fosnoyi6f.mp4"},{"id":"fp8zko3g9","url":"https://cdn2.vdozq.de/fp8zko3g9.mp4"},{"id":"fu87ohrka","url":"https://cdn2.vdozq.de/fu87ohrka.mp4"},{"id":"fvhasc36i","url":"https://cdn2.vdozq.de/fvhasc36i.mp4"},{"id":"g74ad5e7o","url":"https://cdn2.vdozq.de/g74ad5e7o.mp4"},{"id":"g8vgtx3qp","url":"https://cdn2.vdozq.de/g8vgtx3qp.mp4"},{"id":"gdgjg932s","url":"https://cdn2.vdozq.de/gdgjg932s.mp4"},{"id":"gf7a6ld97","url":"https://cdn2.vdozq.de/gf7a6ld97.mp4"},{"id":"ghlgkjkq1","url":"https://cdn2.vdozq.de/ghlgkjkq1.mp4"},{"id":"gi0fil89m","url":"https://cdn2.vdozq.de/gi0fil89m.mp4"},{"id":"gld0382rw","url":"https://cdn2.vdozq.de/gld0382rw.mp4"},{"id":"glvtwswo7","url":"https://cdn2.vdozq.de/glvtwswo7.mp4"},{"id":"gnscd6e6v","url":"https://cdn2.vdozq.de/gnscd6e6v.mp4"},{"id":"gvscmf82n","url":"https://cdn2.vdozq.de/gvscmf82n.mp4"},{"id":"gx6oke6sf","url":"https://cdn2.vdozq.de/gx6oke6sf.mp4"},{"id":"gz4toqd34","url":"https://cdn2.vdozq.de/gz4toqd34.mp4"},{"id":"gz6cdzgng","url":"https://cdn2.vdozq.de/gz6cdzgng.mp4"},{"id":"h4ngs5y8m","url":"https://cdn2.vdozq.de/h4ngs5y8m.mp4"},{"id":"hcob2f6ep","url":"https://cdn2.vdozq.de/hcob2f6ep.mp4"},{"id":"hfwcpsdaq","url":"https://cdn2.vdozq.de/hfwcpsdaq.mp4"},{"id":"holm1fmnn","url":"https://cdn2.vdozq.de/holm1fmnn.mp4"},{"id":"huuhqyng9","url":"https://cdn2.vdozq.de/huuhqyng9.mp4"},{"id":"hzgoamo6v","url":"https://cdn2.vdozq.de/hzgoamo6v.mp4"},{"id":"hzowxlye6","url":"https://cdn2.vdozq.de/hzowxlye6.mp4"},{"id":"i1qyr81pa","url":"https://cdn2.vdozq.de/i1qyr81pa.mp4"},{"id":"i2j6392t2","url":"https://cdn2.vdozq.de/i2j6392t2.mp4"},{"id":"i2r604602","url":"https://cdn2.vdozq.de/i2r604602.mp4"},{"id":"i6s5oh36j","url":"https://cdn2.vdozq.de/i6s5oh36j.mp4"},{"id":"iac0quuw0","url":"https://cdn2.vdozq.de/iac0quuw0.mp4"},{"id":"idpyia77i","url":"https://cdn2.vdozq.de/idpyia77i.mp4"},{"id":"is5xgnb6c","url":"https://cdn2.vdozq.de/is5xgnb6c.mp4"},{"id":"it75e90do","url":"https://cdn2.vdozq.de/it75e90do.mp4"},{"id":"ivnufd7zt","url":"https://cdn2.vdozq.de/ivnufd7zt.mp4"},{"id":"iy1cpl1px","url":"https://cdn2.vdozq.de/iy1cpl1px.mp4"},{"id":"j1gqzh4g7","url":"https://cdn2.vdozq.de/j1gqzh4g7.mp4"},{"id":"j6ycegpbi","url":"https://cdn2.vdozq.de/j6ycegpbi.mp4"},{"id":"j89ld3hor","url":"https://cdn2.vdozq.de/j89ld3hor.mp4"},{"id":"jcj6ovaxn","url":"https://cdn2.vdozq.de/jcj6ovaxn.mp4"},{"id":"jefp1dh00","url":"https://cdn2.vdozq.de/jefp1dh00.mp4"},{"id":"jpwdxib94","url":"https://cdn2.vdozq.de/jpwdxib94.mp4"},{"id":"jvk8s80al","url":"https://cdn2.vdozq.de/jvk8s80al.mp4"},{"id":"jytjk7e1z","url":"https://cdn2.vdozq.de/jytjk7e1z.mp4"},{"id":"k978rjfhs","url":"https://cdn2.vdozq.de/k978rjfhs.mp4"},{"id":"kbojgv07b","url":"https://cdn2.vdozq.de/kbojgv07b.mp4"},{"id":"kgd0mbwch","url":"https://cdn2.vdozq.de/kgd0mbwch.mp4"},{"id":"ki8lpnjmn","url":"https://cdn2.vdozq.de/ki8lpnjmn.mp4"},{"id":"kkceqedoh","url":"https://cdn2.vdozq.de/kkceqedoh.mp4"},{"id":"kld38v1p7","url":"https://cdn2.vdozq.de/kld38v1p7.mp4"},{"id":"kpjbagwk0","url":"https://cdn2.vdozq.de/kpjbagwk0.mp4"},{"id":"kwy99cmdi","url":"https://cdn2.vdozq.de/kwy99cmdi.mp4"},{"id":"l13wkjj1z","url":"https://cdn2.vdozq.de/l13wkjj1z.mp4"},{"id":"l28g59ufm","url":"https://cdn2.vdozq.de/l28g59ufm.mp4"},{"id":"l3rlduybi","url":"https://cdn2.vdozq.de/l3rlduybi.mp4"},{"id":"l7xrth1x9","url":"https://cdn2.vdozq.de/l7xrth1x9.mp4"},{"id":"lfrn21wb6","url":"https://cdn2.vdozq.de/lfrn21wb6.mp4"},{"id":"lhq85n9l1","url":"https://cdn2.vdozq.de/lhq85n9l1.mp4"},{"id":"lnwye8lia","url":"https://cdn2.vdozq.de/lnwye8lia.mp4"},{"id":"m25uftdxi","url":"https://cdn2.vdozq.de/m25uftdxi.mp4"},{"id":"m80xgaamx","url":"https://cdn2.vdozq.de/m80xgaamx.mp4"},{"id":"m8fxq97jm","url":"https://cdn2.vdozq.de/m8fxq97jm.mp4"},{"id":"mdnjuqwug","url":"https://cdn2.vdozq.de/mdnjuqwug.mp4"},{"id":"mdqpmodk5","url":"https://cdn2.vdozq.de/mdqpmodk5.mp4"},{"id":"mdvbotuj7","url":"https://cdn2.vdozq.de/mdvbotuj7.mp4"},{"id":"mi7auewbi","url":"https://cdn2.vdozq.de/mi7auewbi.mp4"},{"id":"n2empigas","url":"https://cdn2.vdozq.de/n2empigas.mp4"},{"id":"n7jb5byhg","url":"https://cdn2.vdozq.de/n7jb5byhg.mp4"},{"id":"nb8hio4lr","url":"https://cdn2.vdozq.de/nb8hio4lr.mp4"},{"id":"ngw4fs5ym","url":"https://cdn2.vdozq.de/ngw4fs5ym.mp4"},{"id":"nib8v3gzl","url":"https://cdn2.vdozq.de/nib8v3gzl.mp4"},{"id":"nvlqg2yfz","url":"https://cdn2.vdozq.de/nvlqg2yfz.mp4"},{"id":"o0g5z0zx2","url":"https://cdn2.vdozq.de/o0g5z0zx2.mp4"},{"id":"o5rap70tm","url":"https://cdn2.vdozq.de/o5rap70tm.mp4"},{"id":"o9cuh8dei","url":"https://cdn2.vdozq.de/o9cuh8dei.mp4"},{"id":"ok0rw4pil","url":"https://cdn2.vdozq.de/ok0rw4pil.mp4"},{"id":"ompszh3jp","url":"https://cdn2.vdozq.de/ompszh3jp.mp4"},{"id":"on0avrq8t","url":"https://cdn2.vdozq.de/on0avrq8t.mp4"},{"id":"opc4nyqzy","url":"https://cdn2.vdozq.de/opc4nyqzy.mp4"},{"id":"or8jwmz5s","url":"https://cdn2.vdozq.de/or8jwmz5s.mp4"},{"id":"p4pnm0dcy","url":"https://cdn2.vdozq.de/p4pnm0dcy.mp4"},{"id":"p9fvydve4","url":"https://cdn2.vdozq.de/p9fvydve4.mp4"},{"id":"p9p7x2x8w","url":"https://cdn2.vdozq.de/p9p7x2x8w.mp4"},{"id":"prh9skznm","url":"https://cdn2.vdozq.de/prh9skznm.mp4"},{"id":"pt5uldlyp","url":"https://cdn2.vdozq.de/pt5uldlyp.mp4"},{"id":"pv6sgsikr","url":"https://cdn2.vdozq.de/pv6sgsikr.mp4"},{"id":"pz87hp959","url":"https://cdn2.vdozq.de/pz87hp959.mp4"},{"id":"q0he4cwq1","url":"https://cdn2.vdozq.de/q0he4cwq1.mp4"},{"id":"q25x97wmj","url":"https://cdn2.vdozq.de/q25x97wmj.mp4"},{"id":"q2cklvy8q","url":"https://cdn2.vdozq.de/q2cklvy8q.mp4"},{"id":"q2jlcfeth","url":"https://cdn2.vdozq.de/q2jlcfeth.mp4"},{"id":"q8fv1469o","url":"https://cdn2.vdozq.de/q8fv1469o.mp4"},{"id":"qd959px1h","url":"https://cdn2.vdozq.de/qd959px1h.mp4"},{"id":"qe08umzbd","url":"https://cdn2.vdozq.de/qe08umzbd.mp4"},{"id":"qkrdoghuf","url":"https://cdn2.vdozq.de/qkrdoghuf.mp4"},{"id":"qndotc5j7","url":"https://cdn2.vdozq.de/qndotc5j7.mp4"},{"id":"qo9by4fb1","url":"https://cdn2.vdozq.de/qo9by4fb1.mp4"},{"id":"qpzovu796","url":"https://cdn2.vdozq.de/qpzovu796.mp4"},{"id":"qqstugvu0","url":"https://cdn2.vdozq.de/qqstugvu0.mp4"},{"id":"r4j7zqrhg","url":"https://cdn2.vdozq.de/r4j7zqrhg.mp4"},{"id":"r96da4974","url":"https://cdn2.vdozq.de/r96da4974.mp4"},{"id":"rflwwic19","url":"https://cdn2.vdozq.de/rflwwic19.mp4"},{"id":"rgmsdcn1z","url":"https://cdn2.vdozq.de/rgmsdcn1z.mp4"},{"id":"rgry54ypr","url":"https://cdn2.vdozq.de/rgry54ypr.mp4"},{"id":"rkgsx10lc","url":"https://cdn2.vdozq.de/rkgsx10lc.mp4"},{"id":"rkth4e4uu","url":"https://cdn2.vdozq.de/rkth4e4uu.mp4"},{"id":"roex3ug6q","url":"https://cdn2.vdozq.de/roex3ug6q.mp4"},{"id":"rqrn07jfj","url":"https://cdn2.vdozq.de/rqrn07jfj.mp4"},{"id":"rsv6il109","url":"https://cdn2.vdozq.de/rsv6il109.mp4"},{"id":"rtaq22589","url":"https://cdn2.vdozq.de/rtaq22589.mp4"},{"id":"rz18gndop","url":"https://cdn2.vdozq.de/rz18gndop.mp4"},{"id":"s3qt0azcu","url":"https://cdn2.vdozq.de/s3qt0azcu.mp4"},{"id":"s4z95jynz","url":"https://cdn2.vdozq.de/s4z95jynz.mp4"},{"id":"sacja1rv8","url":"https://cdn2.vdozq.de/sacja1rv8.mp4"},{"id":"sgdit3ibl","url":"https://cdn2.vdozq.de/sgdit3ibl.mp4"},{"id":"sk7avg5zi","url":"https://cdn2.vdozq.de/sk7avg5zi.mp4"},{"id":"spwakz78b","url":"https://cdn2.vdozq.de/spwakz78b.mp4"},{"id":"srhd7s29l","url":"https://cdn2.vdozq.de/srhd7s29l.mp4"},{"id":"st7uwayna","url":"https://cdn2.vdozq.de/st7uwayna.mp4"},{"id":"t0zwgdbvk","url":"https://cdn2.vdozq.de/t0zwgdbvk.mp4"},{"id":"t9c10r9cx","url":"https://cdn2.vdozq.de/t9c10r9cx.mp4"},{"id":"tbp7iqucv","url":"https://cdn2.vdozq.de/tbp7iqucv.mp4"},{"id":"tbut9xf8x","url":"https://cdn2.vdozq.de/tbut9xf8x.mp4"},{"id":"th0tlkums","url":"https://cdn2.vdozq.de/th0tlkums.mp4"},{"id":"tlgtxgac1","url":"https://cdn2.vdozq.de/tlgtxgac1.mp4"},{"id":"tpjgfxhgr","url":"https://cdn2.vdozq.de/tpjgfxhgr.mp4"},{"id":"tt9j3yrlk","url":"https://cdn2.vdozq.de/tt9j3yrlk.mp4"},{"id":"tyj5z234e","url":"https://cdn2.vdozq.de/tyj5z234e.mp4"},{"id":"u0r7co6ro","url":"https://cdn2.vdozq.de/u0r7co6ro.mp4"},{"id":"u489snhwg","url":"https://cdn2.vdozq.de/u489snhwg.mp4"},{"id":"u680dc2im","url":"https://cdn2.vdozq.de/u680dc2im.mp4"},{"id":"u6jgohr92","url":"https://cdn2.vdozq.de/u6jgohr92.mp4"},{"id":"u7yemsqem","url":"https://cdn2.vdozq.de/u7yemsqem.mp4"},{"id":"u8eu20srv","url":"https://cdn2.vdozq.de/u8eu20srv.mp4"},{"id":"u96fssvno","url":"https://cdn2.vdozq.de/u96fssvno.mp4"},{"id":"u9ryq6tqq","url":"https://cdn2.vdozq.de/u9ryq6tqq.mp4"},{"id":"ubedqmflh","url":"https://cdn2.vdozq.de/ubedqmflh.mp4"},{"id":"uf1kdv7mx","url":"https://cdn2.vdozq.de/uf1kdv7mx.mp4"},{"id":"uf2q1orc7","url":"https://cdn2.vdozq.de/uf2q1orc7.mp4"},{"id":"ugg4qha1s","url":"https://cdn2.vdozq.de/ugg4qha1s.mp4"},{"id":"uod2i97bn","url":"https://cdn2.vdozq.de/uod2i97bn.mp4"},{"id":"up22nlgdg","url":"https://cdn2.vdozq.de/up22nlgdg.mp4"},{"id":"uptou3lcv","url":"https://cdn2.vdozq.de/uptou3lcv.mp4"},{"id":"vg3wfohcv","url":"https://cdn2.vdozq.de/vg3wfohcv.mp4"},{"id":"vh8jlzitj","url":"https://cdn2.vdozq.de/vh8jlzitj.mp4"},{"id":"vz9wipxn9","url":"https://cdn2.vdozq.de/vz9wipxn9.mp4"},{"id":"w84dopj0z","url":"https://cdn2.vdozq.de/w84dopj0z.mp4"},{"id":"w8ervqzui","url":"https://cdn2.vdozq.de/w8ervqzui.mp4"},{"id":"wc0d0ubt4","url":"https://cdn2.vdozq.de/wc0d0ubt4.mp4"},{"id":"wdpihm0g8","url":"https://cdn2.vdozq.de/wdpihm0g8.mp4"},{"id":"we1fo47pj","url":"https://cdn2.vdozq.de/we1fo47pj.mp4"},{"id":"wl0qqti8a","url":"https://cdn2.vdozq.de/wl0qqti8a.mp4"},{"id":"wn6427y0e","url":"https://cdn2.vdozq.de/wn6427y0e.mp4"},{"id":"wo1h3jpad","url":"https://cdn2.vdozq.de/wo1h3jpad.mp4"},{"id":"wopnzzush","url":"https://cdn2.vdozq.de/wopnzzush.mp4"},{"id":"wr1fm7l9f","url":"https://cdn2.vdozq.de/wr1fm7l9f.mp4"},{"id":"wri83eird","url":"https://cdn2.vdozq.de/wri83eird.mp4"},{"id":"wshfgpsax","url":"https://cdn2.vdozq.de/wshfgpsax.mp4"},{"id":"wwo4khgy9","url":"https://cdn2.vdozq.de/wwo4khgy9.mp4"},{"id":"wxzmov866","url":"https://cdn2.vdozq.de/wxzmov866.mp4"},{"id":"wy12q66i3","url":"https://cdn2.vdozq.de/wy12q66i3.mp4"},{"id":"x24evrshl","url":"https://cdn2.vdozq.de/x24evrshl.mp4"},{"id":"x579i9swy","url":"https://cdn2.vdozq.de/x579i9swy.mp4"},{"id":"x8nt6y7nb","url":"https://cdn2.vdozq.de/x8nt6y7nb.mp4"},{"id":"x937vu4x7","url":"https://cdn2.vdozq.de/x937vu4x7.mp4"},{"id":"xdtf718ia","url":"https://cdn2.vdozq.de/xdtf718ia.mp4"},{"id":"xrpj8n602","url":"https://cdn2.vdozq.de/xrpj8n602.mp4"},{"id":"xs7k9cugi","url":"https://cdn2.vdozq.de/xs7k9cugi.mp4"},{"id":"xzs9xur1y","url":"https://cdn2.vdozq.de/xzs9xur1y.mp4"},{"id":"ya5v79myg","url":"https://cdn2.vdozq.de/ya5v79myg.mp4"},{"id":"ycnqult2e","url":"https://cdn2.vdozq.de/ycnqult2e.mp4"},{"id":"ygnujmfs3","url":"https://cdn2.vdozq.de/ygnujmfs3.mp4"},{"id":"yhpls9zck","url":"https://cdn2.vdozq.de/yhpls9zck.mp4"},{"id":"ykchae579","url":"https://cdn2.vdozq.de/ykchae579.mp4"},{"id":"ykjsgavug","url":"https://cdn2.vdozq.de/ykjsgavug.mp4"},{"id":"ym4tlacmi","url":"https://cdn2.vdozq.de/ym4tlacmi.mp4"},{"id":"yn0epspig","url":"https://cdn2.vdozq.de/yn0epspig.mp4"},{"id":"yta8zaaei","url":"https://cdn2.vdozq.de/yta8zaaei.mp4"},{"id":"yx9nhig5w","url":"https://cdn2.vdozq.de/yx9nhig5w.mp4"},{"id":"yzcd3mfyo","url":"https://cdn2.vdozq.de/yzcd3mfyo.mp4"},{"id":"yzmb1o25v","url":"https://cdn2.vdozq.de/yzmb1o25v.mp4"},{"id":"z3c6d2hz9","url":"https://cdn2.vdozq.de/z3c6d2hz9.mp4"},{"id":"z3dum003p","url":"https://cdn2.vdozq.de/z3dum003p.mp4"},{"id":"zbcnpxyvd","url":"https://cdn2.vdozq.de/zbcnpxyvd.mp4"},{"id":"zgze8w2jh","url":"https://cdn2.vdozq.de/zgze8w2jh.mp4"},{"id":"zi0jwpy7d","url":"https://cdn2.vdozq.de/zi0jwpy7d.mp4"},{"id":"zjqxm4tc8","url":"https://cdn2.vdozq.de/zjqxm4tc8.mp4"},{"id":"zqu4979vv","url":"https://cdn2.vdozq.de/zqu4979vv.mp4"},{"id":"zu3j6bc6c","url":"https://cdn2.vdozq.de/zu3j6bc6c.mp4"},{"id":"zv99wofjx","url":"https://cdn2.vdozq.de/zv99wofjx.mp4"},{"id":"zyebwdtg2","url":"https://cdn2.vdozq.de/zyebwdtg2.mp4"},{"id":"zz7d87nlf","url":"https://cdn2.vdozq.de/zz7d87nlf.mp4"}];
let vIdx=-1;
function pickVid(){
  if(VIDLIST.length<2){vIdx=0;return VIDLIST[0]}
  let i;do{i=Math.floor(Math.random()*VIDLIST.length)}while(i===vIdx);
  vIdx=i;return VIDLIST[i];
}
function videoacak(t){
  view.innerHTML=`<section class="pn">${head(t)}<div id="vout"></div></section>`;
  const out=$('#vout');
  function render(){
    const v=pickVid();
    out.innerHTML=`<div class="res"><video controls playsinline preload="metadata" src="${esc(v.url)}" style="width:100%;border-radius:12px;background:#000;margin-bottom:14px;max-height:60vh"></video>
    <div class="li"><i data-lucide="film"></i><div class="g1"><b>${esc(v.id)}</b><p class="url">${esc(v.url)}</p></div>
    <button class="b sm" data-a="dl" data-u="${esc(v.url)}" data-n="${esc(v.id)}.mp4"><i data-lucide="download"></i></button>
    <button class="b sm" data-a="cp" data-u="${esc(v.url)}"><i data-lucide="copy"></i></button></div>
    <button class="b p" id="shuf" type="button"><i data-lucide="refresh-cw"></i>Acak Lagi</button></div>`;
    $('#shuf').onclick=render;
    ic();
  }
  render();
}

function videohub(t){
  const PAGE=12;
  let page=0, filter='';
  view.innerHTML=`<section class="pn">${head(t)}
    <div class="fl" style="margin-bottom:12px">
      <label>Cari ID / filename</label>
      <input id="vh_q" placeholder="contoh: 074hq2cfp" autocomplete="off">
    </div>
    <div id="vh_stats" style="margin-bottom:10px;opacity:.75;font-size:.9em"></div>
    <div id="vh_player" style="display:none;margin-bottom:16px"></div>
    <div id="vh_list"></div>
    <div id="vh_pager" style="display:flex;gap:8px;justify-content:center;margin-top:16px;flex-wrap:wrap"></div>
  </section>`;
  const qEl=$('#vh_q'), listEl=$('#vh_list'), pagerEl=$('#vh_pager'), statsEl=$('#vh_stats'), playerEl=$('#vh_player');

  function filtered(){
    const q=filter.trim().toLowerCase();
    if(!q) return VIDLIST;
    return VIDLIST.filter(v=>v.id.toLowerCase().includes(q)||(v.url||'').toLowerCase().includes(q));
  }

  function play(v){
    playerEl.style.display='block';
    playerEl.innerHTML=`<div class="res" style="margin-bottom:0">
      <video id="vh_vid" controls autoplay playsinline preload="metadata" src="${esc(v.url)}" style="width:100%;border-radius:12px;background:#000;max-height:65vh"></video>
      <div class="li" style="margin-top:10px">
        <i data-lucide="film"></i>
        <div class="g1"><b>${esc(v.id)}</b><p class="url">${esc(v.url)}</p></div>
        <button class="b sm" data-a="dl" data-u="${esc(v.url)}" data-n="${esc(v.id)}.mp4"><i data-lucide="download"></i></button>
        <button class="b sm" data-a="cp" data-u="${esc(v.url)}"><i data-lucide="copy"></i></button>
        <button class="b sm" id="vh_close" type="button"><i data-lucide="x"></i></button>
      </div>
    </div>`;
    $('#vh_close').onclick=()=>{playerEl.style.display='none';playerEl.innerHTML='';};
    playerEl.scrollIntoView({behavior:'smooth',block:'start'});
    ic();
  }

  function render(){
    const all=filtered();
    const total=all.length;
    const pages=Math.max(1,Math.ceil(total/PAGE));
    if(page>=pages) page=pages-1;
    if(page<0) page=0;
    const slice=all.slice(page*PAGE,(page+1)*PAGE);
    statsEl.textContent=total? `Menampilkan ${page*PAGE+1}–${Math.min((page+1)*PAGE,total)} dari ${total} video` : 'Tidak ada video yang cocok.';

    listEl.innerHTML=slice.length? `<div class="res" style="display:grid;gap:10px">${slice.map(v=>`
      <div class="li" style="cursor:pointer" data-play="${esc(v.id)}">
        <i data-lucide="play-circle"></i>
        <div class="g1"><b>${esc(v.id)}</b><p class="url">${esc(v.url)}</p></div>
        <button class="b sm" data-a="dl" data-u="${esc(v.url)}" data-n="${esc(v.id)}.mp4" onclick="event.stopPropagation()"><i data-lucide="download"></i></button>
        <button class="b sm" data-a="cp" data-u="${esc(v.url)}" onclick="event.stopPropagation()"><i data-lucide="copy"></i></button>
      </div>`).join('')}</div>` : '<div class="err"><i data-lucide="triangle-alert"></i><span class="g1">Kosong.</span></div>';

    // pager
    let phtml='';
    if(pages>1){
      phtml+=`<button class="b sm" id="vh_prev" ${page===0?'disabled':''}><i data-lucide="chevron-left"></i></button>`;
      phtml+=`<span style="align-self:center;opacity:.8">${page+1} / ${pages}</span>`;
      phtml+=`<button class="b sm" id="vh_next" ${page>=pages-1?'disabled':''}><i data-lucide="chevron-right"></i></button>`;
    }
    pagerEl.innerHTML=phtml;

    listEl.querySelectorAll('[data-play]').forEach(el=>{
      el.onclick=()=>{
        const id=el.getAttribute('data-play');
        const v=VIDLIST.find(x=>x.id===id);
        if(v) play(v);
      };
    });
    const prev=$('#vh_prev'), next=$('#vh_next');
    if(prev) prev.onclick=()=>{page--;render()};
    if(next) next.onclick=()=>{page++;render()};
    ic();
  }

  let tmr;
  qEl.oninput=()=>{
    clearTimeout(tmr);
    tmr=setTimeout(()=>{filter=qEl.value;page=0;render()},180);
  };
  render();
}

const IMG='img',LK='link';
const T=[
{id:'fakeffduo',c:'Generator',n:'Fake FF Duo',i:'users',p:'/fakeffduo',kind:'img',f:[{k:'nickname1',l:'Nickname 1',ph:'FRUYX'},{k:'nickname2',l:'Nickname 2',ph:'FRUYX2'}]},
{id:'fakeff',c:'Generator',n:'Fake FF Solo',i:'user',p:'/fakeff',kind:'img',f:[{k:'usn',l:'Username',ph:'FRUYX'}]},
{id:'wmp1',c:'Generator',n:'WMP 1',i:'message-square-text',p:'/wmp1',kind:'img',f:[{k:'text',l:'Teks (pisah dengan |)',ph:'ngapain cemburu|kan|cuman sebatas|teman'}]},
{id:'wmp2',c:'Generator',n:'WMP 2',i:'message-square-quote',p:'/wmp2',kind:'img',f:[{k:'text',l:'Teks (pisah dengan |)',ph:'ngapain cemburu|kan|cuman sebatas|teman'}]},
{id:'nokia',c:'Generator',n:'Nokia',i:'smartphone',p:'/nokia',kind:'img',f:[{k:'text',l:'Teks',ph:'kata-kata hari ini'},{k:'from',l:'Dari',ph:'FRUYX'},{k:'date',l:'Tanggal',d:today},{k:'time',l:'Jam',d:()=>hm(':')},{k:'title',l:'Judul',ph:'FRUYX'}]},
{id:'iqc',c:'Generator',n:'IQC',i:'message-circle',p:'/api/canvas/iqc',kind:'img',f:[{k:'text',l:'Teks',ph:'Tess wok'}]},
{id:'iqcdark',c:'Generator',n:'IQC Dark',i:'moon',p:'/iqc-dark',kind:'img',f:[{k:'text',l:'Teks',ph:'aku lucu gak?'},{k:'time',l:'Jam',d:()=>hm('.')},{k:'url',l:'Foto profil',t:IMG}]},
{id:'ttqc',c:'Generator',n:'TTQC',i:'music-2',p:'/ttqc',kind:'img',f:[{k:'url',l:'Foto profil',t:IMG},{k:'name',l:'Nama',ph:'FRUYX'},{k:'text',l:'Teks',ph:'halo gua FRUYX'}]},
{id:'qcwa',c:'Generator',n:'QC WhatsApp',i:'message-square',p:'/qcwa',kind:'img',f:[{k:'usn',l:'Username',ph:'raja iblis'},{k:'phone',l:'Nomor',ph:'6287876034799'},{k:'pp',l:'Foto profil',t:IMG},{k:'text',l:'Teks',ph:'btw ini my bini gw'},{k:'mode',l:'Mode',t:'sel',o:['light','dark']},{k:'tag',l:'Tag',ph:'ara-ara'},{k:'img',l:'Gambar',t:IMG,opt:1}]},
{id:'igstory',c:'Generator',n:'Instagram Story',i:'camera',p:'/igstory-img',kind:'img',f:[{k:'photo',l:'Foto story',t:IMG},{k:'avatar',l:'Avatar',t:IMG},{k:'usn',l:'Username',ph:'FRUYX'},{k:'name',l:'Nama',ph:'FRUYX'}]},
{id:'fakecall',c:'Generator',n:'Fake Call',i:'phone-call',p:'/fakecall',kind:'img',f:[{k:'ppurl',l:'Foto profil',t:IMG},{k:'name',l:'Nama',ph:'FRUYX'},{k:'duration',l:'Durasi',ph:'19.45'}]},
{id:'toqr',c:'Generator',n:'To QR',i:'qr-code',p:'/tools/toqr',kind:'img',f:[{k:'url',l:'URL (bisa upload gambar)',t:IMG,ph:'https://...'}]},
{id:'tiktok',c:'Downloader',n:'TikTok',i:'video',p:'/api/snaptik/',kind:'json',parse:P.tt,f:[{k:'url',l:'Link TikTok',t:LK,ph:'https://vt.tiktok.com/...'}]},
{id:'instagram',c:'Downloader',n:'Instagram',i:'camera',p:'/api/sanapsave',kind:'json',parse:P.ig,f:[{k:'url',l:'Link Instagram',t:LK,ph:'https://www.instagram.com/p/...'}]},
{id:'capcut',c:'Downloader',n:'CapCut',i:'clapperboard',p:'/api/capcut',kind:'json',parse:P.cap,f:[{k:'url',l:'Link CapCut',t:LK,ph:'https://www.capcut.com/tv2/...'}]},
{id:'spotify',c:'Downloader',n:'Spotify',i:'headphones',p:'/api/spotify',kind:'json',parse:P.spo,f:[{k:'url',l:'Link Spotify',t:LK,ph:'https://open.spotify.com/track/...'}]},
{id:'applemusic',c:'Downloader',n:'Apple Music',i:'disc-3',p:'/api/applemusic',kind:'json',parse:P.apple,f:[{k:'url',l:'Link Apple Music',t:LK,ph:'https://music.apple.com/...'}]},
{id:'soundcloud',c:'Downloader',n:'SoundCloud',i:'audio-lines',p:'/api/soundcloud/',kind:'json',parse:P.sc,f:[{k:'url',l:'Link SoundCloud',t:LK,ph:'https://soundcloud.com/artis/judul',norm:scNorm}]},
{id:'mediafire',c:'Downloader',n:'MediaFire',i:'hard-drive-download',p:'/api/mediafire',kind:'json',parse:P.mf,f:[{k:'url',l:'Link MediaFire',t:LK,ph:'https://www.mediafire.com/file/...'}]},
{id:'pin',c:'Downloader',n:'Pinterest',i:'pin',p:'/api/pin',kind:'json',parse:P.pin,f:[{k:'url',l:'Link Pinterest',t:LK,ph:'https://pin.it/...'}]},
{id:'quran',c:'Islami',n:'Quran Audio',i:'book-open',p:'/api/quranaudio/',kind:'json',parse:P.qr,x:{mode:'full'},f:[{k:'surah',al:'surat',l:'Nomor surat (1-114)',ph:'1',im:'numeric'}]},
{id:'komik',c:'Komik',n:'komiku',i:'library',kind:'komik',f:[]},
{id:'chatgpt',c:'AI',n:'ChatGPT Pro',i:'bot',p:'/ai/chatgptpro',kind:'json',parse:P.gpt,f:[{k:'q',l:'Pertanyaan',ph:'apa itu axios'}]},
{id:'sholat',c:'Islami',n:'Jadwal Sholat',i:'moon-star',kind:'sholat',f:[]},
{id:'ff',c:'Stalker',n:'Stalker FF',i:'crosshair',p:'/api/ff',kind:'json',parse:P.ff,f:[{k:'id',l:'UID Free Fire',ph:'7606762852',im:'numeric'}]},
{id:'roblox',c:'Stalker',n:'Stalker Roblox',i:'gamepad-2',p:'/api/roblox',kind:'json',parse:P.rbx,f:[{k:'username',l:'Username Roblox',ph:'Linkmon99',norm:userNorm}]},
{id:'igstalk',c:'Stalker',n:'Stalker Instagram',i:'at-sign',p:'/api/instagramstalker',kind:'json',parse:P.igs,f:[{k:'username',l:'Username Instagram',ph:'kyzeee48',norm:userNorm}]},
{id:'removebg',c:'Tools',n:'Remove Background',i:'eraser',p:'/tools/remove/',kind:'img',chk:1,f:[{k:'url',l:'Gambar',t:IMG}]},
{id:'autotrace',c:'Tools',n:'Auto Trace',i:'pen-tool',p:'/api/autotrace/',kind:'json',parse:P.trace,f:[{k:'url',l:'Gambar',t:IMG,up:1}]},
{id:'pngtojpg',c:'Tools',n:'PNG to JPG',i:'file-image',p:'/api/pngtojpg/',kind:'img',f:[{k:'url',l:'Gambar PNG',t:IMG,acc:'image/png'}]},
{id:'ampreset',c:'Tools',n:'AM Preset',i:'sliders-horizontal',p:'/api/ampreset',kind:'json',parse:P.amp,f:[{k:'url',l:'Link TikTok preset',t:LK,ph:'https://vt.tiktok.com/...'}]},
{id:'wink',c:'Tools',n:'Wink HD',i:'sparkles',p:'/api/wink',kind:'json',parse:P.wink,f:[{k:'url',l:'Gambar',t:IMG}]},
{id:'ngl',c:'Tools',n:'NGL',i:'send',p:'/tools/nglspam/',kind:'json',parse:P.gen,f:[{k:'url',l:'Link NGL',t:LK,ph:'https://ngl.link/username'},{k:'pesan',l:'Pesan',ph:'hallo'},{k:'jumlah',l:'Jumlah',d:'1',im:'numeric'}]},
{id:'uploader',c:'Tools',n:'Uploader',i:'cloud-upload',kind:'uploader',f:[]},
{id:'stiker',c:'Bot',n:'Bot Stiker WA',i:'sticker',kind:'stiker',f:[]},
{id:'mp3toch',c:'Bot',n:'MP3 ke Saluran',i:'megaphone',kind:'stiker',mode:'ch',f:[]},
{id:'saham',c:'Pasar',n:'Pasar Saham IDX',i:'trending-up',kind:'saham',f:[]},
 {id:'videoacak',c:'Tools',n:'Video Acak',i:'video',kind:'videoacak',f:[]},
 {id:'videohub',c:'Video',n:'Video Hub (Nonton + Download)',i:'clapperboard',kind:'videohub',f:[]},
 {id:'jslab',c:'JavaScript',n:'Lab JavaScript',i:'code-2',kind:'jslab',f:[]},
 {id:'bilibili',c:'JavaScript',n:'Bilibili Hub',i:'play-circle',kind:'bilibili',f:[]},
 {id:'tosky',c:'Tools',n:'FRUYX — Video Visualizer',i:'play-circle',kind:'tosky',f:[]},
 {id:'ipcheck',c:'Tools',n:'Cek IP Address',i:'search',kind:'ipcheck',f:[]},
 {id:'phonecheck',c:'Tools',n:'Cek Nomor HP',i:'smartphone',kind:'phonecheck',f:[]},
];
T.push({id:'template-studio',c:'Video',n:'FRUYX Template Studio',i:'clapperboard',kind:'template-studio',f:[]});
const CATS=['Semua','Generator','Downloader','Stalker','Islami','Bot','Komik','AI','Tools','Pasar','JavaScript','Video'];
let cat='Semua',q='';

/* ===== TOOL KUSTOM: diambil dari backend (/api/tools), bukan localStorage lagi ===== */
async function loadCustomTools(){
  const customIds=new Set(T.filter(x=>x.custom).map(x=>x.id));
  customIds.forEach(id=>{const i=T.findIndex(x=>x.id===id);if(i>-1)T.splice(i,1)});
  let rows=[];
  try{const r=await fetch('/api/tools');const j=await r.json();rows=j.tools||[]}catch{rows=[]}
  rows.forEach(ct=>{
    const obj={id:ct.id,c:ct.category,n:ct.name,i:ct.icon||'layers',f:ct.fields||[],custom:true,kind:ct.kind};
    if(ct.kind==='customjs')obj.jsCode=ct.jsCode||'';
    else{obj.p=ct.endpoint||'';if(ct.kind==='json')obj.parse=genericParse}
    T.push(obj);
    if(!CATS.includes(obj.c))CATS.push(obj.c);
  });
}
function genericParse(j){
  const base=j&&typeof j==='object'?(j.result||j.data||j):{};
  const m={info:[],dl:[]};
  const pick=(...ns)=>ns.map(n=>base[n]).find(v=>v!=null&&v!=='');
  m.title=pick('title','judul','name','nama')||'';
  m.sub=pick('desc','description','deskripsi','caption','subtitle')||'';
  m.text=pick('text','message','pesan','answer','jawaban','hasil')||'';
  const skip=['title','judul','name','nama','desc','description','deskripsi','caption','subtitle','text','message','pesan','answer','jawaban','hasil'];
  const urlKind=u=>{
    if(typeof u!=='string'||!/^https?:\/\//i.test(u))return null;
    if(/\.(jpg|jpeg|png|gif|webp)(\?|$)/i.test(u))return'image';
    if(/\.(mp3|wav|ogg|m4a)(\?|$)/i.test(u))return'audio';
    if(/\.(mp4|webm|mov)(\?|$)/i.test(u))return'video';
    return'link';
  };
  const walk=obj=>{
    if(Array.isArray(obj)){obj.forEach(walk);return}
    if(obj&&typeof obj==='object'){
      Object.entries(obj).forEach(([k,v])=>{
        if(v==null||v==='')return;
        if(typeof v==='object'){walk(v);return}
        const kd=urlKind(v);
        if(kd)m.dl.push({t:kd,u:v,l:k,n:k});
        else if(!skip.includes(k))m.info.push([k,v]);
      });
    }
  };
  walk(base);
  return m;
}

/* ===== menjalankan tool ===== */
async function run(t,v){
  const qs=new URLSearchParams();
  Object.entries(t.x||{}).forEach(([k,val])=>qs.set(k,val));
  t.f.forEach(f=>{if(v[f.k]){qs.set(f.k,v[f.k]);if(f.al)qs.set(f.al,v[f.k])}});
  const url=(/^https?:\/\//i.test(t.p)?t.p:API+t.p)+'?'+qs;
  let r;
  try{r=await smart(url)}
  catch(e){
    if(e.net&&t.kind==='img')return{src:url};
    throw e;
  }
  const ct=r.headers.get('content-type')||'';
  if(t.kind==='img'){
    if(r.ok&&ct.startsWith('image/'))return{blob:await r.blob()};
    let m='';try{const j=await r.json();m=j.message||j.error||''}catch{}
    throw new Error((typeof m==='string'&&m)||'Gagal membuat gambar (HTTP '+r.status+')');
  }
  let j;try{j=await r.json()}catch{throw new Error('Respons bukan JSON (HTTP '+r.status+')')}
  if(!r.ok||j.status===false||j.ok===false){const e=j.message||j.error||j.msg;throw new Error(typeof e==='string'&&e?e:'Gagal (HTTP '+r.status+')')}
  return{m:t.parse(j)};
}

/* ===== render hasil ===== */
const IC={audio:'music',video:'film',file:'file-down',link:'link'};
const row=(x,i)=>`<div class="li" style="--i:${i}"><i data-lucide="${IC[x.t]||'file'}"></i><div class="g1"><b>${esc(x.l)}</b>${x.t==='audio'?`<audio controls preload="none" src="${esc(x.u)}"></audio>`:x.t==='video'?`<video controls playsinline preload="metadata" src="${esc(x.u)}"></video>`:''}</div>${x.t==='link'?`<a class="b sm" href="${esc(x.u)}" target="_blank" rel="noopener"><i data-lucide="external-link"></i></a>`:x.direct?`<a class="b k sm" href="${esc(x.u)}" target="_blank" rel="noopener" download="${esc(x.n||'')}"><i data-lucide="download"></i>Unduh</a>`:`<button class="b sm" data-a="dl" data-u="${esc(x.u)}" data-n="${esc(x.n||'')}"><i data-lucide="download"></i></button>`}<button class="b sm" data-a="cp" data-u="${esc(x.u)}"><i data-lucide="copy"></i></button></div>`;
function ayatHtml(m){
  const qr=m.qari||[];
  return `<div class="sec">Ayat (${m.ayat.length})</div>`
  +(qr.length?`<div class="fl"><label>Qari untuk audio ayat</label><select id="qs">${qr.map(x=>`<option value="${esc(x.id)}">${esc(x.n)}</option>`).join('')}</select></div>`:'')
  +m.ayat.map((a,i)=>{
    const src=qr.length?((a.audio||{})[qr[0].id]||''):'';
    return `<div class="li ay" style="--i:${Math.min(i,10)}"><span class="no">${esc(a.nomorAyat)}</span><div class="g1"><div class="ar" lang="ar" dir="rtl">${esc(a.teksArab)}</div><p class="lt">${esc((a.teksLatin||'').trim())}</p><b class="idn">${esc(a.teksIndonesia)}</b>${src?`<audio controls preload="none" data-ay="${i}" src="${esc(src)}"></audio>`:''}${a.tafsir?`<details class="dt" data-i="${i}"><summary>Tafsir</summary><div class="tf"></div></details>`:''}</div></div>`;
  }).join('');
}
function show(m,box){
  const inf=(m.info||[]).filter(x=>x[1]!=null&&x[1]!==''&&x[1]!==false);
  const dls=(m.dl||[]).filter(x=>x.u);
  const gal=dls.filter(x=>x.t==='image'),rows=dls.filter(x=>x.t!=='image');
  const sh=v=>`<tr><td colspan="2" style="width:auto;padding:8px 13px;font-size:11px;font-weight:700;letter-spacing:.4px;text-transform:uppercase;color:var(--ac);background:color-mix(in srgb,var(--fg) 5%,transparent)">${esc(v)}</td></tr>`;
  curAyat=m.ayat||[];
  const tags=(m.tags||[]).filter(Boolean).map(x=>`<span class="vt">${esc(x)}</span>`).join('');
  const stats=(m.stats||[]).filter(x=>x[1]!=null&&x[1]!=='');
  box.innerHTML='<div class="res">'
  +(m.title||m.thumb?`<div class="head">${m.thumb?`<img src="${esc(m.thumb)}" referrerpolicy="no-referrer" onerror="this.remove()">`:''}<div class="g1"><b>${esc(m.title||'')}</b>${tags}<p>${esc(m.sub||'')}</p></div></div>`:'')
  +(stats.length?`<div class="stats">${stats.map(([k,v],i)=>`<div class="stat" style="--i:${i}" title="${esc(nfmt(v))}"><b>${esc(cfmt(v))}</b><span>${esc(k)}</span></div>`).join('')}</div>`:'')
  +(m.text?`<div class="txt">${md(m.text)}</div><div class="row" style="margin-bottom:12px"><button class="b sm" data-a="cp" data-u="${esc(m.text)}"><i data-lucide="copy"></i>Salin jawaban</button></div>`:'')
  +(inf.length?`<table class="info">${inf.map(([k,v])=>k==='#'?sh(v):`<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join('')}</table>`:'')
  +(m.desc?`<details class="dt"${m.descOpen?' open':''} style="margin:0 0 14px"><summary>${esc(m.descLabel||'Tentang surat')}</summary><p>${esc(m.desc)}</p></details>`:'')
  +(gal.length?`<div class="gal">${gal.map((x,i)=>`<div class="g" style="--i:${i}"><img loading="lazy" referrerpolicy="no-referrer" src="${esc(x.u)}" onerror="this.closest('.g').remove()"><button class="b sm" data-a="dl" data-u="${esc(x.u)}" data-n="${esc(x.n||'')}"><i data-lucide="download"></i>${esc(x.l)}</button></div>`).join('')}</div>`:'')
  +rows.map(row).join('')
  +(m.html||'')
  +(curAyat.length?ayatHtml(m):'')
  +(!dls.length&&!inf.length&&!m.text&&!curAyat.length&&!m.html&&!stats.length?'<div class="err">Tidak ada hasil.</div>':'')+'</div>';
}
function showImg(b,t,box,src){
  const u=src||URL.createObjectURL(b);
  const bgs=t.chk?`<div class="bgsw" id="bgsw"><button type="button" class="on" data-bg="chk">Transparan</button><button type="button" data-bg="bw">Putih</button><button type="button" data-bg="bb">Hitam</button></div>`:'';
  box.innerHTML=`<div class="res">${bgs}<img class="big${t.chk?' chk':''}" id="bg" src="${esc(u)}" referrerpolicy="no-referrer"><div class="row">${src
    ?`<a class="b k" style="flex:1" href="${esc(u)}" target="_blank" rel="noopener"><i data-lucide="external-link"></i>Buka &amp; simpan gambar</a>`
    :`<button class="b k" style="flex:1" id="sv"><i data-lucide="download"></i>Unduh</button><a class="b" href="${u}" target="_blank"><i data-lucide="external-link"></i></a>`}</div>${src?'<p style="margin-top:10px">Server membatasi unduhan langsung. Tahan lama gambar untuk menyimpan.</p>':''}</div>`;
  $('#bg').onerror=()=>{box.innerHTML='<div class="err"><i data-lucide="triangle-alert"></i><span class="g1">Gagal memuat gambar dari server.</span></div>';ic()};
  if(!src)$('#sv').onclick=()=>save(b,t.id+'-'+Date.now()+'.'+(ext(b.type)||'png'));
  const sw=$('#bgsw');
  if(sw)sw.onclick=e=>{const x=e.target.closest('[data-bg]');if(!x)return;$$('button',sw).forEach(y=>y.classList.toggle('on',y===x));$('#bg').className='big '+x.dataset.bg};
}

/* ===== halaman ===== */
function fld(f){
  const id='f_'+f.k;let inp,ex='';
  if(f.t==='sel')inp=`<select id="${id}">${f.o.map(o=>`<option>${o}</option>`).join('')}</select>`;
  else{const v=typeof f.d==='function'?f.d():(f.d||'');inp=`<input id="${id}" value="${esc(v)}" placeholder="${esc(f.ph||(f.up?'Upload gambar dulu':f.t===IMG?'https://... atau upload':''))}"${f.up?' readonly':''}${f.im?` inputmode="${f.im}"`:''} autocomplete="off" autocapitalize="off" spellcheck="false">`}
  if(f.t===IMG)ex=`<button type="button" class="b ${f.up?'k ':''}sm" data-up="${f.k}"${f.acc?` data-acc="${f.acc}"`:''}><i data-lucide="upload"></i>Upload</button>`;
  if(f.t===LK)ex=`<button type="button" class="b sm" data-paste="${f.k}"><i data-lucide="clipboard-paste"></i>Tempel</button>`;
  return `<div class="fl"><label>${esc(f.l)}${f.opt?' <span class="opt">(opsional)</span>':''}</label><div class="row">${inp}${ex}</div>${f.t===IMG?`<div class="pv" id="pv_${f.k}"></div>`:''}</div>`;
}
const head=t=>`<button class="b sm" data-back><i data-lucide="arrow-left"></i>Kembali</button><div class="th" data-cat="${t.c}"><div class="ib"><i data-lucide="${t.i}"></i></div><div class="g1"><h2>${esc(t.n)}</h2><p>${esc(t.c)}</p></div>${favBtn(t.id)}</div>`
function tool(t){
  if(t.kind==='uploader')return uploader(t);
  if(t.kind==='komik')return komik(t);
  if(t.kind==='stiker')return stiker(t);
  if(t.kind==='sholat')return sholat(t);
  if(t.kind==='saham')return saham(t);
  if(t.kind==='videoacak')return videoacak(t);
  if(t.kind==='videohub')return videohub(t);
  if(t.kind==='jslab')return jsLab(t);
  if(t.kind==='bilibili')return bilibiliHub(t);
  if(t.kind==='tosky')return toskyPlayer(t);
  if(t.kind==='ipcheck')return ipCheck(t);
  if(t.kind==='phonecheck')return phoneCheck(t);
  if(t.kind==='customjs')return customJsTool(t);
  view.innerHTML=`<section class="pn">${head(t)}<form id="fm">${t.f.map(fld).join('')}<button class="b p" id="go"><i data-lucide="play"></i>Proses</button></form><div id="out"></div></section>`;
  const fm=$('#fm'),out=$('#out');
  fm.onsubmit=async e=>{
    e.preventDefault();
    const v={};let miss=null;
    t.f.forEach(f=>{const el=$('#f_'+f.k);v[f.k]=el.value.trim();if(f.norm&&v[f.k]){v[f.k]=f.norm(v[f.k]);el.value=v[f.k]}if(!v[f.k]&&!f.opt){miss=miss||f;el.classList.add('er')}else el.classList.remove('er')});
    if(miss){toast(miss.up?'Upload gambar dulu':'Isi dulu: '+miss.l);return}
    const go=$('#go'),t0=Date.now();
    go.disabled=true;go.innerHTML=SP+' <span id="el">Memproses...</span>';out.innerHTML='<div class="sk"></div>';ic();
    const iv=setInterval(()=>{const el=$('#el');if(el)el.textContent='Memproses... '+Math.floor((Date.now()-t0)/1000)+'s'},1000);
    try{
      const r=await run(t,v);out.innerHTML='';
      r.src?showImg(null,t,out,r.src):r.blob?showImg(r.blob,t,out):show(r.m,out);
    }catch(err){
      out.innerHTML=`<div class="err"><i data-lucide="triangle-alert"></i><span class="g1">${esc(err.message)}</span><button type="button" class="b sm" id="retry">Coba lagi</button></div>`;
      $('#retry').onclick=()=>fm.requestSubmit();
    }finally{clearInterval(iv);go.disabled=false;go.innerHTML='<i data-lucide="play"></i>Proses';ic()}
  };
}
const vrow=(n,u)=>`<i data-lucide="check"></i><div class="g1"><b>${esc(n)}</b><p class="url">${esc(u)}</p></div><button class="b sm" data-a="cp" data-u="${esc(u)}"><i data-lucide="copy"></i>Salin</button>`;
function uploader(t){
  view.innerHTML=`<section class="pn"><button class="b sm" data-back><i data-lucide="arrow-left"></i>Kembali</button>
  <div class="ct" style="margin-top:18px"><h2>Pusat Unggah Berkas</h2><p>Mendukung <b>gambar</b> (JPG, PNG, WEBP) dan <b>audio</b> (MP3, WAV, OGG, M4A, FLAC). Maksimal 100 MB per berkas.</p></div>
  <label class="drop" id="dz" for="uf"><div class="big-ic"><i data-lucide="cloud-upload"></i></div><strong>Seret &amp; lepas berkas di sini,<br>atau <u>pilih file</u></strong>
  <div class="tags"><span class="tag"><i data-lucide="image"></i>Gambar</span><span class="tag"><i data-lucide="headphones"></i>Audio</span><span class="tag"><i data-lucide="hard-drive"></i>Maks. 100 MB</span></div></label>
  <input type="file" id="uf" multiple hidden accept="image/*,audio/*">
  <div id="out"></div></section>`;
  const out=$('#out'),dz=$('#dz');
  async function go(files){
    for(const f of files){
      const r=document.createElement('div');r.className='li';
      r.innerHTML=`${SP}<div class="g1"><b>${esc(f.name)}</b><p>Mengunggah...</p></div>`;out.prepend(r);ic();
      try{const u=await upload(f);r.innerHTML=vrow(f.name,u)}
      catch(er){r.innerHTML=`<i data-lucide="triangle-alert"></i><div class="g1"><b>${esc(f.name)}</b><p style="color:var(--er)">${esc(er.message)}</p></div>`}
      ic();
    }
  }
  $('#uf').onchange=e=>{go([...e.target.files]);e.target.value=''};
  ['dragenter','dragover'].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.add('ov')}));
  ['dragleave','drop'].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.remove('ov')}));
  dz.addEventListener('drop',e=>go([...e.dataTransfer.files]));
}

/* ===== KOMIK ===== */
let kBack='#/komik/home/1',kComic='',KCH_CACHE={};
const abs=s=>typeof s==='string'&&s.slice(0,2)==='//'?'https:'+s:s;
const slugOf=x=>!x||typeof x!=='object'?'':(x.slug||String(x.link||x.url||x.href||x.endpoint||'').split(/[?#]/)[0].replace(/\/+$/,'').split('/').pop()||'');
const clean=s=>String(s||'').replace(/^Komik\s+/i,'').trim();
const txt=v=>v==null?'':typeof v==='object'?(v.title||v.name||v.chapter||''):String(v);
const listOf=j=>{
  for(const k of ['results','data','result','comics','list','items']){
    const v=j[k];
    if(Array.isArray(v))return v;
    if(v&&typeof v==='object'){for(const kk of ['results','list','items','comics']){if(Array.isArray(v[kk]))return v[kk]}}
  }
  return findList(j);
};
function findList(o){let best=[];const w=v=>{if(Array.isArray(v)){if(v.length>best.length&&v.some(x=>x&&typeof x==='object'&&(x.slug||x.title||x.link||x.url)))best=v}else if(v&&typeof v==='object')Object.values(v).forEach(w)};w(o);return best}
const objOf=j=>{
  for(const k of ['result','data','comic','komik','manga','detail']){const v=j[k];if(v&&typeof v==='object'&&!Array.isArray(v))return v}
  return j;
};
const prim=v=>v!=null&&typeof v!=='object'&&typeof v!=='boolean'&&v!==''?String(v):null;
function bfs(o,keys){
  const q=[o];
  while(q.length){
    const c=q.shift();
    if(!c||typeof c!=='object'||Array.isArray(c))continue;
    for(const k of keys){const v=c[k];if(v!=null&&v!==''&&!(Array.isArray(v)&&!v.length))return v}
    Object.values(c).forEach(v=>{if(v&&typeof v==='object'&&!Array.isArray(v))q.push(v)});
  }
  return null;
}
const covOf=x=>{for(const k of ['cover','image','img','thumbnail','thumb','poster','imageUrl','cover_url','thumbnail_url','image_url','poster_url','thumbnailUrl']){const u=U(x[k]);if(u)return abs(u)}return ''};
function findChs(j){
  let best=[];
  const walk=(v,k)=>{
    if(Array.isArray(v)){
      if(/chap|episode|^eps?$|^chs?$/i.test(k||'')){const ok=v.filter(x=>x&&typeof x==='object'&&slugOf(x));if(ok.length>best.length)best=ok}
      v.forEach(x=>walk(x,k));
    }else if(v&&typeof v==='object')Object.entries(v).forEach(([kk,x])=>walk(x,kk));
  };
  walk(j,'');return best;
}
const WS=u=>'https://wsrv.nl/?url='+encodeURIComponent(u);
function imgFail(el){
  const o=el.dataset.o||el.getAttribute('src')||'';
  if(!el.dataset.o)el.dataset.o=o;
  if(o&&!el.dataset.px&&o.indexOf('https://wsrv.nl/')!==0){el.dataset.px='1';el.src=WS(o);return}
  if(el.classList.contains('rd')){
    const n=el.dataset.i||'',d=document.createElement('div');
    d.className='rdf';
    d.innerHTML='<span>Gambar '+esc(n)+' gagal dimuat</span><button type="button" class="b sm" data-a="rt" data-u="'+esc(o)+'" data-i="'+esc(n)+'">Coba lagi</button>';
    el.replaceWith(d);
  }else if(el.dataset.rm)el.remove();
  else el.style.visibility='hidden';
}
const rdImg=(s,i)=>`<img class="rd" decoding="async" loading="${i<2?'eager':'lazy'}" referrerpolicy="no-referrer" alt="" data-i="${i+1}" data-o="${esc(s)}" src="${esc(s)}" onload="this.classList.add('ld')" onerror="imgFail(this)">`;
async function kget(path,to){
  const r=await smart(API+path,{},to||TIMEOUT);
  let j,tx='';try{tx=await r.text();j=JSON.parse(tx)}catch{throw new Error('Bukan JSON (HTTP '+r.status+')'+(tx?': '+strip(tx).replace(/\s+/g,' ').slice(0,160):''))}
  if(!r.ok||j.success===false||j.status===false){
    const e=j.message||j.error||j.msg;throw new Error(typeof e==='string'&&e?e:'Gagal (HTTP '+r.status+')');
  }
  return j;
}
/* buang hasil yang bukan komik (genre/tag/halaman) dari search komiku */
const isComic=x=>{
  if(!x||typeof x!=='object')return false;
  const u=String(x.url||x.link||x.href||'');
  if(/\/(genre|genres|tag|tags|type|status|author|artist|page|category|kategori)\//i.test(u))return false;
  const s=slugOf(x);
  return !!s&&!/^(manga|manhwa|manhua|komik|genre|home|search)$/i.test(s);
};
const kerr=(box,msg)=>{
  box.innerHTML=`<div class="err"><i data-lucide="triangle-alert"></i><span class="g1">${esc(msg)}</span><button type="button" class="b sm" id="kr">Coba lagi</button></div>`;
  $('#kr').onclick=route;ic();
};
const kcard=(x,i)=>{
  const lk=x.link||x.url||x.href;if(lk)KLINK[slugOf(x)]=lk;KITEM[slugOf(x)]=x;
  const sub=txt(x.latestChapter||x.latest_chapter||x.lastChapter||x.last_chapter||x.chapter||x.latest||x.chapterTitle)||txt(x.type);
  const cv=covOf(x);
  return `<a class="kc" href="#/komik/detail/${encodeURIComponent(slugOf(x))}" style="--i:${Math.min(i,14)}"><div class="kcv">${cv?`<img loading="lazy" referrerpolicy="no-referrer" src="${esc(cv)}" onerror="imgFail(this)">`:'<div class="kph"><i data-lucide="book-open"></i></div>'}${x.rating?`<span class="kb">★ ${esc(x.rating)}</span>`:''}</div><b>${esc(clean(x.title||x.name))}</b>${sub?`<span>${esc(sub)}</span>`:''}</a>`;
};
async function komik(t){
  const id=kreq,[mode0,arg,arg2]=ARGS,mode=mode0||'home';
  if(mode==='detail')return kdetail(arg||'',id);
  if(mode==='baca')return kread(arg||'',id);
  const tabs=[['home','Home'],['latest','Terbaru'],['cari','Cari']];
  const m=tabs.some(x=>x[0]===mode)?mode:'home';
  const pg=Math.max(1,parseInt(m==='cari'?arg2:arg)||1);
  kBack=location.hash||'#/komik/home/1';
  view.innerHTML=`<section class="pn">${head(t)}<div class="chips" style="padding-top:4px">${tabs.map(([k,l])=>`<a class="chip${k===m?' on':''}" href="#/komik/${k}${k==='cari'?'':'/1'}">${l}</a>`).join('')}</div>${m==='cari'?`<form id="kf" class="row" style="margin-bottom:14px"><input id="kq" placeholder="Cari judul komik..." value="${esc(arg||'')}" autocomplete="off"><button class="b k" aria-label="Cari"><i data-lucide="search"></i></button></form>`:''}<div id="kout"></div></section>`;
  ic();
  const out=$('#kout');
  if(m==='cari'){
    $('#kf').onsubmit=e=>{
      e.preventDefault();const v=$('#kq').value.trim();if(!v)return;
      const h='#/komik/cari/'+encodeURIComponent(v);
      if(location.hash===h)route();else location.hash=h;
    };
    if(!arg){out.innerHTML='<p>Ketik judul komik lalu cari.</p>';return}
  }
  out.innerHTML='<div class="sk"></div>';
  const path='/komiku/'+(m==='cari'?'search?q='+encodeURIComponent(arg)+(pg>1?'&page='+pg:''):m+'?page='+pg);
  try{
    const j=await kget(path);
    if(id!==kreq)return;
    KMETA={endpoint:j.endpoint,source:j.source,keys:Object.keys(j).join(',')};
    const l=listOf(j).filter(isComic),base=m==='cari'?'#/komik/cari/'+encodeURIComponent(arg)+'/':'#/komik/'+m+'/',pager=true;
    const prev=pager&&pg>1?`<a class="b sm" href="${base}${pg-1}"><i data-lucide="arrow-left"></i>Sebelumnya</a>`:'<span></span>';
    if(!l.length){
      out.innerHTML='<div class="err">'+(m==='cari'?'Tidak ada komik untuk “'+esc(arg)+'”. Coba kata kunci lain.':'Tidak ada komik ditemukan.')+'</div>'+(pager&&pg>1?`<div class="row pgr">${prev}<span></span></div>`:'');
      ic();return;
    }
    const dd=j.data&&typeof j.data==='object'&&!Array.isArray(j.data)?j.data:{};
    const pn=j.pagination||dd.pagination||{},hn=j.hasNext??j.has_next??dd.hasNext??dd.has_next??pn.hasNext??pn.has_next;
    const next=pager&&(m==='cari'?hn===true:hn!==false);
    out.innerHTML=(m==='cari'?`<p class="hint" style="margin-bottom:12px">${l.length} komik untuk “<b>${esc(arg)}</b>”</p>`:'')+`<div class="kg">${l.map(kcard).join('')}</div>`
      +(pager?`<div class="row pgr">${prev}<span>Hal. ${pg}</span>${next?`<a class="b sm" href="${base}${pg+1}">Berikutnya<i data-lucide="arrow-right"></i></a>`:'<span></span>'}</div>`:'');
    ic();
  }catch(e){if(id===kreq)kerr(out,e.message)}
}

const KDET=['/komiku/details?slug={s}'];
const KCH=['/komiku/chapter?slug={s}'];
const KLINK={},KITEM={};let kdi=0,kci=0,KMETA={};
const isListy=()=>false;
const kerr2=(box,msg)=>{kerr(box,msg);const s=$('.g1',box);if(s)s.innerHTML=esc(msg).replace(/\n/g,'<br>')};
async function kprobe(list,start,slug,ok,id){
  const order=list.map((_,i)=>i);order.unshift(...order.splice(start,1));
  const tried=[];
  for(const i of order){
    if(id!==kreq)return null;
    const t=list[i];
    if(t.includes('{u}')&&!KLINK[slug])continue;
    const p=t.replace('{s}',encodeURIComponent(slug)).replace('{u}',encodeURIComponent(KLINK[slug]||''));
    try{
      const j=await kget(p,30000),r=ok(j);
      if(r)return{i,r};
      tried.push(p+' → '+(isListy(j)?'daftar (param diabaikan)':Object.keys(j||{}).slice(0,6).join(',')));
    }catch(e){tried.push(p+' → '+e.message)}
  }
  throw new Error('Endpoint tidak ketemu. Dicoba:\n'+tried.join('\n'));
}

/* ekstrak nomor chapter dari slug atau judul */
function chNum(s,t){
  const src=(String(s||'')+' '+(t||''));
  const m=src.match(/(?:^|[-_])(?:ch|chap|chapter|eps|episode)[-_ ]*(\d+(?:[-.]\d+)?)/i)
       ||String(t||'').match(/(?:ch|chap|chapter|eps|episode)[^0-9]*(\d+(?:\.\d+)?)/i)
       ||String(s||'').match(/(\d+(?:[-.]\d+)?)(?:[^0-9]*)$/);
  if(!m)return NaN;
  const val=parseFloat(m[1].replace('-','.'));
  return isNaN(val)?NaN:val;
}

/* urutkan chapter dari 1 ke atas (kecil -> besar) */
function kSort(chs){
  chs.forEach((c,idx)=>{
    const n=chNum(c.s,c.t);
    c.n=isNaN(n)?null:n;
    c._idx=idx;
  });
  const withNum=chs.filter(c=>c.n!==null);
  if(withNum.length>1){
    chs.sort((a,b)=>{
      if(a.n!==null&&b.n!==null)return a.n-b.n;
      if(a.n!==null)return -1;
      if(b.n!==null)return 1;
      return a._idx-b._idx;
    });
  }
}

/* chapter paling awal (nomor 1 / terkecil / paling atas setelah sort 1..N) */
function getFirstChapter(chs){
  if(!chs||!chs.length)return null;
  return chs.find(c=>c.n===1)||chs[0];
}

/* chapter terbaru (nomor terbesar / paling akhir setelah sort 1..N) */
function getLatestChapter(chs){
  if(!chs||!chs.length)return null;
  const nums=chs.filter(c=>c.n!==null);
  if(nums.length){
    return nums.reduce((max,cur)=>cur.n>max.n?cur:max,nums[0]);
  }
  return chs[chs.length-1];
}

/* tentukan next & prev chapter (chs tersusun 1 -> N) */
function findNeighborSlugs(slug,chs,j){
  const o=objOf(j),nv=o.navigation||j.navigation||{};
  let nx=nslug(o.next||o.nextChapter||nv.next);
  let pv=nslug(o.prev||o.prevChapter||o.previous||nv.prev);

  if(Array.isArray(chs)&&chs.length){
    const idx=chs.findIndex(c=>c.s===slug);
    if(idx!==-1){
      if(!nx&&idx<chs.length-1)nx=chs[idx+1].s;
      if(!pv&&idx>0)pv=chs[idx-1].s;
    }else{
      const curN=chNum(slug,'');
      if(!isNaN(curN)){
        const sortedAsc=[...chs].filter(c=>c.n!==null).sort((a,b)=>a.n-b.n);
        const pos=sortedAsc.findIndex(c=>c.n===curN);
        if(pos!==-1){
          if(!nx&&pos<sortedAsc.length-1)nx=sortedAsc[pos+1].s;
          if(!pv&&pos>0)pv=sortedAsc[pos-1].s;
        }else{
          if(!nx){
            const higher=sortedAsc.find(c=>c.n>curN);
            if(higher)nx=higher.s;
          }
          if(!pv){
            const lower=[...sortedAsc].reverse().find(c=>c.n<curN);
            if(lower)pv=lower.s;
          }
        }
      }
    }
  }

  if(!nx)nx=nb(slug,1);
  if(!pv)pv=nb(slug,-1);
  return{nx,pv};
}

function parseDetail(j){
  if(isListy(j))return null;
  const o=objOf(j),pv=(...k)=>prim(bfs(o,k));
  const title=txt(bfs(o,['title','name','judul'])),cover=covOf(o)||covOf(j);
  const sy=bfs(o,['synopsis','sinopsis','description','desc','summary']);
  let raw=o.chapters||o.chapterList||o.chapter_list||o.chapter||j.chapters;
  if(!Array.isArray(raw)||!raw.some(c=>slugOf(c)))raw=findChs(j);
  const seen=new Set();
  const chs=raw.filter(c=>c&&typeof c==='object').map(c=>{
    const s=slugOf(c),l=c.link||c.url||c.href;
    if(s&&l)KLINK[s]=l;
    return{s,t:txt(c.title||c.name||c.chapter||c.number)||s,d:c.date||c.time||c.updated||c.release||''};
  }).filter(c=>c.s&&!seen.has(c.s)&&seen.add(c.s));
  if(!title&&!chs.length)return null;
  kSort(chs);
  let gn=bfs(o,['genres','genre'])||[];if(!Array.isArray(gn))gn=String(gn).split(/,\s*/).filter(Boolean);
  gn=gn.map(g=>typeof g==='string'?g:(g.name||g.title||'')).filter(Boolean);
  const info=[['Status',pv('status')],['Tipe',pv('type')],['Pengarang',pv('author')],['Artis',pv('artist')],['Rating',pv('rating')],['Rilis',pv('released','year')],['Update',pv('updated','updatedAt')]].filter(x=>x[1]);
  return{title,cover,syn:typeof sy==='string'?strip(sy):'',chs,gn,info};
}
const kdiag=slug=>'Item daftar: '+JSON.stringify(KITEM[slug]||null).slice(0,300)+'\nMeta daftar: '+JSON.stringify(KMETA);

async function kdetail(slug,id){
  view.innerHTML=`<section class="pn"><a class="b sm" href="${esc(kBack)}"><i data-lucide="arrow-left"></i>Daftar komik</a><div id="kout"><div class="sk"></div></div></section>`;
  ic();
  const out=$('#kout');
  if(!slug){kerr(out,'Slug komik kosong');return}
  try{
    const x=await kprobe(KDET,kdi,slug,parseDetail,id).catch(e=>{if(id===kreq)throw new Error(e.message+'\n'+kdiag(slug));return null});
    if(!x||id!==kreq)return;
    kdi=x.i;kComic=slug;
    const {title,cover,syn,chs,gn,info}=x.r;
    if(chs.length)KCH_CACHE[slug]=chs;
    const fs=getFirstChapter(chs),nw=getLatestChapter(chs);
    out.innerHTML=`<div class="res"><div class="head kd">${cover?`<img src="${esc(cover)}" referrerpolicy="no-referrer" data-rm="1" onerror="imgFail(this)">`:''}<div class="g1"><b>${esc(clean(title))}</b>${chs.length?`<div class="row" style="margin-top:10px;flex-wrap:wrap">${fs?`<a class="b k sm" href="#/komik/baca/${encodeURIComponent(fs.s)}">Baca awal (${esc(fs.n===1?'Ch. 1':clean(fs.t))})</a>`:''}${nw?`<a class="b sm" href="#/komik/baca/${encodeURIComponent(nw.s)}">Terbaru (${esc(nw.n!=null?'Ch. '+nw.n:clean(nw.t))})</a>`:''}</div>`:''}</div></div>`
      +(gn.length?`<div class="tags" style="justify-content:flex-start;margin:0 0 14px">${gn.map(g=>`<span class="tag">${esc(g)}</span>`).join('')}</div>`:'')
      +(info.length?`<table class="info">${info.map(([k,v])=>`<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join('')}</table>`:'')
      +(syn?`<details class="dt" open style="margin:0 0 14px"><summary>Sinopsis</summary><p>${esc(syn)}</p></details>`:'')
      +`<div class="sec">Chapter (${chs.length})</div>`
      +chs.map((c,i)=>`<a class="li" href="#/komik/baca/${encodeURIComponent(c.s)}" style="--i:${Math.min(i,10)}"><i data-lucide="book-open"></i><div class="g1"><b>${esc(c.t)}</b>${c.d?`<p>${esc(c.d)}</p>`:''}</div></a>`).join('')
      +'</div>';
    ic();
  }catch(e){if(id===kreq)kerr2(out,e.message)}
}

const isImg=(s,k)=>typeof s==='string'&&/^(https?:)?\/\//i.test(s)&&(/\.(jpe?g|png|webp|gif|avif)(\?|#|$)/i.test(s)||/image|img|page|gambar|panel/i.test(k||''));
function findImgs(o){
  let best=[];
  const walk=(v,k)=>{
    if(Array.isArray(v)){
      const u=v.map(x=>typeof x==='string'?x:(x&&(x.url||x.src||x.image||x.img))).filter(s=>isImg(s,k));
      if(u.length>best.length)best=u;
      v.forEach(x=>walk(x,k));
    }else if(v&&typeof v==='object')Object.entries(v).forEach(([kk,x])=>walk(x,kk));
  };
  walk(o,'');return best;
}

const nb=(s,d)=>{
  const str=String(s||'');
  const m=str.match(/^(.*?[-_](?:ch|chap|chapter|eps|episode)[-_]?)(\d+(?:\.\d+)?)([^-0-9]*)$/i)
       ||str.match(/^(.*?[-_])(\d+)([^-0-9]*)$/);
  if(!m)return null;
  const isFloat=m[2].includes('.');
  const nextVal=isFloat
    ?Math.round((parseFloat(m[2])+d*0.5)*10)/10
    :parseInt(m[2],10)+d;
  if(nextVal<1)return null;
  return m[1]+nextVal+m[3];
};
const nslug=x=>!x?null:typeof x==='string'?x.replace(/\/+$/,'').split('/').pop():slugOf(x);
function parseRead(j){
  if(isListy(j))return null;
  const imgs=findImgs(j).map(abs);
  while(imgs.length&&/\.gif(\?|#|$)/i.test(imgs[0]))imgs.shift();
  return imgs.length?{imgs,j}:null;
}

async function ensureChapters(comicSlug,id){
  if(!comicSlug)return null;
  if(KCH_CACHE[comicSlug]&&KCH_CACHE[comicSlug].length)return KCH_CACHE[comicSlug];
  try{
    const x=await kprobe(KDET,kdi,comicSlug,parseDetail,id);
    if(x&&x.r&&x.r.chs&&x.r.chs.length){
      kdi=x.i;
      KCH_CACHE[comicSlug]=x.r.chs;
      return x.r.chs;
    }
  }catch{}
  return null;
}

async function kread(slug,id){
  const comic=kComic&&slug.indexOf(kComic)===0?kComic:slug.replace(/[-_](?:ch|chap|chapter|eps|episode)[-_]\d+(?:[-.]\d+)?.*$/i,'');
  const numFromSlug=chNum(slug,'');
  const cn=!isNaN(numFromSlug)?String(numFromSlug):'';
  view.innerHTML=`<div class="rdn"><a class="b sm" href="#/komik/detail/${encodeURIComponent(comic)}"><i data-lucide="arrow-left"></i>Detail</a><span class="t">${cn?'Chapter '+esc(cn):esc(slug)}</span><span class="b sm off" id="topNext" aria-label="Chapter berikutnya"><i data-lucide="arrow-right"></i></span></div><div id="kout"><div class="sk"></div></div>`;
  ic();
  const out=$('#kout');
  if(!slug){kerr(out,'Slug chapter kosong');return}
  try{
    const [x,chs]=await Promise.all([
      kprobe(KCH,kci,slug,parseRead,id),
      ensureChapters(comic,id)
    ]);
    if(!x||id!==kreq)return;
    kci=x.i;
    const {imgs,j}=x.r;
    const {nx,pv}=findNeighborSlugs(slug,chs,j);
    const topNext=$('#topNext');
    if(topNext&&nx){
      const a=document.createElement('a');
      a.className='b k sm';
      a.href='#/komik/baca/'+encodeURIComponent(nx);
      a.setAttribute('aria-label','Chapter berikutnya');
      a.innerHTML='<i data-lucide="arrow-right"></i>';
      topNext.replaceWith(a);
    }
    const prevBtn=pv
      ?`<a class="b sm" href="#/komik/baca/${encodeURIComponent(pv)}"><i data-lucide="arrow-left"></i>Sebelumnya</a>`
      :`<span class="b sm off"><i data-lucide="arrow-left"></i>Sebelumnya</span>`;
    const nextBtn=nx
      ?`<a class="b k sm" href="#/komik/baca/${encodeURIComponent(nx)}">Berikutnya<i data-lucide="arrow-right"></i></a>`
      :`<span class="b k sm off">Berikutnya<i data-lucide="arrow-right"></i></span>`;
    const nav=`<div class="rdb">${prevBtn}<span class="mid">${cn?'Ch. '+esc(cn):'Baca'}</span>${nextBtn}</div>`;
    out.innerHTML=`<div class="rdw">${imgs.map(rdImg).join('')}</div>${nav}`;
    ic();
  }catch(e){if(id===kreq)kerr2(out,e.message)}
}

/* ===== BOT STIKER WHATSAPP =====
   Semua endpoint & batas bisa diedit di objek BOT ini. */
const BOT={
  pair:'/bot/pair',            // GET  ?number=628xx           -> minta kode pairing
  status:'/bot/status',        // GET  ?number=628xx           -> cek sudah connect
  send:'/bot/sticker/send',    // GET  ?session=&type=&text=   -> stiker teks
                               // POST ?session= (multipart)   -> stiker dari file
  make:'/bot/sticker',         // POST file  |  GET /<tipe>?text=  -> unduh stiker .webp
                               // (wajib format=json: proxy tidak meneruskan file biner)
  channel:'/bot/tochannel',    // POST multipart: session, channel, ptt, file -> MP3 ke saluran
  audioMB:15,                  // batas ukuran audio untuk saluran
  field:'file',                // nama field file saat POST
  types:[['brat','Brat'],['brathd','Brat HD'],['bratvid','Brat Video'],['bratvid1','Brat Video 1'],['drakememe','Drake Meme']], // tipe stiker teks: [nilai, label]
  maxMB:20,                    // batas ukuran file per upload (maks 20 MB)
  shrinkMB:1.5,                // target ukuran video hasil kompres otomatis (kalau upload asli gagal sampai ke server)
  maxSec:10,                   // durasi stiker video maksimal (detik)
  minSec:0.5,                  // durasi minimal hasil potong
  maxPx:1024,                  // sisi terpanjang PNG hasil crop/konversi
  vidPx:640,                   // sisi terpanjang video hasil potong/crop
  accept:'image/*,video/*',    // jenis file yang boleh dipilih
  maxText:250,                 // batas karakter teks
  pollEvery:4000,              // jeda cek status setelah pairing (ms)
  pollMax:45                   // berapa kali cek sebelum berhenti
};
const BKEY='nx-bot-num';
const normNum=s=>{s=String(s||'').replace(/\D/g,'');if(s.startsWith('0'))s='62'+s.slice(1);return s};
const fsz=b=>b<1024?b+' B':b<1048576?(b/1024).toFixed(1)+' KB':(b/1048576).toFixed(1)+' MB';
const bmsg=j=>{const v=j&&typeof j==='object'?bfs(j,['message','msg','info','error','detail']):null;return typeof v==='string'?v:''};
function botConn(j){
  let res=null;
  const walk=(o,d)=>{
    if(res!==null||!o||typeof o!=='object'||d>4)return;
    for(const k of ['connected','isConnected','is_connected','online','ready','loggedIn','logged_in']){if(typeof o[k]==='boolean'){res=o[k];return}}
    for(const k of ['state','connection','session_status','bot_status','status']){
      const v=o[k];if(typeof v!=='string')continue;
      if(/^(open|connected|online|ready|active|aktif|terhubung)$/i.test(v.trim())){res=true;return}
      if(/(close|disconnect|offline|not|logout|pending|connecting|belum|terputus|qr|pair)/i.test(v)){res=false;return}
    }
    Object.values(o).forEach(v=>{if(!Array.isArray(v))walk(v,d+1)});
  };
  walk(j,0);return res;
}
function pairCode(j){
  const ok=v=>(typeof v==='string'||typeof v==='number')&&/^[A-Z0-9]{4}-?[A-Z0-9]{4}$/i.test(String(v).trim());
  const v=bfs(j,['pairing_code','pairingCode','pair_code','pairCode','pairing','code']);
  if(ok(v))return String(v).trim().toUpperCase();
  let f=null;const w=o=>{if(f||!o||typeof o!=='object')return;Object.values(o).forEach(x=>{if(f)return;if(typeof x==='string'&&/^[A-Z0-9]{4}-[A-Z0-9]{4}$/i.test(x.trim()))f=x.trim().toUpperCase();else w(x)})};
  w(j);return f;
}
async function bget(path,params,to){
  const r=await smart(API+path+'?'+new URLSearchParams(params),{cache:'no-store'},to||60000);
  let tx='',j=null;try{tx=await r.text();j=JSON.parse(tx)}catch{}
  return{ok:r.ok,status:r.status,j,tx};
}
function xpost(url,fd,onp){
  return new Promise((res,rej)=>{
    const x=new XMLHttpRequest();x.open('POST',url);x.timeout=TIMEOUT;
    x.upload.onprogress=e=>{if(e.lengthComputable)onp(e.loaded/e.total)};
    x.onload=()=>res({ok:x.status>=200&&x.status<300,status:x.status,tx:x.responseText});
    x.onerror=()=>rej(Object.assign(new Error('net'),{net:true}));
    x.ontimeout=()=>rej(new Error('Waktu habis (2 menit). Coba lagi.'));
    x.send(fd);
  });
}
async function bpost(params,file,onp){
  const url=API+BOT.send+'?'+new URLSearchParams(params);
  const fd=new FormData();fd.append(BOT.field,file,file.name);
  /* upload file SELALU langsung ke API (tanpa CORS proxy publik: proxy itu membuang isi multipart,
     akibatnya server menerima request tanpa file -> error "type harus brat | bratvid | file") */
  try{return await xpost(url,fd,onp)}
  catch(e){if(e.net)return{ok:false,status:0,net:true,tx:''};throw e}
}
/* file tidak sampai ke server bot (terlalu besar untuk backend / koneksi putus / ditolak) */
const fileLost=(o,r)=>!!(o&&(o.net||o.status===413||o.status===0))||/type harus|file (wajib|kosong|tidak ada|tidak diterima)|no file|missing file|payload too large|entity too large/i.test((r&&r.msg)||'');
const bjudge=o=>{
  let j=o.j;if(j==null){try{j=JSON.parse(o.tx)}catch{}}
  const fail=!o.ok||(j&&(j.status===false||j.success===false||j.ok===false));
  const m=bmsg(j);
  return{ok:!fail,j,msg:/akses langsung dari browser/i.test(m)?'Proxy /bot masih menolak fitur ini dari web (403). Izinkan dulu di file proxy PHP.':m||(fail?'Gagal (HTTP '+o.status+')':'Terkirim')};
};

/* respons format=json -> Blob webp */
const webpOf=o=>{
  const r=bjudge(o),b=r.j&&bfs(r.j,['base64']);
  if(!r.ok)throw new Error(r.msg);
  if(typeof b!=='string')throw new Error('Respons server tidak berisi stiker');
  return new Blob([Uint8Array.from(atob(b),c=>c.charCodeAt(0))],{type:'image/webp'});
};

function stiker(t){
  const id=kreq;
  let num='';try{num=normNum(localStorage.getItem(BKEY))}catch{}
  let mode=t.mode||'teks',files=[],fid=0,busy=false,conn=null;
  const typeSel=BOT.types.length>1?`<div class="fl"><label>Tipe stiker</label><select id="bty">${BOT.types.map(([v,l])=>`<option value="${esc(v)}">${esc(l)}</option>`).join('')}</select></div>`:'';
  view.innerHTML=`<section class="pn">${head(t)}
  <div class="sbx">
    <div class="stp"><em>1</em>Nomor bot</div>
    <label for="bn">Masukkan nomor kamu yang jadi bot</label>
    <div class="row"><input id="bn" inputmode="numeric" placeholder="6281234567890" value="${esc(num)}" autocomplete="off"><button type="button" class="b k" id="bsv"><i data-lucide="save"></i>Simpan</button></div>
    <p class="hint" style="margin-top:8px">Format internasional tanpa <b>+</b> (awalan 0 otomatis jadi 62). Nomor ini dipakai sebagai <b>session</b>. Stiker dikirim ke chat WhatsApp nomor itu sendiri; untuk saluran, nomor ini harus admin.</p>
  </div>
  <div class="sbx">
    <div class="stp"><em>2</em>Hubungkan<span class="pill" id="bst"><i></i><span>Belum dicek</span></span></div>
    <div class="row" style="flex-wrap:wrap"><button type="button" class="b sm" id="bck"><i data-lucide="refresh-cw"></i>Cek status</button><button type="button" class="b sm" id="bpr"><i data-lucide="key-round"></i>Minta kode pairing</button></div>
    <div id="bpo"></div>
    <div id="braw"></div>
  </div>
  <div class="sbx">
    <div class="stp"><em>3</em><span id="bttl">Kirim stiker</span></div>
    <div class="seg seg3" id="bmode"><button type="button" data-m="teks"><i data-lucide="type"></i>Teks</button><button type="button" data-m="file"><i data-lucide="image"></i>Media</button><button type="button" data-m="ch"><i data-lucide="megaphone"></i>Saluran</button></div>
    <details class="dt" id="bpd" style="margin:0 0 14px"><summary>Nama pack &amp; author (opsional)</summary>
      <div class="row" style="margin-top:8px"><input id="bpk" maxlength="64" placeholder="FRUYX Sticker" autocomplete="off"><input id="bau" maxlength="64" placeholder="FRUYX" autocomplete="off"></div></details>
    <div id="bmt">
      <div class="brat"><span id="bpv"></span></div>
      <div class="drk" id="bdk" hidden><div><i data-lucide="x"></i><span id="bd1"></span></div><div><i data-lucide="check"></i><span id="bd2"></span></div></div>
      ${typeSel}
      <div class="fl" id="bone"><label for="btx">Teks <span class="cnt" id="bcn">0/${BOT.maxText}</span></label><textarea id="btx" maxlength="${BOT.maxText}" placeholder="halo FRUYX"></textarea></div>
      <div id="btwo" hidden>
        <div class="fl"><label for="bt1">Teks atas (ditolak)</label><input id="bt1" maxlength="${BOT.maxText}" placeholder="beli stiker" autocomplete="off"></div>
        <div class="fl"><label for="bt2">Teks bawah (disukai)</label><input id="bt2" maxlength="${BOT.maxText}" placeholder="bikin sendiri" autocomplete="off"></div>
      </div>
      <button type="button" class="b p" id="bsd1"><i data-lucide="send"></i>Kirim ke WhatsApp</button>
      <button type="button" class="b" id="bsd1d" style="width:100%;margin-top:8px"><i data-lucide="download"></i>Unduh stiker (.webp)</button>
    </div>
    <div id="bmf" hidden>
      <label class="drop" id="bdz" for="bf" style="margin-top:0"><div class="big-ic"><i data-lucide="sticker"></i></div><strong>Seret &amp; lepas di sini,<br>atau <u>pilih file</u></strong>
      <div class="tags"><span class="tag"><i data-lucide="image"></i>PNG · JPG · WEBP · GIF</span><span class="tag"><i data-lucide="film"></i>MP4 · WEBM</span><span class="tag"><i data-lucide="hard-drive"></i>Maks. ${BOT.maxMB} MB</span></div></label>
      <input type="file" id="bf" hidden multiple accept="${esc(BOT.accept)}">
      <p class="hint" style="margin:4px 0 12px;text-align:center">Ketuk <b>Edit</b> untuk crop, potong durasi video (maks ${BOT.maxSec} detik), atau ubah JPG ke PNG. Video bersuara otomatis jadi stiker musik.</p>
      <div id="bfl"></div>
      <button type="button" class="b p" id="bsd2" disabled><i data-lucide="send"></i>Kirim</button>
    </div>
    <div id="bmc" hidden>
      <div class="fl"><label for="f_bcl">Link saluran</label><div class="row"><input id="f_bcl" placeholder="https://whatsapp.com/channel/..." autocomplete="off" autocapitalize="off" spellcheck="false"><button type="button" class="b sm" data-paste="bcl"><i data-lucide="clipboard-paste"></i>Tempel</button></div></div>
      <label class="drop" id="bad" for="baf" style="margin-top:0"><div class="big-ic"><i data-lucide="music"></i></div><strong>Seret &amp; lepas MP3 di sini,<br>atau <u>pilih file</u></strong>
      <div class="tags"><span class="tag"><i data-lucide="headphones"></i>MP3 · M4A · OGG · WAV</span><span class="tag"><i data-lucide="hard-drive"></i>Maks. ${BOT.audioMB} MB</span></div></label>
      <input type="file" id="baf" hidden accept="audio/*,.mp3,.m4a,.ogg,.opus,.wav">
      <div id="bal"></div>
      <label class="tg" style="margin-bottom:8px!important"><span class="sw"><input type="checkbox" id="bpt"><span></span></span><span class="g1"><b>Kirim sebagai voice note</b><p class="hint">Kalau mati, tampil sebagai audio biasa.</p></span></label>
      <button type="button" class="b p" id="bsd3" disabled><i data-lucide="send"></i>Kirim ke saluran</button>
    </div>
  </div>
  <div class="sec">Riwayat kirim</div>
  <div id="blog"><p class="hint">Belum ada yang dikirim.</p></div>
  <div class="sheet" id="bsh" hidden></div>
  </section>`;
  ic();
  const alive=()=>id===kreq;
  const PKEY='nx-bot-pack';
  let pack={};try{pack=JSON.parse(localStorage.getItem(PKEY)||'{}')||{}}catch{}
  const packParams=()=>{const o={};if(pack.p)o.pack=pack.p;if(pack.a)o.author=pack.a;return o};
  const bn=$('#bn'),pill=$('#bst'),bpo=$('#bpo'),braw=$('#braw'),btx=$('#btx'),bpv=$('#bpv'),bfl=$('#bfl'),bsd2=$('#bsd2');

  const setPill=(s,txt)=>{pill.className='pill'+(s===true?' on':s===false?' off':s==='wait'?' wait':'');$('span',pill).textContent=txt;pill.title=txt};
  const showRaw=(lbl,o)=>{
    const v=o.j!=null?JSON.stringify(o.j,null,2):String(o.tx||'').slice(0,2000);
    braw.innerHTML=v?`<details class="dt raw"><summary>Respons terakhir · ${esc(lbl)} (HTTP ${esc(o.status)})</summary><pre>${esc(v)}</pre></details>`:'';
  };
  const needNum=()=>{
    if(num)return true;
    bn.classList.add('er');bn.focus();toast('Isi & simpan nomor bot dulu');return false;
  };
  const log=(ok,title,msg)=>{
    const box=$('#blog');if(!box)return;
    if(box.querySelector('p.hint'))box.innerHTML='';
    const d=document.createElement('div');d.className='li lg '+(ok?'ok':'bad');
    d.innerHTML=`<i data-lucide="${ok?'check':'triangle-alert'}"></i><div class="g1"><b>${esc(title)}</b><p>${esc(hm(':'))} · +${esc(num)} · ${esc(msg)}</p></div>`;
    box.prepend(d);ic();
  };

  /* nomor */
  const saveNum=()=>{
    const n=normNum(bn.value);bn.value=n;
    if(n.length<9||n.length>15){bn.classList.add('er');toast('Nomor tidak valid');return}
    bn.classList.remove('er');
    if(n!==num){num=n;bpo.innerHTML='';braw.innerHTML='';}
    try{localStorage.setItem(BKEY,n)}catch{}
    toast('Nomor bot disimpan');check();
  };
  $('#bsv').onclick=saveNum;
  bn.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();saveNum()}};
  bn.oninput=()=>bn.classList.remove('er');

  /* status */
  async function check(quiet){
    if(!num){setPill(null,'Nomor belum diisi');return null}
    if(!quiet)setPill('wait','Memeriksa...');
    try{
      const o=await bget(BOT.status,{number:num},30000);
      if(!alive())return null;
      conn=o.j?botConn(o.j):null;
      if(!quiet||conn)showRaw('status',o);
      const m=bmsg(o.j);
      if(conn===true)setPill(true,'Terhubung');
      else if(conn===false)setPill(false,'Belum terhubung');
      else setPill(o.ok?null:false,m||(o.ok?'Status tidak diketahui':'HTTP '+o.status));
      return conn;
    }catch(e){if(alive())setPill(false,'Gagal cek status');return null}
  }
  $('#bck').onclick=async()=>{if(!needNum())return;const b=$('#bck');b.disabled=true;await check();b.disabled=false;if(conn)toast('Bot terhubung')};

  /* pairing */
  let pollRun=0;
  async function poll(){
    const my=++pollRun;
    for(let i=0;i<BOT.pollMax;i++){
      await new Promise(r=>setTimeout(r,BOT.pollEvery));
      if(!alive()||my!==pollRun)return;
      const c=await check(true);
      if(!alive()||my!==pollRun)return;
      if(c===true){
        const w=$('#bwt');if(w)w.innerHTML='<i data-lucide="check"></i>Terhubung! Sekarang kamu bisa kirim stiker.';
        if(w)w.style.color='var(--ok)';ic();toast('Bot terhubung');return;
      }
    }
    const w=$('#bwt');if(w&&alive()){w.textContent='Belum terhubung. Minta kode baru kalau kodenya kedaluwarsa.'}
  }
  $('#bpr').onclick=async()=>{
    if(!needNum())return;
    const b=$('#bpr'),old=b.innerHTML;b.disabled=true;b.innerHTML=SP+' Meminta kode...';ic();
    bpo.innerHTML='';
    try{
      const o=await bget(BOT.pair,{number:num},90000);
      if(!alive())return;
      showRaw('pairing',o);
      const code=o.j&&pairCode(o.j),m=bmsg(o.j);
      if(code){
        const ch=code.replace('-','').split('');
        bpo.innerHTML=`<div class="pco"><p class="hint" style="text-align:center">Kode pairing untuk <b>+${esc(num)}</b></p>
        <div class="code">${ch.map((c,i)=>(i===4?'<em>–</em>':'')+`<span style="--i:${i}">${esc(c)}</span>`).join('')}</div>
        <button type="button" class="b sm" data-a="cp" data-u="${esc(code)}"><i data-lucide="copy"></i>Salin kode</button>
        <div class="hint" style="margin-top:14px">Cara menautkan:<ol><li>Buka WhatsApp di HP nomor bot.</li><li>Ketuk <b>⋮ / Setelan → Perangkat tertaut → Tautkan perangkat</b>.</li><li>Pilih <b>Tautkan dengan nomor telepon saja</b>.</li><li>Masukkan kode di atas.</li></ol></div>
        <div class="wt" id="bwt">${SP}Menunggu terhubung...</div></div>`;
        ic();poll();
      }else{
        const c=o.j?botConn(o.j):null;
        bpo.innerHTML=`<div class="${o.ok?'pco':'err'}" style="${o.ok?'':'margin-top:14px'}"><span class="g1">${esc(m||(o.ok?'Kode pairing tidak ada di respons. Cek detail respons di bawah.':'Gagal meminta kode (HTTP '+o.status+')'))}</span></div>`;
        if(c===true||/sudah|already|connected|terhubung/i.test(m))check();
      }
    }catch(e){if(alive())bpo.innerHTML=`<div class="err"><i data-lucide="triangle-alert"></i><span class="g1">${esc(e.message)}</span></div>`;ic()}
    finally{if(alive()){b.disabled=false;b.innerHTML=old;ic()}}
  };

  /* mode */
  const setMode=m=>{
    mode=m;$$('#bmode button').forEach(x=>x.classList.toggle('on',x.dataset.m===m));
    $('#bmt').hidden=m!=='teks';$('#bmf').hidden=m!=='file';$('#bmc').hidden=m!=='ch';
    $('#bpd').hidden=m==='ch';
    $('#bttl').textContent=m==='ch'?'Kirim MP3 ke saluran':'Kirim stiker';
  };
  $$('#bmode button').forEach(b=>b.onclick=()=>setMode(b.dataset.m));
  setMode(mode);

  /* pack & author */
  const bpk=$('#bpk'),bau=$('#bau');bpk.value=pack.p||'';bau.value=pack.a||'';
  bpk.oninput=bau.oninput=()=>{pack={p:bpk.value.trim(),a:bau.value.trim()};try{localStorage.setItem(PKEY,JSON.stringify(pack))}catch{}};

  /* stiker teks */
  const bt1=$('#bt1'),bt2=$('#bt2');
  const typeNow=()=>($('#bty')||{}).value||BOT.types[0][0];
  const syncType=()=>{
    const two=typeNow()==='drakememe';
    $('.brat').hidden=two;$('#bone').hidden=two;$('#bdk').hidden=!two;$('#btwo').hidden=!two;
  };
  const textParams=()=>{
    const els=typeNow()==='drakememe'?[bt1,bt2]:[btx];
    els.forEach(x=>x.classList.remove('er'));
    const bad=els.find(x=>!x.value.trim());
    if(bad){bad.classList.add('er');toast('Tulis teksnya dulu');bad.focus();return null}
    return els.length>1?{text1:bt1.value.trim(),text2:bt2.value.trim()}:{text:btx.value.trim()};
  };
  const fit=()=>{
    $('#bd1').textContent=bt1.value||bt1.placeholder;$('#bd2').textContent=bt2.value||bt2.placeholder;
    const v=btx.value||btx.placeholder;bpv.textContent=v;
    const n=Math.max(1,v.length);
    bpv.style.fontSize=Math.max(13,Math.min(62,Math.floor(200/Math.sqrt(n)*1.1)))+'px';
    $('#bcn').textContent=btx.value.length+'/'+BOT.maxText;
  };
  btx.oninput=bt1.oninput=bt2.oninput=fit;fit();
  if($('#bty'))$('#bty').onchange=syncType;
  syncType();
  $('#bsd1').onclick=async()=>{
    if(!needNum())return;
    const type=typeNow(),tp=textParams();if(!tp)return;
    const text=Object.values(tp).join(' / ');
    const b=$('#bsd1'),old=b.innerHTML;b.disabled=true;b.innerHTML=SP+' Mengirim...';ic();
    try{
      const o=await bget(BOT.send,{session:num,type,...tp,...packParams()},TIMEOUT);
      if(!alive())return;
      const r=bjudge(o);showRaw('kirim',o);
      log(r.ok,'Stiker '+type+' · “'+(text.length>40?text.slice(0,40)+'…':text)+'”',r.msg);
      toast(r.ok?'Stiker terkirim ke WhatsApp':r.msg);
      if(r.ok){btx.value=bt1.value=bt2.value='';fit()}
    }catch(e){if(alive()){log(false,'Stiker '+type,e.message);toast(e.message)}}
    finally{if(alive()){b.disabled=false;b.innerHTML=old;ic()}}
  };
  $('#bsd1d').onclick=async()=>{
    const type=typeNow(),tp=textParams();if(!tp)return;
    const b=$('#bsd1d'),old=b.innerHTML;b.disabled=true;b.innerHTML=SP+' Membuat stiker...';ic();
    try{
      const o=await bget(BOT.make+'/'+type,{...tp,...packParams(),format:'json'},TIMEOUT);
      if(!alive())return;
      save(webpOf(o),'stiker-'+type+'-'+Date.now()+'.webp');
      toast('Stiker diunduh');
    }catch(e){if(alive())toast(e.message)}
    finally{if(alive()){b.disabled=false;b.innerHTML=old;ic()}}
  };

  /* ===== file + editor (crop / potong durasi / PNG) ===== */
  const ASPECTS=[['none','Asli'],['free','Bebas'],['1','1:1'],['4/5','4:5'],['16/9','16:9'],['9/16','9:16']];
  const ratioOf=k=>{if(!k||k==='none'||k==='free')return null;const [a,b]=String(k).split('/').map(Number);return b?a/b:a};
  const kindOf=type=>type.startsWith('video/')?'video':type==='image/gif'?'gif':'image';
  const defEd=f=>({rect:null,aspect:'none',start:0,end:f.dur?Math.min(f.dur,BOT.maxSec):null,music:true,png:f.kind==='image'&&f.type!=='image/png',shape:''});
  const sec1=n=>(Math.round(n*10)/10).toFixed(1)+'s';
  const chipsOf=f=>{
    const e=f.ed,o=[];
    if(f.kind==='video'&&f.dur&&(e.start>0.05||(e.end!=null&&e.end<Math.min(f.dur,BOT.maxSec)-0.15)))o.push('✂ '+sec1(e.start)+' – '+sec1(e.end));
    if(e.rect)o.push('Crop '+(ASPECTS.find(a=>a[0]===e.aspect)||['', 'bebas'])[1]);
    if(f.kind==='image'&&e.png&&f.type!=='image/png')o.push((f.type.split('/')[1]||'img').toUpperCase().replace('JPEG','JPG')+' → PNG');
    if(e.shape)o.push(e.shape==='circle'?'Lingkaran':'Rounded');
    if(f.kind==='video')o.push(f.out&&f.sound===false&&e.music?'🔇 Video tanpa suara':e.music?'🔊 Musik':'🔇 Tanpa suara');
    if(f.out)o.push((f.shrunk?'✓ Dikompres · ':'✓ Siap kirim · ')+fsz(f.out.size));
    return o;
  };
  const metaOf=f=>fsz(f.file.size)+' · '+(f.kind==='video'?'video'+(f.dur?' '+sec1(f.dur):''):f.kind==='gif'?'gif':'gambar')
    +(f.kind==='video'&&!f.out&&f.dur>BOT.maxSec?` · otomatis ${BOT.maxSec}s pertama`:'');
  const thumbOf=f=>{
    const u=f.ou||f.u,isV=f.kind==='video';
    const dur=isV?(f.out&&f.ed.end!=null?f.ed.end-f.ed.start:f.dur):0;
    return `<div class="tw">${isV?`<video class="thm" src="${u}${f.ou?'':'#t=0.1'}" muted playsinline preload="metadata"></video>`:`<img class="thm" src="${u}" alt="">`}${isV&&dur?`<em>${esc(sec1(Math.min(dur,BOT.maxSec)))}</em>`:''}</div>`;
  };
  const rowF=f=>{
    const c=chipsOf(f);
    return `<div class="li bq" id="bq${f.id}">${thumbOf(f)}<div class="g1"><b title="${esc(f.file.name)}">${esc(f.file.name)}</b><p class="bqs">${esc(metaOf(f))}</p></div><div class="bqa">${f.kind==='gif'?'':`<button type="button" class="b sm" data-be="${f.id}" aria-label="Edit"><i data-lucide="crop"></i><span>Edit</span></button>`}<button type="button" class="b sm" data-bd="${f.id}" aria-label="Unduh .webp" title="Unduh .webp"><i data-lucide="download"></i></button><button type="button" class="b sm" data-bx="${f.id}" aria-label="Hapus"><i data-lucide="x"></i></button></div>${c.length?`<div class="chg">${c.map(x=>`<span${x[0]==='✓'?' class="ok"':''}>${esc(x)}</span>`).join('')}</div>`:''}<div class="prog"><i></i></div></div>`;
  };
  const freeF=f=>{URL.revokeObjectURL(f.u);if(f.ou)URL.revokeObjectURL(f.ou)};
  const syncBtn=()=>{
    const n=files.filter(f=>f.st!=='ok').length;
    bsd2.disabled=busy||!n;
    bsd2.innerHTML=busy?SP+(busy==='dl'?' Membuat stiker...':' Mengirim...'):`<i data-lucide="send"></i>Kirim ${n>1?n+' stiker':'stiker'}`;ic();
  };
  const renderF=()=>{bfl.innerHTML=files.map(rowF).join('');ic();syncBtn()};
  const loadMeta=f=>{
    if(f.kind==='video'){
      const v=document.createElement('video');v.preload='metadata';v.muted=true;
      v.onloadedmetadata=()=>{f.dur=isFinite(v.duration)?v.duration:0;f.w=v.videoWidth;f.h=v.videoHeight;if(f.ed.end==null&&f.dur)f.ed.end=Math.min(f.dur,BOT.maxSec);if(alive()&&!busy)renderF()};
      v.src=f.u;
    }else{const i=new Image();i.onload=()=>{f.w=i.naturalWidth;f.h=i.naturalHeight};i.src=f.u}
  };
  const addFiles=list=>{
    if(busy)return;
    files=files.filter(f=>{if(f.st==='ok'){freeF(f);return false}return true});
    let skip=0;
    [...list].forEach(file=>{
      const type=file.type||'';
      if(!/^(image|video)\//.test(type)){skip++;return}
      if(file.size>BOT.maxMB*1048576){toast(file.name+' melebihi '+BOT.maxMB+' MB');skip++;return}
      const f={id:++fid,file,type,kind:kindOf(type),u:URL.createObjectURL(file),st:'',dur:0,w:0,h:0};
      f.ed=defEd(f);files.push(f);loadMeta(f);
    });
    if(skip&&skip===list.length)toast('File tidak didukung');
    renderF();
    const last=files[files.length-1];
    if(list.length===1&&last&&last.file===list[0]&&last.kind!=='gif')openEd(last);
  };
  $('#bf').onchange=e=>{addFiles([...e.target.files]);e.target.value=''};
  const dz=$('#bdz');
  ['dragenter','dragover'].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.add('ov')}));
  ['dragleave','drop'].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.remove('ov')}));
  dz.addEventListener('drop',e=>addFiles([...e.dataTransfer.files]));
  bfl.onclick=e=>{
    if(busy)return;
    const be=e.target.closest('[data-be]');
    if(be){const f=files.find(x=>x.id==be.dataset.be);if(f)openEd(f);return}
    const bd=e.target.closest('[data-bd]');
    if(bd){const f=files.find(x=>x.id==bd.dataset.bd);if(f)makeWebp(f);return}
    const b=e.target.closest('[data-bx]');if(!b)return;
    const i=files.findIndex(f=>f.id==b.dataset.bx);if(i<0)return;
    freeF(files[i]);files.splice(i,1);renderF();
  };

  /* ----- editor (bottom sheet) ----- */
  const sh=$('#bsh');
  /* sheet dipindah ke <body>: #view punya animasi transform yang bikin position:fixed
     ikut konten (bukan layar) → editor kepotong / geser di desktop & tablet */
  document.body.appendChild(sh);
  const closeEd=()=>{const v=$('#ev',sh);if(v)v.pause();sh.hidden=true;sh.innerHTML='';document.body.style.overflow=''};
  sh.addEventListener('click',e=>{if(e.target.closest('[data-x]'))closeEd()});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&!sh.hidden)closeEd()});
  addEventListener('hashchange',()=>{document.body.style.overflow=''},{once:true});

  function openEd(f,draft){
    const isV=f.kind==='video',isImg=f.kind==='image';
    const d=draft||JSON.parse(JSON.stringify(f.ed));
    if(isV&&d.end==null&&f.dur)d.end=Math.min(f.dur,BOT.maxSec);
    sh.innerHTML=`<div class="sbg" data-x></div><div class="spn" role="dialog" aria-label="Edit stiker">
      <div class="shd"><div class="ib"><i data-lucide="crop"></i></div><div class="g1"><b>Edit stiker</b><p>${esc(f.file.name)}</p></div><button type="button" class="b sm" data-x aria-label="Tutup"><i data-lucide="x"></i></button></div>
      <div class="edg"><div class="stage"><div class="cw" id="ecw">${isV?`<video id="ev" src="${f.u}" playsinline preload="auto"></video>`:`<img id="ei" src="${f.u}" alt="">`}<div class="cbox" id="ecb" hidden><i data-h="nw"></i><i data-h="ne"></i><i data-h="sw"></i><i data-h="se"></i></div></div><div class="rnd" id="ernd" hidden><b id="ernt">Memproses...</b><div class="prog"><i id="ernp"></i></div><p>Jangan tutup halaman ini</p></div></div>
      <div class="ectl"><label>Crop ${isV||f.kind==='gif'?'video':'foto'}</label>
      <div class="ach" id="eas">${ASPECTS.map(([k,l])=>`<button type="button" data-ar="${k}">${l}</button>`).join('')}</div>
      ${isV?`<label>Potong durasi <span class="opt">(maks ${BOT.maxSec} detik)</span></label>
      <div class="row" style="gap:10px;align-items:center"><button type="button" class="b sm" id="epl" aria-label="Putar"><i data-lucide="play"></i></button>
        <div class="g1"><div class="trim" id="etr"><div class="trk"><b id="esel"></b><s id="eph"></s></div><input type="range" id="ets" step="0.1" min="0" aria-label="Mulai"><input type="range" id="ete" step="0.1" min="0" aria-label="Selesai"></div></div></div>
      <div class="ti"><span>Mulai <b id="et1">0.0s</b></span><span>Durasi <b id="etd">-</b></span><span>Selesai <b id="et2">-</b></span></div>
      <label class="tg"><span class="sw"><input type="checkbox" id="emu"${d.music?' checked':''}><span></span></span><span class="g1"><b>Stiker musik</b><p class="hint">Kalau videonya ada suara, dikirim jadi stiker bersuara. Matikan untuk stiker tanpa suara.</p></span></label>`:''}
      ${isImg?`<label style="margin-top:14px">Bentuk</label>
      <div class="seg seg3" id="esh"><button type="button" data-sh="">Normal</button><button type="button" data-sh="circle">Lingkaran</button><button type="button" data-sh="rounded">Rounded</button></div>
      <label class="tg"${f.type==='image/png'?' style="opacity:.6"':''}><span class="sw"><input type="checkbox" id="epn"${d.png||f.type==='image/png'?' checked':''}${f.type==='image/png'?' disabled':''}><span></span></span><span class="g1"><b>Ubah ke PNG</b><p class="hint">${f.type==='image/png'?'File ini sudah PNG.':'JPG/WEBP dikonversi jadi PNG sebelum dikirim, kualitas tetap tajam.'}</p></span></label>`:''}
      </div></div>
      <div class="efoot"><button type="button" class="b" id="erst" style="flex:1"><i data-lucide="refresh-cw"></i>Reset</button><button type="button" class="b k" id="eok" style="flex:2"><i data-lucide="check"></i>Simpan</button></div>
    </div>`;
    sh.hidden=false;document.body.style.overflow='hidden';ic();

    const cw=$('#ecw',sh),cb=$('#ecb',sh),media=$(isV?'#ev':'#ei',sh);
    let rendering=false;
    const W=()=>f.w||media.naturalWidth||media.videoWidth||1,H=()=>f.h||media.naturalHeight||media.videoHeight||1;
    const draw=()=>{
      $$('#eas button',sh).forEach(b=>b.classList.toggle('on',b.dataset.ar===d.aspect));
      cb.hidden=!d.rect;
      if(d.rect)Object.assign(cb.style,{left:d.rect.x*100+'%',top:d.rect.y*100+'%',width:d.rect.w*100+'%',height:d.rect.h*100+'%'});
      cb.className='cbox'+(isImg&&d.shape&&d.aspect==='1'?' '+d.shape:'');
      $$('#esh button',sh).forEach(b=>b.classList.toggle('on',b.dataset.sh===d.shape));
    };
    const setAspect=k=>{
      d.aspect=k;const a=ratioOf(k);
      if(k==='none')d.rect=null;
      else if(!a)d.rect=d.rect||{x:.1,y:.1,w:.8,h:.8};
      else{
        let w=1,h=W()/(a*H());
        if(h>1){h=1;w=a*H()/W()}
        w*=.9;h*=.9;d.rect={x:(1-w)/2,y:(1-h)/2,w,h};
      }
      draw();
    };
    $('#eas',sh).onclick=e=>{const b=e.target.closest('[data-ar]');if(!b||rendering)return;if(d.shape&&b.dataset.ar!=='1')d.shape='';setAspect(b.dataset.ar)};
    const esh=$('#esh',sh);
    if(esh)esh.onclick=e=>{const b=e.target.closest('[data-sh]');if(!b)return;d.shape=b.dataset.sh;if(d.shape&&d.aspect!=='1')setAspect('1');draw()};

    /* drag & resize crop */
    let drag=null;const MIN=.08,cl=(n,a,b)=>Math.min(b,Math.max(a,n));
    cb.onpointerdown=ev=>{
      if(!d.rect||rendering)return;ev.preventDefault();
      const R=cw.getBoundingClientRect();
      drag={h:ev.target.dataset.h||'',s:{...d.rect},R,p:{x:(ev.clientX-R.left)/R.width,y:(ev.clientY-R.top)/R.height}};
      try{cb.setPointerCapture(ev.pointerId)}catch{}
    };
    cb.onpointermove=ev=>{
      if(!drag)return;
      const {R,s,h,p}=drag,px=(ev.clientX-R.left)/R.width,py=(ev.clientY-R.top)/R.height,r=d.rect;
      if(!h){r.x=cl(s.x+px-p.x,0,1-r.w);r.y=cl(s.y+py-p.y,0,1-r.h)}
      else{
        const L=h.includes('w'),T=h.includes('n');
        const ax=L?s.x+s.w:s.x,ay=T?s.y+s.h:s.y,maxW=L?ax:1-ax,maxH=T?ay:1-ay;
        let w=Math.abs(px-ax),hh=Math.abs(py-ay);
        const a=ratioOf(d.aspect);
        if(a){
          const k=R.width/(a*R.height);
          if(hh/k>w)w=hh/k;hh=w*k;
          if(w>maxW){w=maxW;hh=w*k}if(hh>maxH){hh=maxH;w=hh/k}
          if(w<MIN){w=MIN;hh=w*k}
        }else{w=cl(w,MIN,maxW);hh=cl(hh,MIN,maxH)}
        r.w=w;r.h=hh;r.x=L?ax-w:ax;r.y=T?ay-hh:ay;
      }
      draw();
    };
    cb.onpointerup=cb.onpointercancel=()=>{drag=null};

    /* potong durasi */
    if(isV){
      const ts=$('#ets',sh),te=$('#ete',sh),pl=$('#epl',sh),mn=BOT.minSec;
      const ui=()=>{
        const D=f.dur||media.duration||0;if(!D)return;
        $('#esel',sh).style.left=d.start/D*100+'%';$('#esel',sh).style.width=(d.end-d.start)/D*100+'%';
        $('#et1',sh).textContent=sec1(d.start);$('#et2',sh).textContent=sec1(d.end);$('#etd',sh).textContent=sec1(d.end-d.start);
        ts.style.zIndex=d.start>D*.85?3:'';
      };
      const setup=()=>{
        const D=f.dur=f.dur||(isFinite(media.duration)?media.duration:0);
        if(!f.w){f.w=media.videoWidth;f.h=media.videoHeight}
        if(!D){$('#etr',sh).style.opacity=.4;return}
        if(d.end==null)d.end=Math.min(D,BOT.maxSec);
        ts.max=te.max=D.toFixed(1);ts.value=d.start;te.value=d.end;
        media.currentTime=d.start;ui();
      };
      const setT=w=>{
        const D=f.dur;let s=+ts.value,e=+te.value;
        if(e-s<mn){if(w==='s')s=Math.max(0,e-mn);else e=Math.min(D,s+mn)}
        if(e-s>BOT.maxSec){if(w==='s')e=s+BOT.maxSec;else s=e-BOT.maxSec}
        s=cl(s,0,D);e=cl(e,0,D);ts.value=s;te.value=e;d.start=s;d.end=e;
        media.pause();media.currentTime=w==='e'?e:s;ui();
      };
      ts.oninput=()=>{if(!rendering)setT('s')};te.oninput=()=>{if(!rendering)setT('e')};
      if(media.readyState>=1)setup();else media.onloadedmetadata=setup;
      const icon=n=>{pl.innerHTML=`<i data-lucide="${n}"></i>`;ic()};
      pl.onclick=()=>{
        if(rendering)return;
        if(media.paused){if(media.currentTime<d.start||media.currentTime>=d.end-.05)media.currentTime=d.start;media.play().catch(()=>{})}
        else media.pause();
      };
      media.onplay=()=>icon('pause');media.onpause=()=>icon('play');
      media.ontimeupdate=()=>{
        const D=f.dur;if(!D)return;
        if(!rendering&&media.currentTime>=d.end-.05&&!media.paused)media.currentTime=d.start;
        $('#eph',sh).style.left=media.currentTime/D*100+'%';
      };
      $('#emu',sh).onchange=e=>{d.music=e.target.checked};
    }
    const pn=$('#epn',sh);if(pn&&!pn.disabled)pn.onchange=e=>{d.png=e.target.checked};

    const ready=()=>draw();
    if(isV?media.readyState>=1:media.complete)ready();else media.addEventListener(isV?'loadedmetadata':'load',ready,{once:true});
    draw();
    $('#erst',sh).onclick=()=>{if(rendering)return;media.pause&&media.pause();openEd(f,defEd(f))};
    $('#eok',sh).onclick=async()=>{
      if(rendering)return;
      if(d.rect){for(const k of ['x','y','w','h'])d.rect[k]=Math.round(d.rect[k]*1e4)/1e4}
      const ok=$('#eok',sh),rst=$('#erst',sh),ov=$('#ernd',sh);
      const busyUI=on=>{rendering=on;ok.disabled=rst.disabled=on;$$('[data-x]',sh).forEach(x=>x.style.pointerEvents=on?'none':'');ov.hidden=!on;if(on){ok.innerHTML=SP+' Memproses...';ic()}};
      try{
        if(isV&&vidNeeds(f,d)){
          busyUI(true);
          media.pause();
          let lp=-1;
          const r=await cutVideo(f,d,p=>{const n=Math.round(p*100);if(n===lp)return;lp=n;$('#ernt',sh).textContent='Memproses video '+n+'%';$('#ernp',sh).style.width=n+'%'});
          if(!alive())return;
          if(f.ou)URL.revokeObjectURL(f.ou);
          f.out=r.file;f.sound=r.sound;f.ou=URL.createObjectURL(r.file);
        }else if(isImg&&imgNeeds(f,d)){
          busyUI(true);$('#ernt',sh).textContent='Membuat PNG...';
          f.out=await toPng(f,d);
          if(f.ou)URL.revokeObjectURL(f.ou);f.ou=URL.createObjectURL(f.out);
        }else{f.out=null;f.sound=null;if(f.ou){URL.revokeObjectURL(f.ou);f.ou=null}}
        f.ed=d;closeEd();renderF();
        toast(f.out?'Selesai: '+fsz(f.out.size)+(isV?(f.sound?' · bersuara':' · tanpa suara'):' · PNG'):'Edit disimpan');
      }catch(e){
        if(!alive())return;
        toast(e.message);openEd(f,d);
      }
    };
  }

  /* ----- proses di browser: PNG (crop + bentuk) & video (potong + crop) ----- */
  async function toPng(f,e){
    e=e||f.ed;
    const img=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(new Error('Gagal membaca gambar'));i.src=f.u});
    const W=img.naturalWidth,H=img.naturalHeight,r=e.rect||{x:0,y:0,w:1,h:1};
    const sw=Math.max(1,Math.round(r.w*W)),shh=Math.max(1,Math.round(r.h*H));
    const sc=Math.min(1,BOT.maxPx/Math.max(sw,shh));
    const c=document.createElement('canvas');c.width=Math.max(1,Math.round(sw*sc));c.height=Math.max(1,Math.round(shh*sc));
    const ctx=c.getContext('2d');ctx.imageSmoothingQuality='high';
    if(e.shape){
      const w=c.width,h=c.height;ctx.beginPath();
      if(e.shape==='circle')ctx.ellipse(w/2,h/2,w/2,h/2,0,0,Math.PI*2);
      else{const rr=Math.min(w,h)*.125;ctx.moveTo(rr,0);ctx.arcTo(w,0,w,h,rr);ctx.arcTo(w,h,0,h,rr);ctx.arcTo(0,h,0,0,rr);ctx.arcTo(0,0,w,0,rr);ctx.closePath()}
      ctx.clip();
    }
    ctx.drawImage(img,Math.round(r.x*W),Math.round(r.y*H),sw,shh,0,0,c.width,c.height);
    const blob=await new Promise(ok=>c.toBlob(ok,'image/png'));
    if(!blob)throw new Error('Konversi PNG gagal');
    return new File([blob],f.file.name.replace(/\.[^.]+$/,'')+'.png',{type:'image/png'});
  }
  const imgNeeds=(f,e)=>!!(e.rect||e.shape||(e.png&&f.type!=='image/png'));
  const vidNeeds=(f,e)=>!!(e.rect||e.start>0.05||!e.music||(f.dur&&e.end!=null&&e.end<Math.min(f.dur,BOT.maxSec)-0.05));

  /* ===== potong + crop video di browser =====
     - pakai elemen <video> khusus proses (terpisah dari preview) supaya audio & decoding tidak rebutan
     - gambar digambar tepat tiap frame baru (requestVideoFrameCallback) → hasil tidak patah-patah
     - canvas.captureStream(0) + requestFrame: 1 frame video = 1 frame rekaman
     - cuma 1 MediaRecorder (dulu 2 encoder jalan bareng → CPU berat → frame drop) */
  const wait=(el,ev,ms)=>new Promise(ok=>{let t;const h=()=>{clearTimeout(t);el.removeEventListener(ev,h);ok(true)};t=setTimeout(()=>{el.removeEventListener(ev,h);ok(false)},ms);el.addEventListener(ev,h)});
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  async function hasAudio(v){
    if(typeof v.mozHasAudio==='boolean')return v.mozHasAudio;
    if(v.audioTracks&&typeof v.audioTracks.length==='number')return v.audioTracks.length>0;
    if(typeof v.webkitAudioDecodedByteCount==='number'){
      if(v.webkitAudioDecodedByteCount>0)return true;
      try{await v.play();await sleep(350);v.pause()}catch{return null}
      return v.webkitAudioDecodedByteCount>0;
    }
    return null;
  }
  /* ===== WebCodecs: encode per frame pakai waktu video (bukan jam) → mulus walau HP lemah ===== */
  const WEBM=(()=>{
    const te=new TextEncoder();
    const cat=a=>{let n=0;a.forEach(x=>n+=x.length);const o=new Uint8Array(n);let p=0;a.forEach(x=>{o.set(x,p);p+=x.length});return o};
    const vint=n=>{for(let l=1;l<=8;l++){if(n<2**(7*l)-1){const b=new Uint8Array(l);let x=n;for(let i=l-1;i>=0;i--){b[i]=x%256;x=Math.floor(x/256)}b[0]|=1<<(8-l);return b}}throw new Error('size')};
    const uint=n=>{const a=[];do{a.unshift(n%256);n=Math.floor(n/256)}while(n>0);return new Uint8Array(a)};
    const f64=n=>{const b=new Uint8Array(8);new DataView(b.buffer).setFloat64(0,n);return b};
    const idb=id=>{const a=[];while(id>0){a.unshift(id%256);id=Math.floor(id/256)}return new Uint8Array(a)};
    const el=(id,d)=>{d=Array.isArray(d)?cat(d):typeof d==='string'?te.encode(d):typeof d==='number'?uint(d):d;return cat([idb(id),vint(d.length),d])};
    const block=(tr,rel,key,data)=>{const h=new Uint8Array(4);h[0]=0x80|tr;new DataView(h.buffer).setInt16(1,rel);h[3]=key?0x80:0;return el(0xA3,[h,data])};
    const opusHead=(ch,pre)=>{const b=new Uint8Array(19);b.set(te.encode('OpusHead'));const v=new DataView(b.buffer);b[8]=1;b[9]=ch;v.setUint16(10,pre,true);v.setUint32(12,48000,true);v.setUint16(16,0,true);b[18]=0;return b};
    return ({w,h,dur,video,audio})=>{
      const tracks=[el(0xAE,[el(0xD7,1),el(0x73C5,1),el(0x83,1),el(0x86,'V_VP8'),el(0xE0,[el(0xB0,w),el(0xBA,h)])])];
      if(audio)tracks.push(el(0xAE,[el(0xD7,2),el(0x73C5,2),el(0x83,2),el(0x86,'A_OPUS'),el(0x56AA,6500000),el(0x56BB,80000000),el(0x63A2,opusHead(audio.ch,312)),el(0xE1,[el(0xB5,f64(48000)),el(0x9F,audio.ch)])]));
      const pk=video.map(x=>({tr:1,ms:Math.round(x.ts/1000),key:x.key,data:x.data}));
      if(audio)audio.chunks.forEach(x=>pk.push({tr:2,ms:Math.round(x.ts/1000),key:true,data:x.data}));
      pk.sort((a,b)=>a.ms-b.ms||a.tr-b.tr);
      const clusters=[];let cur=null;
      pk.forEach(x=>{
        if(!cur||(x.tr===1&&x.key&&cur.b.length)||x.ms-cur.t>30000){cur={t:x.ms,b:[]};clusters.push(cur)}
        cur.b.push(block(x.tr,x.ms-cur.t,x.key,x.data));
      });
      const seg=[el(0x1549A966,[el(0x2AD7B1,1000000),el(0x4D80,'FRUYX'),el(0x5741,'FRUYX'),el(0x4489,f64(dur))]),el(0x1654AE6B,tracks),...clusters.map(c=>el(0x1F43B675,[el(0xE7,c.t),...c.b]))];
      const head=el(0x1A45DFA3,[el(0x4286,1),el(0x42F7,1),el(0x42F2,4),el(0x42F3,8),el(0x4282,'webm'),el(0x4287,2),el(0x4285,2)]);
      return new Blob([head,el(0x18538067,seg)],{type:'video/webm'});
    };
  })();
  const wcOK=()=>typeof VideoEncoder!=='undefined'&&typeof VideoFrame!=='undefined';
  async function cutVideoWC(f,d,onp,o={}){
    const v=document.createElement('video');
    v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';v.muted=true;v.loop=false;
    Object.assign(v.style,{position:'fixed',left:'0',top:'0',width:'4px',height:'4px',opacity:'0.01',pointerEvents:'none',zIndex:'-1'});
    v.src=f.u;document.body.appendChild(v);
    let venc=null,stop=true;
    try{
      if(v.readyState<2&&!(await wait(v,'loadeddata',15000)))throw new Error('Video gagal dimuat');
      const W=v.videoWidth||f.w,H=v.videoHeight||f.h;if(!W||!H)throw new Error('Ukuran video kosong');
      const D=f.dur||v.duration||0,start=d.start||0;
      const end=Math.min(D||1e9,d.end!=null?d.end:Math.min(D||BOT.maxSec,BOT.maxSec)),len=Math.max(BOT.minSec,end-start);
      const r=d.rect||{x:0,y:0,w:1,h:1},sx=r.x*W,sy=r.y*H,sw=r.w*W,sh2=r.h*H;
      const sc=Math.min(1,(o.px||BOT.vidPx)/Math.max(sw,sh2));
      const c=document.createElement('canvas');
      c.width=Math.max(2,Math.round(sw*sc/2)*2);c.height=Math.max(2,Math.round(sh2*sc/2)*2);
      const ctx=c.getContext('2d',{alpha:false});ctx.imageSmoothingQuality='high';
      const vbps=o.vbps||Math.round(Math.min(4e6,Math.max(1.5e6,c.width*c.height*30*.15)));
      const vcfg={codec:'vp8',width:c.width,height:c.height,bitrate:vbps,framerate:30};
      if(!(await VideoEncoder.isConfigSupported(vcfg)).supported)throw new Error('VP8 tidak didukung');

      /* audio: decode langsung dari file, potong, encode Opus */
      let audio=null;
      if(d.music&&typeof AudioEncoder!=='undefined'&&typeof AudioData!=='undefined'){
        let ab=null;
        try{const OAC=window.OfflineAudioContext||window.webkitOfflineAudioContext;ab=await new OAC(1,1,48000).decodeAudioData(await f.file.arrayBuffer())}catch{ab=null}
        if(ab&&ab.length){
          const ch=Math.min(2,ab.numberOfChannels),s0=Math.max(0,Math.round(start*48000)),e0=Math.min(ab.length,Math.round(end*48000));
          let peak=0;for(let k=0;k<ch;k++){const a=ab.getChannelData(k);for(let i=s0;i<e0;i+=8){const x=Math.abs(a[i]);if(x>peak)peak=x}}
          const acfg={codec:'opus',sampleRate:48000,numberOfChannels:ch,bitrate:o.abps||128000};
          if(peak>0.002&&e0>s0&&(await AudioEncoder.isConfigSupported(acfg)).supported){
            const chunks=[];let aerr=null;
            const aenc=new AudioEncoder({output:k=>{const b=new Uint8Array(k.byteLength);k.copyTo(b);chunks.push({ts:k.timestamp,data:b})},error:e=>{aerr=e}});
            aenc.configure(acfg);
            const N=e0-s0,step=4800;
            for(let i=0;i<N;i+=step){
              const n=Math.min(step,N-i),buf=new Float32Array(n*ch);
              for(let k=0;k<ch;k++)buf.set(ab.getChannelData(k).subarray(s0+i,s0+i+n),k*n);
              const ad=new AudioData({format:'f32-planar',sampleRate:48000,numberOfFrames:n,numberOfChannels:ch,timestamp:Math.round(i/48000*1e6),data:buf});
              aenc.encode(ad);ad.close();
            }
            await aenc.flush();aenc.close();
            if(!aerr&&chunks.length)audio={ch,chunks};
          }
        }
      }

      /* video */
      const vout=[];let verr=null;
      venc=new VideoEncoder({output:k=>{const b=new Uint8Array(k.byteLength);k.copyTo(b);vout.push({ts:k.timestamp,key:k.type==='key',data:b})},error:e=>{verr=e}});
      venc.configure(vcfg);
      let lastTs=-1,lastKey=-1e9,lastMt=-1,count=0,dtMin=1;
      const encAt=mt=>{
        const ts=Math.max(0,Math.round((mt-start)*1e6));
        if(count&&ts-lastTs<31000)return;           // batas ±30 fps
        try{ctx.drawImage(v,sx,sy,sw,sh2,0,0,c.width,c.height)}catch{return}
        const fr=new VideoFrame(c,{timestamp:ts}),key=ts-lastKey>=1e6;
        venc.encode(fr,{keyFrame:key});fr.close();
        if(key)lastKey=ts;lastTs=ts;count++;
      };
      v.pause();v.currentTime=start;await wait(v,'seeked',6000);
      if(v.readyState<2)await wait(v,'loadeddata',3000);
      encAt(start);lastMt=v.currentTime;v.playbackRate=.75; // sedikit lambat = hampir tidak ada frame terlewat

      let finish;stop=false;
      const finished=new Promise(ok=>{finish=()=>{if(!stop){stop=true;ok()}}});
      const rvfc=typeof v.requestVideoFrameCallback==='function';
      let waiting=false,stall=0;
      const step=mt=>{
        if(stop)return;
        if(mt>=end-0.001||v.ended){finish();return}
        if(mt>lastMt){
          const dt=mt-lastMt;
          if(dt>0.004&&dt<dtMin)dtMin=dt;
          /* ada frame terlewat → perlambat pemutaran (timestamp tetap pakai waktu video, jadi hasil tidak ikut lambat) */
          if(count>1&&dt>dtMin*1.5&&v.playbackRate>0.25)v.playbackRate=Math.max(0.25,v.playbackRate/2);
          encAt(mt);lastMt=mt;stall=0;
          onp(Math.min(1,(mt-start)/len)*.95);
        }
        if(!waiting&&venc.encodeQueueSize>4){
          waiting=true;v.pause();
          (async()=>{while(!stop&&venc.encodeQueueSize>1)await sleep(15);waiting=false;if(!stop)v.play().catch(()=>{})})();
        }
      };
      if(rvfc){const cb=(n,m)=>{step(m&&m.mediaTime!=null?m.mediaTime:v.currentTime);if(!stop)v.requestVideoFrameCallback(cb)};v.requestVideoFrameCallback(cb)}
      else{v.playbackRate=.5;const raf=()=>{if(stop)return;step(v.currentTime);requestAnimationFrame(raf)};requestAnimationFrame(raf)}
      v.addEventListener('ended',finish,{once:true});
      const guard=setInterval(()=>{if(!waiting&&!v.paused&&++stall>60)finish()},250); // macet >15 dtk
      await v.play();
      await finished;clearInterval(guard);v.pause();
      await venc.flush();
      if(verr)throw verr;
      if(!vout.length)throw new Error('Tidak ada frame');
      onp(1);
      const blob=WEBM({w:c.width,h:c.height,dur:len*1000,video:vout,audio});
      return{file:new File([blob],f.file.name.replace(/\.[^.]+$/,'')+'-edit.webm',{type:'video/webm'}),sound:!!audio};
    }finally{
      stop=true;
      try{if(venc&&venc.state!=='closed')venc.close()}catch{}
      try{v.pause()}catch{}
      v.removeAttribute('src');try{v.load()}catch{}v.remove();
    }
  }
  async function cutVideo(f,d,onp,o={}){
    if(wcOK()){
      try{return await cutVideoWC(f,d,onp,o)}
      catch(e){console.warn('WebCodecs gagal, pakai MediaRecorder:',e)}
    }
    return cutVideoMR(f,d,onp,o);
  }
  async function cutVideoMR(f,d,onp,o={}){
    if(typeof MediaRecorder==='undefined'||!HTMLCanvasElement.prototype.captureStream)
      throw new Error('Browser ini belum bisa potong/crop video. Pakai Chrome terbaru.');
    /* AudioContext dibuat paling awal (masih dalam klik user) */
    let actx=null;
    if(d.music){const AC=window.AudioContext||window.webkitAudioContext;if(AC){try{actx=new AC();actx.resume().catch(()=>{})}catch{actx=null}}}

    const v=document.createElement('video');
    v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';v.muted=false;v.loop=false;
    Object.assign(v.style,{position:'fixed',left:'0',top:'0',width:'4px',height:'4px',opacity:'0.01',pointerEvents:'none',zIndex:'-1'});
    v.src=f.u;document.body.appendChild(v);
    let vs=null,aTracks=[],stopAll=()=>{};
    try{
      if(v.readyState<2&&!(await wait(v,'loadeddata',15000)))throw new Error('Video gagal dimuat, coba lagi.');
      const W=v.videoWidth||f.w,H=v.videoHeight||f.h;
      if(!W||!H)throw new Error('Video belum siap, coba lagi.');
      const D=f.dur||v.duration||0,start=d.start||0;
      const end=d.end!=null?d.end:Math.min(D||BOT.maxSec,BOT.maxSec),len=Math.max(BOT.minSec,end-start);

      /* audio → hanya ke perekam (tidak keluar speaker) */
      let src=null,dst=null;
      if(actx){
        try{src=actx.createMediaElementSource(v);dst=actx.createMediaStreamDestination();src.connect(dst);aTracks=dst.stream.getAudioTracks()}
        catch{aTracks=[]}
      }
      let sound=false;
      if(aTracks.length){const h=await hasAudio(v);sound=h!==false}

      /* kanvas tujuan */
      const r=d.rect||{x:0,y:0,w:1,h:1},sx=r.x*W,sy=r.y*H,sw=r.w*W,sh2=r.h*H;
      const sc=Math.min(1,(o.px||BOT.vidPx)/Math.max(sw,sh2));
      const c=document.createElement('canvas');
      c.width=Math.max(2,Math.round(sw*sc/2)*2);c.height=Math.max(2,Math.round(sh2*sc/2)*2);
      const ctx=c.getContext('2d',{alpha:false});
      ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
      const draw=()=>{try{ctx.drawImage(v,sx,sy,sw,sh2,0,0,c.width,c.height)}catch{}};

      vs=c.captureStream(0);
      let vt=vs.getVideoTracks()[0];
      const manual=!!(vt&&typeof vt.requestFrame==='function');
      if(!manual){vs.getTracks().forEach(t=>t.stop());vs=c.captureStream(30);vt=vs.getVideoTracks()[0]}
      const push=()=>{draw();if(manual)try{vt.requestFrame()}catch{}};

      /* ke titik mulai, tunggu sampai frame siap */
      v.pause();v.currentTime=start;
      await wait(v,'seeked',5000);
      if(v.readyState<3)await wait(v,'canplay',3000);
      push();

      /* putar (kalau diblokir autoplay → ulang tanpa suara) */
      try{await v.play()}
      catch(e){
        v.muted=true;sound=false;
        try{await v.play()}catch(e2){throw new Error('Video tidak bisa diputar untuk diproses ('+e2.message+')')}
      }

      /* satu perekam saja */
      const tracks=sound?[vt,...aTracks]:[vt];
      const pick=l=>l.find(m=>MediaRecorder.isTypeSupported(m))||'';
      const mime=pick(sound?['video/webm;codecs=vp8,opus','video/webm;codecs=vp9,opus','video/webm','video/mp4']:['video/webm;codecs=vp8','video/webm;codecs=vp9','video/webm','video/mp4']);
      const vbps=o.vbps||Math.round(Math.min(4e6,Math.max(1.5e6,c.width*c.height*30*.15)));
      const rec=new MediaRecorder(new MediaStream(tracks),{...(mime?{mimeType:mime}:{}),videoBitsPerSecond:vbps,...(sound?{audioBitsPerSecond:o.abps||128000}:{})});
      const chunks=[];
      rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
      const done=new Promise(ok=>{rec.onstop=ok});
      rec.start(1000);
      push();

      let stop=false,finish,lastT=-1,lastDraw=0;
      const finished=new Promise(ok=>{finish=()=>{if(!stop){stop=true;ok()}}});
      stopAll=()=>{stop=true;try{if(rec.state!=='inactive')rec.stop()}catch{}};
      const guard=setTimeout(finish,(len+15)*1000);
      const frame=t=>{
        if(stop)return;
        if(t>=end-0.01||v.ended){finish();return}
        push();lastT=t;lastDraw=performance.now();
        onp(Math.min(1,Math.max(0,(t-start)/len)));
      };
      const rvfc=typeof v.requestVideoFrameCallback==='function';
      if(rvfc){const cb=(now,m)=>{frame(m&&m.mediaTime!=null?m.mediaTime:v.currentTime);if(!stop)v.requestVideoFrameCallback(cb)};v.requestVideoFrameCallback(cb)}
      /* cadangan kalau rVFC tidak ada / tidak jalan */
      const raf=()=>{
        if(stop)return;
        const t=v.currentTime;
        if(t!==lastT&&(!rvfc||performance.now()-lastDraw>120))frame(t);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
      v.addEventListener('ended',finish,{once:true});
      v.addEventListener('timeupdate',()=>{if(v.currentTime>=end-0.01)finish()});

      await finished;clearTimeout(guard);
      v.pause();onp(1);
      if(rec.state!=='inactive'){try{rec.requestData()}catch{}rec.stop()}
      await done;

      const type=(rec.mimeType||mime||'video/webm').split(';')[0]||'video/webm';
      const blob=new Blob(chunks,{type});
      if(!blob.size)throw new Error('Hasil rekam kosong, coba lagi.');
      const ext=/mp4/.test(type)?'mp4':'webm';
      return{file:new File([blob],f.file.name.replace(/\.[^.]+$/,'')+'-edit.'+ext,{type}),sound};
    }finally{
      stopAll();
      try{v.pause()}catch{}
      if(vs)vs.getTracks().forEach(t=>t.stop());
      aTracks.forEach(t=>t.stop());
      if(actx)actx.close().catch(()=>{});
      v.removeAttribute('src');try{v.load()}catch{}v.remove();
    }
  }

  /* kompres video supaya kecil (dipakai otomatis kalau upload asli tidak sampai ke server) */
  async function shrinkVideo(f,onp){
    const d={...f.ed};
    const D=f.dur||0,start=d.start||0;
    const end=d.end!=null?d.end:Math.min(D||BOT.maxSec,BOT.maxSec);
    d.end=end;
    const len=Math.max(BOT.minSec,end-start),abps=64000;
    const vbps=Math.round(Math.min(1.2e6,Math.max(2e5,BOT.shrinkMB*1048576*8*.85/len-abps)));
    const r=await cutVideo(f,d,onp,{px:480,vbps,abps});
    if(f.ou)URL.revokeObjectURL(f.ou);
    f.out=r.file;f.sound=r.sound;f.ou=URL.createObjectURL(r.file);f.shrunk=true;
    return r.file;
  }

  /* hanya session + pack/author (parameter bawaan server). Semua edit sudah jadi di file. */
  async function prepare(f){
    const p={session:num,type:'file',...packParams()};
    if(f.kind==='image'&&!f.out&&imgNeeds(f,f.ed))f.out=await toPng(f);
    return{file:f.out||f.file,p};
  }
  const setRow=(f,p,cls,txt)=>{
    const r=$('#bq'+f.id);if(!r)return;
    const pr=$('.prog',r),bar=$('.prog i',r),s=$('.bqs',r);
    pr.className='prog'+(p<0?' ind':cls?' '+cls:'');
    if(p>=0&&!cls)bar.style.width=Math.round(p*100)+'%';else bar.style.width='';
    if(txt!=null){s.textContent=txt;s.className='bqs'+(cls?' '+cls:'')}
  };
  bsd2.onclick=async()=>{
    if(!needNum()||busy)return;
    const q=files.filter(f=>f.st!=='ok');if(!q.length)return;
    busy=true;syncBtn();
    for(const f of q){
      if(!alive())return;
      try{
        setRow(f,-1,'',f.kind==='image'&&(f.ed.rect||f.ed.png)?'Menyiapkan PNG...':'Menyiapkan...');
        const {file,p}=await prepare(f);
        const up=(fl,tag)=>{setRow(f,0,'',tag+'Mengunggah... 0%');return bpost(p,fl,x=>{if(x<0)setRow(f,-1,'',tag+'Mengunggah...');else setRow(f,x,'',x>=1?tag+'Memproses stiker...':tag+'Mengunggah... '+Math.round(x*100)+'% · '+fsz(fl.size))})};
        let o=await up(file,'');
        if(!alive())return;
        let r=bjudge(o);
        /* video tidak sampai ke server (kebesaran untuk backend) -> kompres di browser lalu kirim ulang sekali */
        if(!r.ok&&f.kind==='video'&&!f.shrunk&&fileLost(o,r)){
          let lp=-1;
          setRow(f,-1,'','File tidak sampai ke server, mengompres video...');
          const small=await shrinkVideo(f,x=>{const n=Math.round(x*100);if(n!==lp){lp=n;setRow(f,x,'','Mengompres video '+n+'%')}});
          if(!alive())return;
          o=await up(small,'[kompres '+fsz(small.size)+'] ');
          if(!alive())return;
          r=bjudge(o);
        }
        if(!r.ok&&fileLost(o,r))r.msg=(o.status===413?'File terlalu besar untuk server API (413). ':'File tidak sampai ke server bot. ')+'Cek batas upload di API backend (nginx client_max_body_size / PHP upload_max_filesize).';
        showRaw('kirim',{...o,j:r.j});
        f.st=r.ok?'ok':'err';
        const extra=r.ok&&r.j?(r.j.music?' · 🔊 musik':r.j.note?' · '+r.j.note:''):'';
        setRow(f,1,r.ok?'ok':'bad',r.ok?'Terkirim ✓'+extra:r.msg);
        log(r.ok,'Stiker dari '+f.file.name,r.msg+extra);
      }catch(e){if(!alive())return;f.st='err';setRow(f,1,'bad',e.message);log(false,'Stiker dari '+f.file.name,e.message)}
    }
    busy=false;syncBtn();
    const ok=q.filter(f=>f.st==='ok').length;
    toast(ok===q.length?'Semua stiker terkirim':ok+' dari '+q.length+' terkirim');
  };

  /* unduh stiker .webp dari file (tanpa nomor bot) */
  async function makeWebp(f){
    busy='dl';syncBtn();
    try{
      setRow(f,-1,'','Menyiapkan...');
      const {file}=await prepare(f);
      const url=API+BOT.make+'?'+new URLSearchParams({format:'json',...packParams()});
      const up=fl=>{
        const fd=new FormData();fd.append(BOT.field,fl,fl.name);
        return xpost(url,fd,x=>setRow(f,x<1?x:-1,'',x<1?'Mengunggah... '+Math.round(x*100)+'%':'Membuat stiker...'))
          .catch(e=>{if(e.net)return{ok:false,status:0,net:true,tx:''};throw e});
      };
      let o=await up(file);
      if(!alive())return;
      const r=bjudge(o);
      if(!r.ok&&f.kind==='video'&&!f.shrunk&&fileLost(o,r)){
        const small=await shrinkVideo(f,x=>setRow(f,x,'','Mengompres video '+Math.round(x*100)+'%'));
        if(!alive())return;
        o=await up(small);
        if(!alive())return;
      }
      if(o.net)throw new Error('File tidak sampai ke server. Coba lagi.');
      save(webpOf(o),f.file.name.replace(/\.[^.]+$/,'')+'.webp');
      setRow(f,1,'ok','Stiker .webp diunduh ✓');
    }catch(e){if(alive()){setRow(f,1,'bad',e.message);toast(e.message)}}
    finally{busy=false;if(alive())syncBtn()}
  }

  /* ===== MP3 ke saluran ===== */
  const CKEY='nx-bot-ch',bcl=$('#f_bcl'),bal=$('#bal'),bsd3=$('#bsd3'),bad=$('#bad');
  const AROW={id:'mp3'};
  let audio=null,aurl='',chBusy=false;
  try{bcl.value=localStorage.getItem(CKEY)||''}catch{}
  bcl.oninput=()=>bcl.classList.remove('er');
  const clearAudio=()=>{
    if(chBusy)return;
    if(aurl)URL.revokeObjectURL(aurl);
    audio=null;aurl='';bal.innerHTML='';bsd3.disabled=true;
  };
  const setAudio=file=>{
    if(chBusy||!file)return;
    if(!/^audio\//.test(file.type)&&!/\.(mp3|m4a|aac|ogg|opus|wav|flac)$/i.test(file.name)){toast('Pilih file audio (MP3)');return}
    if(file.size>BOT.audioMB*1048576){toast('Audio melebihi '+BOT.audioMB+' MB');return}
    clearAudio();
    audio=file;aurl=URL.createObjectURL(file);
    bal.innerHTML=`<div class="li bq" id="bqmp3"><div class="ib"><i data-lucide="music"></i></div><div class="g1"><b title="${esc(file.name)}">${esc(file.name)}</b><p class="bqs">${esc(fsz(file.size))}</p></div><div class="bqa"><button type="button" class="b sm" id="bax" aria-label="Hapus"><i data-lucide="x"></i></button></div><audio controls preload="metadata" src="${aurl}"></audio><div class="prog"><i></i></div></div>`;
    $('#bax').onclick=clearAudio;bsd3.disabled=false;ic();
  };
  $('#baf').onchange=e=>{setAudio(e.target.files[0]);e.target.value=''};
  ['dragenter','dragover'].forEach(ev=>bad.addEventListener(ev,e=>{e.preventDefault();bad.classList.add('ov')}));
  ['dragleave','drop'].forEach(ev=>bad.addEventListener(ev,e=>{e.preventDefault();bad.classList.remove('ov')}));
  bad.addEventListener('drop',e=>setAudio(e.dataTransfer.files[0]));
  bsd3.onclick=async()=>{
    if(!needNum()||chBusy||!audio)return;
    const ch=bcl.value.trim();
    if(!/whatsapp\.com\/channel\/[\w-]+|^\d+@newsletter$|^[\w-]{10,}$/i.test(ch)){bcl.classList.add('er');bcl.focus();toast('Isi link saluran yang benar');return}
    try{localStorage.setItem(CKEY,ch)}catch{}
    const name=audio.name,old=bsd3.innerHTML;
    const fd=new FormData();
    fd.append('session',num);fd.append('channel',ch);
    if($('#bpt').checked)fd.append('ptt','1');
    fd.append(BOT.field,audio,name);
    chBusy=true;bsd3.disabled=true;bsd3.innerHTML=SP+' Mengirim...';ic();
    setRow(AROW,0,'','Mengunggah... 0%');
    let sent=false,msg='';
    try{
      /* langsung ke API (POST), tidak lewat CORS proxy publik */
      const o=await xpost(API+BOT.channel,fd,x=>setRow(AROW,x<1?x:-1,'',x<1?'Mengunggah... '+Math.round(x*100)+'%':'Mengonversi & mengirim ke saluran...'));
      if(!alive())return;
      const r=bjudge(o);showRaw('saluran',{...o,j:r.j});
      sent=r.ok&&!!r.j;
      if(sent){
        const cn=bfs(r.j,['name']);
        msg='Terkirim ke '+(typeof cn==='string'?cn:'saluran')+(bfs(r.j,['confirmed'])===false?' (belum dikonfirmasi WhatsApp, cek salurannya)':'');
      }else msg=r.ok?'Respons server kosong, cek salurannya':r.msg;
    }catch(e){
      msg=e.net?'Koneksi putus. Cek salurannya dulu sebelum kirim ulang.':e.message;
    }
    if(!alive())return;
    chBusy=false;bsd3.innerHTML=old;bsd3.disabled=!audio;ic();
    setRow(AROW,1,sent?'ok':'bad',msg);
    log(sent,'MP3 ke saluran · '+name,msg);
    toast(msg);
  };

  if(num)check();else setPill(null,'Nomor belum diisi');
}

/* ===== JADWAL SHOLAT =====
   API: /jadwalsholat/provinsi · /kabkota?provinsi= · /jadwal?provinsi=&kabkota=&bulan=&tahun= */
const SKEY='nx-sholat';
const WAKTU=[['imsak','Imsak'],['subuh','Subuh'],['terbit','Terbit'],['dhuha','Dhuha'],['dzuhur','Dzuhur'],['ashar','Ashar'],['maghrib','Maghrib'],['isya','Isya']];
const WAJIB=['subuh','dzuhur','ashar','maghrib','isya'];
const BLN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const JS_CACHE={};
async function jsGet(path){
  if(JS_CACHE[path])return JS_CACHE[path];
  const j=await kget('/jadwalsholat/'+path,60000);
  JS_CACHE[path]=j;return j;
}
const jsList=j=>Array.isArray(j.data)?j.data:Array.isArray(j.result)?j.result:listOf(j);
const toMin=s=>{const m=String(s||'').match(/(\d{1,2})[:.](\d{2})/);return m?(+m[1])*60+(+m[2]):null};
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());

function sholat(t){
  const id=kreq,now=new Date();
  let sv={};try{sv=JSON.parse(localStorage.getItem(SKEY)||'{}')||{}}catch{}
  view.innerHTML=`<section class="pn">${head(t)}
  <form id="sfm" class="sgrid">
    <div class="fl wide"><label for="spv">Provinsi</label><select id="spv"><option value="">Memuat provinsi...</option></select></div>
    <div class="fl wide"><label for="skb">Kabupaten / Kota</label><select id="skb" disabled><option value="">Pilih provinsi dulu</option></select></div>
    <div class="fl"><label for="sbl">Bulan</label><select id="sbl">${BLN.map((b,i)=>`<option value="${i+1}"${i===now.getMonth()?' selected':''}>${b}</option>`).join('')}</select></div>
    <div class="fl"><label for="sth">Tahun</label><input id="sth" inputmode="numeric" maxlength="4" value="${now.getFullYear()}" autocomplete="off"></div>
    <button class="b p wide" id="sgo" style="grid-column:1/-1;margin-top:0"><i data-lucide="calendar"></i>Tampilkan jadwal</button>
  </form>
  <div id="sout"></div></section>`;
  ic();
  const alive=()=>id===kreq;
  const spv=$('#spv'),skb=$('#skb'),sbl=$('#sbl'),sth=$('#sth'),out=$('#sout');
  let tick=null;
  const opts=(arr,sel,ph)=>`<option value="">${ph}</option>`+arr.map(x=>`<option${x===sel?' selected':''}>${esc(x)}</option>`).join('');

  async function loadKab(prov,sel){
    skb.disabled=true;skb.innerHTML='<option value="">Memuat...</option>';
    if(!prov){skb.innerHTML='<option value="">Pilih provinsi dulu</option>';return false}
    try{
      const l=jsList(await jsGet('kabkota?provinsi='+encodeURIComponent(prov)));
      if(!alive())return false;
      skb.innerHTML=opts(l,sel,'Pilih kabupaten / kota');skb.disabled=false;
      return !!(sel&&l.includes(sel));
    }catch(e){if(alive()){skb.innerHTML='<option value="">Gagal memuat</option>';toast(e.message)}return false}
  }
  spv.onchange=()=>{spv.classList.remove('er');loadKab(spv.value)};
  skb.onchange=()=>skb.classList.remove('er');

  function render(d){
    const list=(d.jadwal||[]).filter(x=>x&&typeof x==='object');
    const bl=+(d.bulan||sbl.value),th=+(d.tahun||sth.value);
    const isNow=bl===now.getMonth()+1&&th===now.getFullYear();
    const todayKey=ymd(new Date());
    const rowKey=r=>r.tanggal_lengkap||(th+'-'+pad(bl)+'-'+pad(r.tanggal));
    const today=isNow?list.find(r=>rowKey(r)===todayKey):null;
    const loc=esc(d.kabkota||skb.value)+', '+esc(d.provinsi||spv.value);
    let top='';
    if(today){
      const copy=`Jadwal sholat ${d.kabkota||skb.value} — ${today.hari||''}, ${today.tanggal} ${BLN[bl-1]} ${th}\n`+WAKTU.map(([k,l])=>l+': '+(today[k]||'-')).join('\n');
      top=`<div class="today"><div class="tdh"><div><div class="loc"><i data-lucide="map-pin"></i>${loc}</div><p>${esc(today.hari||'')}, ${esc(today.tanggal)} ${esc(BLN[bl-1])} ${esc(th)}</p></div><div class="nxt"><span id="snl">Menuju ...</span><b id="snc">--:--:--</b><em id="snt"></em></div></div>
      <div class="wk" id="swk">${WAKTU.map(([k,l])=>`<div data-w="${k}"><span>${l}</span><b>${esc(today[k]||'-')}</b></div>`).join('')}</div>
      <div class="row" style="margin-top:12px;flex-wrap:wrap"><button type="button" class="b sm" data-a="cp" data-u="${esc(copy)}"><i data-lucide="copy"></i>Salin jadwal hari ini</button><span class="hint">Hitung mundur pakai jam perangkat.</span></div></div>`;
    }
    const tbl=`<div class="sec">${esc(d.bulan_nama||BLN[bl-1])} ${esc(th)} · ${loc}</div>
    <div class="jtw"><table class="jt"><thead><tr><th>Tanggal</th>${WAKTU.map(([,l])=>`<th>${l}</th>`).join('')}</tr></thead><tbody>
    ${list.map(r=>{const k=rowKey(r),cls=[k===todayKey?'td':'',/jum/i.test(r.hari||'')?'fr':''].filter(Boolean).join(' ');
      return `<tr${cls?` class="${cls}"`:''}${k===todayKey?' id="strow"':''}><td><b>${esc(r.tanggal)} ${esc((BLN[bl-1]||'').slice(0,3))}</b><span>${esc(r.hari||'')}</span></td>${WAKTU.map(([w])=>`<td>${esc(r[w]||'-')}</td>`).join('')}</tr>`}).join('')}
    </tbody></table></div><p class="hint jsh">Geser tabel ke samping untuk lihat semua waktu.</p>`;
    out.innerHTML='<div class="res">'+(list.length?top+tbl:'<div class="err">Jadwal kosong untuk bulan ini.</div>')+'</div>';
    ic();
    if(today)startClock(today,list,rowKey);
  }

  function startClock(today,list,rowKey){
    clearInterval(tick);
    const tm=ymd(new Date(Date.now()+864e5)),tomorrow=list.find(r=>rowKey(r)===tm);
    const up=()=>{
      if(!alive()||!$('#snc')){clearInterval(tick);return}
      const n=new Date(),cur=n.getHours()*60+n.getMinutes()+n.getSeconds()/60;
      let next=null,nextAt=null;
      for(const w of WAJIB){const m=toMin(today[w]);if(m!=null&&m>cur){next=w;nextAt=m;break}}
      if(!next){next='subuh';const m=toMin((tomorrow||today).subuh);nextAt=m!=null?m+1440:null}
      let curW=null;
      for(const [w] of WAKTU){const m=toMin(today[w]);if(m!=null&&m<=cur)curW=w}
      $$('#swk div').forEach(el=>{const m=toMin(today[el.dataset.w]);el.classList.toggle('now',el.dataset.w===next&&nextAt<1440);el.classList.toggle('past',m!=null&&m<=cur&&el.dataset.w!==curW)});
      const lbl=(WAKTU.find(x=>x[0]===next)||[])[1]||next;
      $('#snl').textContent='Menuju '+lbl+(nextAt>=1440?' (besok)':'');
      if(nextAt==null){$('#snc').textContent='--:--:--';return}
      const left=Math.max(0,Math.round((nextAt-cur)*60));
      $('#snc').textContent=pad(Math.floor(left/3600))+':'+pad(Math.floor(left%3600/60))+':'+pad(left%60);
      $('#snt').textContent=(nextAt>=1440?(tomorrow||today).subuh:today[next])+' · sekarang '+(curW?((WAKTU.find(x=>x[0]===curW)||[])[1]):'malam');
    };
    up();tick=setInterval(up,1000);
  }

  async function loadJadwal(){
    const prov=spv.value,kab=skb.value,bl=+sbl.value,th=parseInt(sth.value,10);
    if(!prov){spv.classList.add('er');toast('Pilih provinsi dulu');return}
    if(!kab){skb.classList.add('er');toast('Pilih kabupaten / kota dulu');return}
    if(!(th>=2000&&th<=2100)){sth.classList.add('er');toast('Tahun tidak valid');return}
    sth.classList.remove('er');
    try{localStorage.setItem(SKEY,JSON.stringify({p:prov,k:kab}))}catch{}
    clearInterval(tick);
    const go=$('#sgo');go.disabled=true;go.innerHTML=SP+' Memuat jadwal...';out.innerHTML='<div class="sk"></div>';ic();
    try{
      const j=await jsGet('jadwal?'+new URLSearchParams({provinsi:prov,kabkota:kab,bulan:bl,tahun:th}));
      if(!alive())return;
      const d=j.data&&!Array.isArray(j.data)?j.data:j;
      render(d);
    }catch(e){
      if(!alive())return;
      out.innerHTML=`<div class="err"><i data-lucide="triangle-alert"></i><span class="g1">${esc(e.message)}</span><button type="button" class="b sm" id="srt">Coba lagi</button></div>`;
      $('#srt').onclick=loadJadwal;ic();
    }finally{if(alive()){go.disabled=false;go.innerHTML='<i data-lucide="calendar"></i>Tampilkan jadwal';ic()}}
  }
  $('#sfm').onsubmit=e=>{e.preventDefault();loadJadwal()};

  (async()=>{
    try{
      const l=jsList(await jsGet('provinsi'));
      if(!alive())return;
      spv.innerHTML=opts(l,sv.p,'Pilih provinsi');
      if(sv.p&&l.includes(sv.p)){
        const ok=await loadKab(sv.p,sv.k);
        if(ok&&alive())loadJadwal();
      }
    }catch(e){
      if(!alive())return;
      spv.innerHTML='<option value="">Gagal memuat provinsi</option>';
      out.innerHTML=`<div class="err"><i data-lucide="triangle-alert"></i><span class="g1">${esc(e.message)}</span><button type="button" class="b sm" id="srt">Coba lagi</button></div>`;
      $('#srt').onclick=route;ic();
    }
  })();
}


/* ===== pasar saham (statis dari scrape TradingView) ===== */
const SAHAM={"scrapedAt":"2026-12-11T17:53:21.494Z","source":"id.tradingview.com","config":{"symbols":["IDX:BBCA","IDX:BBRI","IDX:TLKM"],"market":"indonesia","resolution":"1D","bars":10,"newsLang":"id","newsLimit":5},"market":{"name":"indonesia","movers":{"total":888,"rows":[{"symbol":"IDX:GOTO","name":"GOTO","description":"PT GoTo Gojek Tokopedia Tbk","close":25,"change":-3.8461538461538463,"volume":2970599600,"market_cap_basic":27518777000000},{"symbol":"IDX:BUMI","name":"BUMI","description":"PT Bumi Resources Tbk Class A","close":139,"change":-3.4722222222222223,"volume":1632723000,"market_cap_basic":53472298500000},{"symbol":"IDX:BRMS","name":"BRMS","description":"PT Bumi Resources Minerals Tbk Class A","close":268,"change":-6.944444444444445,"volume":1071540200,"market_cap_basic":40833805500000},{"symbol":"IDX:DEWA","name":"DEWA","description":"PT Darma Henwa Tbk","close":262,"change":-4.37956204379562,"volume":514139000,"market_cap_basic":16308791798848},{"symbol":"IDX:ASLI","name":"ASLI","description":"PT Asri Karya Lestari Tbk","close":212,"change":-1.8518518518518516,"volume":419957800,"market_cap_basic":1350000000000}]}},"symbols":[{"symbol":"IDX:BBCA","quote":{"change":-2.0746887966804977,"change_abs":-125,"close":5900,"currency":"IDR","description":"PT Bank Central Asia Tbk","exchange":"IDX","market_cap_basic":40107536500.78125,"name":"BBCA","sector":"Finance","type":"stock","update_mode":"delayed_streaming_600","volume":82010000},"candles":{"symbol":"IDX:BBCA","resolution":"1D","exchange":"IDX","currency":"IDR","description":"PT Bank Central Asia Tbk","isin":"ID1000109507","quote":{"last":5900,"change":-125,"changePercent":-2.07,"volume":82010000,"currency":"IDR"},"barCount":10,"bars":[{"time":"2026-11-30T02:00:00.000Z","open":6000,"high":6150,"low":5900,"close":5950,"volume":398424800},{"time":"2026-12-01T02:00:00.000Z","open":6050,"high":6075,"low":5950,"close":6075,"volume":143138800},{"time":"2026-12-02T02:00:00.000Z","open":6075,"high":6200,"low":6025,"close":6175,"volume":188730100},{"time":"2026-12-03T02:00:00.000Z","open":6175,"high":6200,"low":5925,"close":5950,"volume":237366500},{"time":"2026-12-04T02:00:00.000Z","open":5975,"high":6100,"low":5950,"close":6100,"volume":147757300},{"time":"2026-12-07T02:00:00.000Z","open":6075,"high":6100,"low":5950,"close":6050,"volume":80208700},{"time":"2026-12-08T02:00:00.000Z","open":6050,"high":6075,"low":6000,"close":6050,"volume":75718900},{"time":"2026-12-09T02:00:00.000Z","open":5975,"high":6000,"low":5875,"close":5875,"volume":100114000},{"time":"2026-12-10T02:00:00.000Z","open":5875,"high":6025,"low":5875,"close":6025,"volume":93600300},{"time":"2026-12-11T02:00:00.000Z","open":6000,"high":6000,"low":5875,"close":5900,"volume":82010000}]},"news":[{"id":"kontan:f879c549787ea:0","title":"Alam Sutera (ASRI) Kembangkan Escala 20 Ha, Bidik Pertumbuhan Bisnis Komersial","provider":"kontan","source":"Kontan","published":1796999204,"publishedISO":"2026-12-11T14:26:44.000Z","urgency":2,"relatedSymbols":["IDX:ASRI","IDX:EMTK","IDX:COMPOSITE","IDX:BBYB","IDX:BBCA","IDX:ADRO","IDX:ANTM","FX_IDC:USDIDR","FX:GBPUSD","IDX:BGTG","IDX:BBRI","IDX:TLKM","OANDA:XAUUSD","IDX:ESSA","IDX:GOTO","NASDAQ:AAPL"]},{"id":"kontan:04f52f58787ea:0","title":"INTA Antisipasi Kinerja Turun hingga Akhir 2026, Siapkan Strategi Bisnis pada 2027","provider":"kontan","source":"Kontan","published":1796988189,"publishedISO":"2026-12-11T11:23:09.000Z","urgency":2,"relatedSymbols":["IDX:INTA","IDX:TLKM","IDX:ESSA","IDX:GOTO","NASDAQ:AAPL","IDX:COMPOSITE","IDX:BBYB","IDX:BBCA","IDX:ADRO","IDX:ANTM","FX_IDC:USDIDR","FX:GBPUSD","IDX:BGTG","IDX:BBRI","OANDA:XAUUSD","IDX:EMTK"]},{"id":"kontan:0cac3927987ea:0","title":"Timah (TINS) Perkuat Bisnis Peralatan Tambang, Jajaki Teknologi Alat Tambang Laut","provider":"kontan","source":"Kontan","published":1796984159,"publishedISO":"2026-12-11T10:15:59.000Z","urgency":2,"relatedSymbols":["IDX:TINS","IDX:BBCA","IDX:COMPOSITE","IDX:BGTG","IDX:BBRI","IDX:GOTO","IDX:ESSA","NASDAQ:AAPL","IDX:TLKM","OANDA:XAUUSD","IDX:ADRO","IDX:ANTM","IDX:EMTK","IDX:BBYB","FX:GBPUSD","FX_IDC:USDIDR"]},{"id":"kontan:7f58351a587ea:0","title":"Medco Energi (MEDC) Terapkan Teknologi Pencitraan Optik untuk Pantau Emisi Metana","provider":"kontan","source":"Kontan","published":1796980384,"publishedISO":"2026-12-11T09:13:04.000Z","urgency":2,"relatedSymbols":["IDX:MEDC","IDX:ESSA","IDX:COMPOSITE","IDX:EMTK","IDX:BBYB","FX:GBPUSD","OANDA:XAUUSD","IDX:GOTO","IDX:BGTG","IDX:BBRI","NASDAQ:AAPL","IDX:ANTM","IDX:ADRO","IDX:BBCA"]},{"id":"kontan:6c83f70c787ea:0","title":"Usai IPO, Bumi Atsiri (BUAT) Bidik Penjualan Naik 9,6% Diuntungkan dari Rupiah Loyo","provider":"kontan","source":"Kontan","published":1796979775,"publishedISO":"2026-12-11T09:02:55.000Z","urgency":2,"relatedSymbols":["IDX:BUAT","FX:GBPUSD","IDX:GOTO","IDX:BGTG","IDX:BBRI","NASDAQ:AAPL","IDX:ANTM","IDX:ADRO","FX_IDC:USDIDR","IDX:BBCA","IDX:ESSA","IDX:COMPOSITE","IDX:TLKM","IDX:EMTK","IDX:BBYB","OANDA:XAUUSD"]}]},{"symbol":"IDX:BBRI","quote":{"change":-3.6544850498338874,"change_abs":-110,"close":2900,"currency":"IDR","description":"PT Bank Rakyat Indonesia (Persero) Tbk Class B","exchange":"IDX","market_cap_basic":24693701627.16576,"name":"BBRI","sector":"Finance","type":"stock","update_mode":"delayed_streaming_600","volume":222035800},"candles":{"symbol":"IDX:BBRI","resolution":"1D","exchange":"IDX","currency":"IDR","description":"PT Bank Rakyat Indonesia (Persero) Tbk Class B","isin":"ID1000118201","quote":{"last":2900,"change":-110,"changePercent":-3.65,"volume":222035800,"currency":"IDR"},"barCount":10,"bars":[{"time":"2026-11-30T02:00:00.000Z","open":3110,"high":3130,"low":3070,"close":3070,"volume":352740800},{"time":"2026-12-01T02:00:00.000Z","open":3070,"high":3120,"low":3060,"close":3120,"volume":252398100},{"time":"2026-12-02T02:00:00.000Z","open":3120,"high":3150,"low":3080,"close":3100,"volume":233606100},{"time":"2026-12-03T02:00:00.000Z","open":3110,"high":3110,"low":3030,"close":3070,"volume":186315200},{"time":"2026-12-04T02:00:00.000Z","open":3070,"high":3100,"low":3050,"close":3100,"volume":134723100},{"time":"2026-12-07T02:00:00.000Z","open":3100,"high":3100,"low":3050,"close":3080,"volume":106805900},{"time":"2026-12-08T02:00:00.000Z","open":3080,"high":3080,"low":3010,"close":3020,"volume":142294200},{"time":"2026-12-09T02:00:00.000Z","open":3020,"high":3050,"low":2990,"close":3000,"volume":126066700},{"time":"2026-12-10T02:00:00.000Z","open":3000,"high":3030,"low":2970,"close":3010,"volume":106919500},{"time":"2026-12-11T02:00:00.000Z","open":2980,"high":3000,"low":2900,"close":2900,"volume":222035800}]},"news":[{"id":"kontan:f879c549787ea:0","title":"Alam Sutera (ASRI) Kembangkan Escala 20 Ha, Bidik Pertumbuhan Bisnis Komersial","provider":"kontan","source":"Kontan","published":1796999204,"publishedISO":"2026-12-11T14:26:44.000Z","urgency":2,"relatedSymbols":["IDX:ASRI","IDX:EMTK","IDX:COMPOSITE","IDX:BBYB","IDX:BBCA","IDX:ADRO","IDX:ANTM","FX_IDC:USDIDR","FX:GBPUSD","IDX:BGTG","IDX:BBRI","IDX:TLKM","OANDA:XAUUSD","IDX:ESSA","IDX:GOTO","NASDAQ:AAPL"]},{"id":"kontan:04f52f58787ea:0","title":"INTA Antisipasi Kinerja Turun hingga Akhir 2026, Siapkan Strategi Bisnis pada 2027","provider":"kontan","source":"Kontan","published":1796988189,"publishedISO":"2026-12-11T11:23:09.000Z","urgency":2,"relatedSymbols":["IDX:INTA","IDX:TLKM","IDX:ESSA","IDX:GOTO","NASDAQ:AAPL","IDX:COMPOSITE","IDX:BBYB","IDX:BBCA","IDX:ADRO","IDX:ANTM","FX_IDC:USDIDR","FX:GBPUSD","IDX:BGTG","IDX:BBRI","OANDA:XAUUSD","IDX:EMTK"]},{"id":"kontan:0cac3927987ea:0","title":"Timah (TINS) Perkuat Bisnis Peralatan Tambang, Jajaki Teknologi Alat Tambang Laut","provider":"kontan","source":"Kontan","published":1796984159,"publishedISO":"2026-12-11T10:15:59.000Z","urgency":2,"relatedSymbols":["IDX:TINS","IDX:BBCA","IDX:COMPOSITE","IDX:BGTG","IDX:BBRI","IDX:GOTO","IDX:ESSA","NASDAQ:AAPL","IDX:TLKM","OANDA:XAUUSD","IDX:ADRO","IDX:ANTM","IDX:EMTK","IDX:BBYB","FX:GBPUSD","FX_IDC:USDIDR"]},{"id":"kontan:7f58351a587ea:0","title":"Medco Energi (MEDC) Terapkan Teknologi Pencitraan Optik untuk Pantau Emisi Metana","provider":"kontan","source":"Kontan","published":1796980384,"publishedISO":"2026-12-11T09:13:04.000Z","urgency":2,"relatedSymbols":["IDX:MEDC","IDX:ESSA","IDX:COMPOSITE","IDX:EMTK","IDX:BBYB","FX:GBPUSD","OANDA:XAUUSD","IDX:GOTO","IDX:BGTG","IDX:BBRI","NASDAQ:AAPL","IDX:ANTM","IDX:ADRO","IDX:BBCA"]},{"id":"kontan:6c83f70c787ea:0","title":"Usai IPO, Bumi Atsiri (BUAT) Bidik Penjualan Naik 9,6% Diuntungkan dari Rupiah Loyo","provider":"kontan","source":"Kontan","published":1796979775,"publishedISO":"2026-12-11T09:02:55.000Z","urgency":2,"relatedSymbols":["IDX:BUAT","FX:GBPUSD","IDX:GOTO","IDX:BGTG","IDX:BBRI","NASDAQ:AAPL","IDX:ANTM","IDX:ADRO","FX_IDC:USDIDR","IDX:BBCA","IDX:ESSA","IDX:COMPOSITE","IDX:TLKM","IDX:EMTK","IDX:BBYB","OANDA:XAUUSD"]}]},{"symbol":"IDX:TLKM","quote":{"change":-0.9478672985781991,"change_abs":-20,"close":2090,"currency":"IDR","description":"PT Telkom Indonesia (Persero) Tbk Class B","exchange":"IDX","market_cap_basic":11287149204.48894,"name":"TLKM","sector":"Communications","type":"stock","update_mode":"delayed_streaming_600","volume":63630800},"candles":{"symbol":"IDX:TLKM","resolution":"1D","exchange":"IDX","currency":"IDR","description":"PT Telkom Indonesia (Persero) Tbk Class B","isin":"ID1000129000","quote":{"last":2090,"change":-20,"changePercent":-0.95,"volume":63630800,"currency":"IDR"},"barCount":10,"bars":[{"time":"2026-11-30T02:00:00.000Z","open":2050,"high":2110,"low":2050,"close":2080,"volume":321447700},{"time":"2026-12-01T02:00:00.000Z","open":2090,"high":2170,"low":2080,"close":2160,"volume":176458000},{"time":"2026-12-02T02:00:00.000Z","open":2150,"high":2160,"low":2070,"close":2070,"volume":244996100},{"time":"2026-12-03T02:00:00.000Z","open":2070,"high":2110,"low":2050,"close":2080,"volume":130574300},{"time":"2026-12-04T02:00:00.000Z","open":2090,"high":2120,"low":2080,"close":2120,"volume":104119300},{"time":"2026-12-07T02:00:00.000Z","open":2120,"high":2130,"low":2080,"close":2080,"volume":62511000},{"time":"2026-12-08T02:00:00.000Z","open":2070,"high":2120,"low":2070,"close":2110,"volume":103377800},{"time":"2026-12-09T02:00:00.000Z","open":2110,"high":2140,"low":2070,"close":2090,"volume":108891300},{"time":"2026-12-10T02:00:00.000Z","open":2090,"high":2130,"low":2080,"close":2110,"volume":64054900},{"time":"2026-12-11T02:00:00.000Z","open":2090,"high":2110,"low":2060,"close":2090,"volume":63630800}]},"news":[{"id":"kontan:f879c549787ea:0","title":"Alam Sutera (ASRI) Kembangkan Escala 20 Ha, Bidik Pertumbuhan Bisnis Komersial","provider":"kontan","source":"Kontan","published":1796999204,"publishedISO":"2026-12-11T14:26:44.000Z","urgency":2,"relatedSymbols":["IDX:ASRI","IDX:EMTK","IDX:COMPOSITE","IDX:BBYB","IDX:BBCA","IDX:ADRO","IDX:ANTM","FX_IDC:USDIDR","FX:GBPUSD","IDX:BGTG","IDX:BBRI","IDX:TLKM","OANDA:XAUUSD","IDX:ESSA","IDX:GOTO","NASDAQ:AAPL"]},{"id":"kontan:04f52f58787ea:0","title":"INTA Antisipasi Kinerja Turun hingga Akhir 2026, Siapkan Strategi Bisnis pada 2027","provider":"kontan","source":"Kontan","published":1796988189,"publishedISO":"2026-12-11T11:23:09.000Z","urgency":2,"relatedSymbols":["IDX:INTA","IDX:TLKM","IDX:ESSA","IDX:GOTO","NASDAQ:AAPL","IDX:COMPOSITE","IDX:BBYB","IDX:BBCA","IDX:ADRO","IDX:ANTM","FX_IDC:USDIDR","FX:GBPUSD","IDX:BGTG","IDX:BBRI","OANDA:XAUUSD","IDX:EMTK"]},{"id":"kontan:0cac3927987ea:0","title":"Timah (TINS) Perkuat Bisnis Peralatan Tambang, Jajaki Teknologi Alat Tambang Laut","provider":"kontan","source":"Kontan","published":1796984159,"publishedISO":"2026-12-11T10:15:59.000Z","urgency":2,"relatedSymbols":["IDX:TINS","IDX:BBCA","IDX:COMPOSITE","IDX:BGTG","IDX:BBRI","IDX:GOTO","IDX:ESSA","NASDAQ:AAPL","IDX:TLKM","OANDA:XAUUSD","IDX:ADRO","IDX:ANTM","IDX:EMTK","IDX:BBYB","FX:GBPUSD","FX_IDC:USDIDR"]},{"id":"kontan:6c83f70c787ea:0","title":"Usai IPO, Bumi Atsiri (BUAT) Bidik Penjualan Naik 9,6% Diuntungkan dari Rupiah Loyo","provider":"kontan","source":"Kontan","published":1796979775,"publishedISO":"2026-12-11T09:02:55.000Z","urgency":2,"relatedSymbols":["IDX:BUAT","FX:GBPUSD","IDX:GOTO","IDX:BGTG","IDX:BBRI","NASDAQ:AAPL","IDX:ANTM","IDX:ADRO","FX_IDC:USDIDR","IDX:BBCA","IDX:ESSA","IDX:COMPOSITE","IDX:TLKM","IDX:EMTK","IDX:BBYB","OANDA:XAUUSD"]},{"id":"kontan:2d535238087ea:0","title":"FUTR Bidik Bisnis EBT dan Infrastruktur Hijau, Tambah Dua Kegiatan Usaha","provider":"kontan","source":"Kontan","published":1796973226,"publishedISO":"2026-12-11T07:13:46.000Z","urgency":2,"relatedSymbols":["IDX:FUTR","FX:GBPUSD","IDX:TLKM","IDX:ESSA","OANDA:XAUUSD","IDX:EMTK","IDX:BGTG","IDX:GOTO","IDX:BBCA","IDX:BBYB","IDX:COMPOSITE","FX_IDC:USDIDR","IDX:ANTM","IDX:ADRO","IDX:BBRI","NASDAQ:AAPL"]}]}],"news":{"source":"news-headlines.tradingview.com","error":null,"totalFetched":15}};
function timeAgo(iso){
  const d=new Date(iso);if(!iso||isNaN(d))return '-';
  const s=Math.max(0,Math.floor((Date.now()-d.getTime())/1000));
  if(s<60)return 'baru saja';
  if(s<3600)return Math.floor(s/60)+' menit lalu';
  if(s<86400)return Math.floor(s/3600)+' jam lalu';
  return Math.floor(s/86400)+' hari lalu';
}
function saham(t){
  const D=SAHAM,syms=D.symbols||[];
  let cur=(syms[0]||{}).symbol;
  const tabBtn=(id,label)=>`<button type="button" class="chip${id===cur?' on':''}" data-stab="${esc(id)}">${esc(label)}</button>`;
  view.innerHTML=`<section class="pn">${head(t)}
  <p style="margin-bottom:6px">Data per ${esc(fdate(D.scrapedAt)||'-')} &middot; sumber ${esc(D.source||'-')}</p>
  <div class="chips" id="stabs">${syms.map(s=>tabBtn(s.symbol,(s.quote&&s.quote.name)||s.symbol)).join('')}${tabBtn('_mov','Top Mover')}${tabBtn('_news','Berita')}</div>
  <div id="sout"></div></section>`;
  const out=$('#sout'),tabs=$('#stabs');

  function newsRow(n){
    return `<div class="li"><i data-lucide="book-open"></i><div class="g1"><b>${esc(n.title)}</b><p>${esc(n.source||n.provider||'-')} &middot; ${esc(timeAgo(n.publishedISO))}</p></div></div>`;
  }

  function renderSym(sym){
    const s=syms.find(x=>x.symbol===sym);
    if(!s){out.innerHTML='<div class="err">Data tidak ditemukan.</div>';return}
    const q=s.quote||{},bars=((s.candles||{}).bars)||[],news=s.news||[];
    const up=(+q.change||0)>=0;
    out.innerHTML='<div class="res">'
    +`<div class="head"><div class="g1"><b>${esc(q.name||sym)}</b><span class="vt">${esc(q.sector||q.type||'-')}</span><p>${esc(q.description||sym)}</p></div></div>`
    +`<div class="stats">`
    +`<div class="stat"><b>Rp ${esc(nfmt(q.close))}</b><span>Harga</span></div>`
    +`<div class="stat" style="color:${up?'var(--ok)':'var(--er)'}"><b>${up?'+':''}${(+q.change||0).toFixed(2)}%</b><span>Perubahan</span></div>`
    +`<div class="stat"><b>${esc(cfmt(q.volume))}</b><span>Volume</span></div>`
    +`<div class="stat"><b>${esc(q.currency||'')} ${esc(cfmt(q.market_cap_basic))}</b><span>Kap. Pasar</span></div>`
    +`</div>`
    +`<div class="sec">Histori ${bars.length} Hari Terakhir</div>`
    +`<div class="jtw"><table class="jt"><thead><tr><th>Tanggal</th><th>Open</th><th>High</th><th>Low</th><th>Close</th><th>Volume</th></tr></thead><tbody>`
    +bars.slice().reverse().map(b=>{
      const bup=(+b.close||0)>=(+b.open||0);
      return `<tr><td><b>${esc(fdate(b.time))}</b></td><td>${esc(nfmt(b.open))}</td><td>${esc(nfmt(b.high))}</td><td>${esc(nfmt(b.low))}</td><td style="color:${bup?'var(--ok)':'var(--er)'}">${esc(nfmt(b.close))}</td><td>${esc(cfmt(b.volume))}</td></tr>`;
    }).join('')
    +`</tbody></table></div>`
    +`<div class="sec">Berita terkait ${esc(sym)}</div>`
    +(news.length?news.map(newsRow).join(''):'<div class="err">Tidak ada berita.</div>')
    +'</div>';
    ic();
  }

  function renderMovers(){
    const mv=(D.market&&D.market.movers)||{},rows=mv.rows||[];
    out.innerHTML='<div class="res">'
    +`<div class="sec">Top Mover ${esc((D.market||{}).name||'')} &middot; dari ${esc(nfmt(mv.total))} saham</div>`
    +`<div class="jtw"><table class="jt"><thead><tr><th>Simbol</th><th>Nama</th><th>Close</th><th>Perubahan</th><th>Volume</th><th>Kap. Pasar</th></tr></thead><tbody>`
    +rows.map(r=>{
      const up=(+r.change||0)>=0;
      return `<tr><td><b>${esc(r.symbol)}</b></td><td>${esc(r.description||r.name)}</td><td>${esc(nfmt(r.close))}</td><td style="color:${up?'var(--ok)':'var(--er)'}">${up?'+':''}${(+r.change||0).toFixed(2)}%</td><td>${esc(cfmt(r.volume))}</td><td>${esc(cfmt(r.market_cap_basic))}</td></tr>`;
    }).join('')
    +'</tbody></table></div>'
    +(rows.length?'':'<div class="err">Tidak ada data.</div>')
    +'</div>';
    ic();
  }

  function renderNews(){
    const seen=new Set(),all=[];
    syms.forEach(s=>(s.news||[]).forEach(n=>{if(!seen.has(n.id)){seen.add(n.id);all.push(n)}}));
    all.sort((a,b)=>(b.published||0)-(a.published||0));
    out.innerHTML='<div class="res"><div class="sec">Berita Pasar ('+all.length+')</div>'
    +(all.length?all.map(newsRow).join(''):'<div class="err">Tidak ada berita.</div>')
    +'</div>';
    ic();
  }

  function renderCur(){cur==='_mov'?renderMovers():cur==='_news'?renderNews():renderSym(cur)}
  tabs.onclick=e=>{
    const b=e.target.closest('[data-stab]');if(!b)return;
    cur=b.dataset.stab;$$('.chip',tabs).forEach(c=>c.classList.toggle('on',c===b));renderCur();
  };
  renderCur();
}

/* ===== beranda ===== */
function list(){
  const k=q.toLowerCase();
  const a=T.filter(t=>(cat==='Semua'||t.c===cat)&&(!k||(t.n+' '+t.c).toLowerCase().includes(k)));
  $('#gr').innerHTML=a.map((t,i)=>tcard(t,i)).join('')||'<p>Tidak ditemukan. Coba kata kunci lain.</p>';
  ic();rev();
}
function home(){
  const u=Auth.user();
  const rec=u?(u.recent||[]).map(r=>T.find(t=>t.id===r.id)).filter(Boolean).slice(0,6):[];
  view.innerHTML=`<section class="dash-hero"><div class="dash-kicker"><span class="live-dot"></span> FRUYX DIGITAL TOOLKIT</div><div class="dash-title">TOOLS FOR<br><em>YOUR NEXT MOVE.</em></div><p class="dash-copy">Semua kebutuhan digital dalam satu tempat. Pilih tools yang kamu perlukan dan mulai sekarang.</p>
  <div class="hero-cta">${u?'<a class="b k" href="#/dashboard"><i data-lucide="layout-dashboard"></i>Buka dashboard</a>':'<a class="b k" href="#/daftar"><i data-lucide="user-plus"></i>Buat akun</a><a class="b" href="#/masuk"><i data-lucide="log-in"></i>Masuk</a>'}</div>
  <div class="hero-stats"><div><b>${T.length}</b><span>Tools</span></div><div><b>${CATS.length-1}</b><span>Kategori</span></div></div>
  <div class="dash-sign"><span>DESIGNED &amp; DEVELOPED BY</span><b>FRUYX</b></div><div class="dash-glow" aria-hidden="true">F</div></section>
  ${rec.length?`<div class="dash-section"><div><span class="dash-label">Lanjutkan</span><h2>Terakhir dipakai</h2></div></div><div class="rec">${rec.map(t=>`<a class="rc" data-cat="${esc(t.c)}" href="#/${t.id}"><div class="ib"><i data-lucide="${t.i}"></i></div><div><b>${esc(t.n)}</b><span>${esc(t.c)}</span></div></a>`).join('')}</div>`:''}
  <div class="dash-section"><div><span class="dash-label">Jelajahi</span><h2>Semua tools</h2></div><span class="dash-hint">Ketuk bintang untuk favorit</span></div><div class="sb"><i data-lucide="search"></i><input id="q" placeholder="Cari tools..." value="${esc(q)}"></div><div class="chips">${CATS.map(c=>`<button class="chip${c===cat?' on':''}" data-c="${c}">${c}</button>`).join('')}</div><div class="grid" id="gr"></div>`;
  list();
}

const LOGO=`<img class="logo" alt="FRUYX" src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAUEBAQEAwUEBAQGBQUGCA0ICAcHCBALDAkNExAUExIQEhIUFx0ZFBYcFhISGiMaHB4fISEhFBkkJyQgJh0gISD/2wBDAQUGBggHCA8ICA8gFRIVICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICD/wAARCACAAIADASIAAhEBAxEB/8QAHQAAAQUAAwEAAAAAAAAAAAAABwAEBQYIAgMJAf/EAD0QAAIBAwMDAwIEAwUGBwAAAAECAwQFEQAGEgchMRMiQRRRFTJCYQgjgRZScZGhGGJyscPRJDM0Y7LC4f/EABYBAQEBAAAAAAAAAAAAAAAAAAABAv/EABYRAQEBAAAAAAAAAAAAAAAAAAABEf/aAAwDAQACEQMRAD8A2XpaWlrIWlparm9942nYey7jum8uRTUUfIRqffM57JGv3ZmIA/xz8aDv3Tu7beyrHJet0XentlDH25zN3dv7qKO7t+ygnWZt2fxEdQb9V3CPp/Z6DbVrt5VZK7cbJFPJyGQ4idgETBByQ3bB/bQy+r3f1c3W9zvxt9VX1MkvE1uWoLTTR+k5CtgqOJdFbiebseJI7kzNXsSe8Us09o3JQ11riss831tZJC9HUVXHPqoSoEAD8hyYnDKuWOSNURdl6i9XNyrVT1+778Zw7RPc7dQwLTQ04GS0bhQ8uW7lI1BYKvc/ECOqHVax7PptzDqP9cHkRfQkrHeRywyUwHJDKACwYLjkMFvgnWodNtnWyzbgsGw7luLcAIV5nkSYhePeR5ORjJycgqe5UdwBkwCwWK7zVGydm1Vi2/NJSyKZhcJBcbjOCWVyIAVbHxFIeXdiMfFF22P173pUbWj3FeHiFCpCyi4xj0wMkAiZFUpnHllcdxlho87Q6o2HdM0NBIr225yrySnmZSsw/vROpKuP3B1jLeWx9+0e3qK622lrLvU0hEFyqYolb6lMZ5SRKx5x8eA7gnCgtgtrns2W0JtyRqC7UsdPLXTvbENXwliCcCqtFnmre4/zEyyAry5rniHoPpaE/TnftRUyPt7cFfHV1VNN9J9ScrIsoGRHKpA7sO6uPa4Bx9gWNQLS0tLUC0tLS0C0tLS0C1kn+JbdNovm97bsa7Xj8NsdqjNZX1GTx+pZf5SHjliQucBQTlj8Akawq6mGioZ6yobjDBG0jn7Koyf9Brznvlvr94XW4biuN3At17apudclPEWmiSDmfSHMcUyySIJMkHA8gEaon9v9Q7F06syX6asrrjdbwWagjglMiR0kbmNcciBGzyI7E4JB+OwJEm/OqO5N6zz0lQ34fazLz+ghkZlJB7c2Y5fHwOyj4UaYUtym3V1HspNNHT0wqKempqRCSkEKsAsYz3PbOSe7EknuTr7X7RrJI913OGLjDZZIJZVz+WOd8If82X/PVFXipKmalqKmKIvFThTKwH5ATgE/17f110q7o6ujFWU5BBwQdEralrpF3YNuzlUpdz2MxIx8LM0YkiP9J4lH+eqdV2OqorFRXp4CYJZ5KdyfAkQ/lP8AiP8AkdBc7Z1o6u7XFPFBu6u9NQrxiqCzh1ByPc4JK5z4P31eqW2XTqFDdt12yoS7ELIKKKWSNJoJJwzvA7SKykowYBWAEkbsVYHIERvPZMlFszcdlkgVavalcKqmkLYaSjmCEqB8+2SBx37Yk/fQlsG475te6x3OwXOot9Uh/PC5HIfZh4Yfse2g1wtgqbP0/wBtRiP8O6i10Mk30VQ2VrBDKzGPOT3wRhg2RkjxnR+6UdSaLe9iWKWVkuMHJGjm7Se04ZXB8OpBDD9sjIOsgX3fjNva0bnuNxkuM1XPTXG0Ui1BUwqFTgHYJxROX1ERVe/ckjA73+07njl6gy3fbmbVWzzBnp2A/lVATkVcDtxmjBP7SRuPlgQ2XpagdqblpN02CK40/sl/JPCexikHkEantZC0tLS0C0tLI+40sj7jQUPrHc5rT0X3TWU5ImNGYEx5zIRGP/lrCe4txS7f2HWRR1NPPFeKb8PoCgyTEG/nOp+EBLx/7zljk8DnZ38RFetv6H3WowjEVNJhXHJWP1CEAj5GRrDHWB6qaOzVVyflWVc1bUgkBSYWkUIQB2Cl1lwB286sDXpNRRSXR650kM9NVU1RTLDB60srRyBnSNDgE8DkliqgYye4BtG2N52i9Vl32TT0dRTS7ri/DJq2pxVh+Lf+GCxRhSGBCjkpPhfafkk/wvW71dh3q3zW2rqYL7FV0zz0qB2gRljjJIyDjI+D/wDhQsPSS32dqeDb/RS3WmviqIjLdq+6LMoVXVmaAkySAkDAyqkZ89u9Aco+hu8d29MbTX2Wje27z2tMaeWhr4mpzKUbkjRSMArAjie545BIIJYGT6i9H9z7d6Gy0VTTwSiSdblNDTx+vL9bJMypTwBe7YEjZfsOOcAk9ttY1Xt17ZbdFrW3m61FvRXWUNAiFlkVg8cilgSrIyhgQR3851NGINpxdR+pd2r7JdbAlluj2wilqZbVJTRVrQglIJRkJni0gU47ZOcjwG+qu3F2p1a3LYY4hFFTVrmOMDARG96qP2AbH9Nekw6f3Wsqlq77v+911REnpxPTrDSCMcuRIEaeWwAT8gY7AkEDdctp2O89RNx192zRq1r9CSQQDmYoUjqWnjJGDjBjJ85IX9WqMl7f3RT09NSW68iqENFL69BcKJ+NVbpM8sx57OvIcihI791ZSTk/X7add0337tm/bkvJuyXpfrTVU1KZPrJIipZShOeToY5Ac+11bAIY6yr4OtE7LuLdSaO3W3cF/uDUUNLFSFQWn/DqqEBYpFTPtSaLKch2EoGfK5DTdh3TaLbuygv1jqxJt6/00cr/AMoxKuVAVwp+exyPgg/fRyBDKGBBB7gjWV7VQ7nXdtdtndjAghZ6KoSH2RcY1DR9sAc+JcD++JB+rub+nV/autT2asYiroAFUOfc0fgZz3yD2P8ATUF60tLI+40sj7jUAINDv5nw3UmqB8+2ix/1dfGt2/Y8l+plYigeWosf6mXVQiu+6LkKr6m/SwiOVkRKRQgdQAQe2POT8fGoOG3Vdz2tTXCsqK2S4yUiu/v7eoQCe2M+f31ofesBvD9O6qkuvUr8Rjkq6VGpnjUDvMo5e2Rj7fzflPjWeOulrFm6oSWyCUtRwUNKKZCxb00MYJGT5y5dj+7Hxo0b5scFDtH1qBqxqlaqndUedpckPywFYnucYA/fQc/iC3JT7o653+4UkTx08RipUV14t/LjVTkf8XLxoNH/AMG1TDU2Gup40ZJKOJhJy/XzlJVh+2FI/wARrWuNeXXSjrRfOmF8t9TT0cFdQwO6zwn2PLC+C8fIf7wDqSDhgfhmB9Gth9Qdr9R9sxX7a9wWpgOFlibtLTPj8ki/pb/Q+QSNSi16Wo69Walvtsa31klRHCzK5NPO0LEqcgZUg4yO48H504oKKG222moKdpWhp41iQzStK5AGBydiWY/uSTqBzrAX8SnXD+0u4Ltsnb9DBBS0kz0FZcgMzVSJIGMKn9MfqLyOPzFV+B30v1861W/pVtF6ehmjn3TcIytDTZz6IPb13Hwq/A/Ue3gEjzRmmknnknmkaSSRizOxyWJOSTqjr09td1uVluUNytNfUUFZCeUc9PIUdT+xHfTLS1RrRrrP1AtMe/Yt3S01LVwxQVVvepdlpbsgxAeIZSiu3LwRnI7n3ASm3bhueorKe6wbyrLfVOThBGJfWHBWZlYsD3VwSp7gg9yBkZU2ruS4bW3FTXSgraul4OPV+ll4O6Z7r9j+2QRnGtLUtxuu5IaOz2m4VlwqJJaeKiqYokCAM3NahlUYBIYRuyr7SrM3ZjoDbFRb3qadKiDqdWtE4yD9EB/1POuxaDfQYKeplZkjlj6IH/qaHu2t3brsolhu1FSVNPmRyyZUSLGxVpYsHBXKnIAPwe4IJu1P1CtLqj1tPPRCRQVZ8YYEdvz8D/kDoMV3Lb0sotLw7pslM9NRxxhmryhJDMeSnj3HfyNTVKL0Oo1uvMu97dOKO4K8NM9xZ5EQS8vTVCPPkcdEH/Z+a78VjoL1U/RA0bGlnWQRsh7o2IOzDPcHvr6egc/47PX0tDfDX0tQs8sYdWMLk81DAQEjPYjPkaCmbUvW5aG/2OmuO+LZeLWldTgUP131D59QBOOVz2JHz4B0LNwmaqulRXSzJOS4iLo/MHioAPL5yB/z0fdv9EHtm/KOcvXUT0FNJc+FbCzCb05Yo+Kkxx4IMwOfd4HjQz3F05q9vR19FDWfXL6NPVIfT4lgxYAgZPg+3/FxoB7BRT1MZanRpCoZmUDwFXkT/kCf6at/TfdO5dldQrZU2G91NpeonignkgQSiSJmAIaM9pBg5APz4we+ofalxe2XmKqCo4gdagpIpZZFXIdSPkGNnyNTVTt9rN1Cp7T+IQwmmq4np6p1PGSBiHSQDvkAYOPJzjvoPSKg3huCGkArduSX3jyUVdjeMK7DOQ8M7o8Tf7uWwfnXfPuLct0oJFoNuVtg9ReK1NyEUkisf7kEbtyb7cmVfk5GRrCm5eqXVGprUjn3vds17kwSUsopBUkNgA8eChMZGQSQRgn41CVe5b/HJSx3vee4aKXjKzyitqOccoH/AJbI7A45EKx+MD98gx6822tt3Xncdtrauqqp0li/nVkxkkcNEjAsxwP1fACjwABgaG8dLI9ctG+IpTJ6Z59uLZx3/rqy71qZLtcae+iKuIqKeJJpayWSZzKAQcu/c549vAwMAYGuqtozd7QtxhLSVtNCrSjHeaEduf7shHFvuoVvhtBX5qWSBFZ/OSjLjBRge6nXRqwGjFTUQCWUQx3FABIx4oswx3b7A5GT8B8/GoOeGWmqJKeeNo5YmKOjDBUg4IP9dB16lKG9XqnFLSUV3qKRIplki4TmNYpMnDgg+0jk3f4ydNaSiqKvvTxeqwcLwHk5BP8A9Tr5RimaviWqBWnZsOR5UH5/fHnHzjQFO39Qr1uS6y2ndl5p45JkWMXrkYZYXXCxsShAlTB4EcSSjEjwNcaSo3xaNy11tuW6mpWgjnH0lTcwRC4RjGShJGAeJyARjv41AXfYlXY7RTbgjq1qYIpUSpjT80JJIVh8MhKkZ7YIwfgks7f2DSX61LFdb4lxSKJoQVgMNbQK4OYwxJDIORwrqR8oRoNr7JpoqZtyJEuA97qpDn5LcSf9Tp7Z6OCDdW5aqPHqVE8BkwPlYFA7/wCGNDzZPU/acdJeKl6mskhrbrVVMEsFDPKjxlgAeSqRn2kEfBBGu61dWNsRbi3NUvJWzUjVEXpNBQTOQVgQSK4C+wgjwcdiD41BMbqpGruqFuo07vNtq6Iv/F61Jj/XGs075o6WKvpKyeJhQ++mq+IOUpJ+/MH/ANmYLn7AA6Jm7OtVuF5t+/to0cV0t9FSz2h562oFJEs9RPTlfgswURlmwBgfPnWernet17otd23HdTEbKHlp6WlWAxotUcgKULAlgSApfkO47ZGDQO9w2Se17mqKS3y09dV0MpqmNGPUQL+vkFyFHtB45/URojbE27u64CDcMttgraaxUr0s1G1J61VTQOOUfFfLlQwIIywGcA4OmuyrJuy1xiG0iisVDWKlPJX3g+tBJMpMbYkRP5Y5hgFb2nsCScZNlntldT3a19L4am52CunqBW3SanqMvPSIpknqvqFUE+o/8tVwhQuSQTg6ABXcWKv3hDFDea64W6z0K09GZMKaJlbJiUOFebjy5BRlh2U/cMOoO4IN37kZjaJ6H0o446JZom9ZYyB6ZYDyx7dlyMYAyBnWorh0H2zTrao6vc98eKlVp4hUVUeIWqXcsqM0JJLEHLO36VyR5EJW9E7NV7rq7/YtxXy33GByrG5UlPOkL8eAUQ4HFRGFxk8gOOPuQzptrZO6N2V81op5eVXPKD6dVzjhq2iK8o+Pg8OXYnj+c9wO+n26rBaNszUtJt6tqqK/JVcxbKuN4jSHw2XkwBGSFyHLAjwxBOdAWbaG+dtXmW5tU2e5VFUVhW8PUNQtDHg5RI2idU/WzP3OCQO+DqA3N0m6g7luF1qrduOzVlBeY44ZYZLxLU4EeCqcjFkKGIk4jy3c9tAA6+xw1Voq0SJqBGk/lxyK/pRTjkeCSflZDlgpz4dc/lyarVQy3y1PdI1aSuoUC1oHcvGMKs39OysfvxPydFPeFg3au85toXW3C51tjBgEdtmAhkq5UWYv/MGXHpr3GBjio8D3XCzdP6iqo67eV4o7fGlDEaWqfbpFNPQFsCSSppnQclEecoAQRk4Yd9AAtnc2q7lHDIUqUopKunOM4lgInH+kbD+un/USyUls3aKu2RmO3XemjuVIiDsokGWQfsrcsftjV/v3Ty1dL95Wy8Ut7a722WlqKlqcoizmEr6Q44bEnL1cjGParHwNU3cO4aG8dP8Aa1ElHWJdbKhjaf2em8Pxghi2RhfI++gI211i3d0uqo4mVZnpZIiO3tmjUF4zn9MiBGH2KZ+DohbK4Ve0rNXyQRioFKsEuAAY5YiYnHb/AIe48dgdZ52VvWk2pd64pT1Utpr0AaIceaSjPFh3xgqXU/s5+2iHtrqNZrGLhzsl5BeokmmjjEPH3lWDMC/ZgSRkdiCufAwG4OnUYh2Y8QDDjc7kBnOf/XT6zP1P3jWte96dPbFVP9c17+smt6pJm5c4oQImdSCkQRGZjkd+PcAd2m6Lz0un6sbRp9kbgqJ9tyyFrxBb66tcMWkByQrc8nLE8e5750Kd87jt9N1X3DXbJnio7VTylYKhTK0tUGRQQfUPN2Dqccj7T8dtByhud/tW64rTdKeeWkWaGuuiVeGNTVDnynZu5bDsQoxg8Ez4GvlZ1EqKz0bVVQ1dLYKmWaurlgCPPO/Lkoj5HHFGVWB7FsOfGBqXr6vb9+20biy1G6663wIlVcpswU1IX/RxGHmbx3bIAUkg4xqpW7ZNVuTrVD0+tVbFcITOPrK6lk9RPSVOUzLJ5KBcgeATjsM40GiNkbJ3ZuPYy1wr7tQWy7UDJHBNJGVljfkTOBLGyxh1YAR8vjkT7gdMOniXDYu9dxf2mqonimp4bFR1MkzKtJTDkzsQ7OyAsVYLkqSSFOMAEXae5ab6ncFDUWWnuktvrMrU1tMkYip2jUxwqgBCBEHHuyg8SSQfPZu7qlJtXaNxuxt9IIabED0tNSGN+T4CKS5GOXIEDsSuSPGgttVPd71uP8X27TQ1NvEQjjralzDTRpxYCTBGZCvKTHtI93kDvqMurWKKrpaKC5okvGSP6mhp2aT1jhkUzE4ZmKkYIIx4A7HVWNL1xrrLHBWbZsFJGIuEUNffn/kDjgEhEOWGfPMn98dtQ257d1TuW26bb173Rtiw0T1EUcItVHNW1UkysGSWNlYFyoUMzcUxg9tBJtClRuGqqrg0FXWy4SE8vQnRY4xHIvEHthmcNg49xyO+pqe7XV1dxXXGFlRY3kFMJ/byBCsyqe2R2BPbvjGToUVdv3Ft+ssVX/bmo3PQ1FetDcTXUC0EsXrFvfzDiTkS57E8jyyCMaN+wpqq3U1B+HURqK69yLLV4aIrBEqELM7AhpASvEEZb8ufGSGft53C32LrJNed5blqbJQ7gaSpS42qLkYJEpxGBgcySrCMFcEMG8jHesXbcFz3vTWi62OpqqueqtIor4KBHgaCBZDzJwQrmRTKBG3LHkYwCbB1+2dvLqRv4Q7Xtn4hFY6VVmCzRoZpZmeXlGrHLZQJ274wPvqg7Q2x1K2ha5pLstZtq0QyCpmlnQExRr+d+BYZ/SMY9xKjxoOFr3hcY6S5TXq3KI6Oia3UJ4cWooWlYMiDvnAbuSQfaq6H95t/4ruW7XCjsz223ASlF4nijRxcsMR2DnGSPALEDsNFe82ew3mupqq0U8tLBcRPUxXq5S/TpV+kpZmiiGBGCqkKMcmIOCAM6ZdOjRJsuWor7vFSRXGtURQFlRuMZCmQ5/M2Cc5B+50AVvFrns12mt1RJHJJEFPKM5BDKGB7/sw0WJzV0lbsuls0XC4XNokeXC4cGKIHkOPuUqwypJHt8dzq/wB2rLHUXtVWltgipnY1rSNCzVMQXgUIZcgK2OxI8ADzrjT/AIS1bYNxmCKNbNRSyosYwpVo3IK98e1UA+fI79hoH0fRDqnSbktd5svSKy2JaWUtNTU1+mP1OO4LOZmZfsODA9+/bVF3b01vlNe7lU7pstv2fIssdQaUVL1RhgkzyeM+o3M8lcgE5LnGe4Gt1U/VLZdXOIIKy4O58A2isUf5mLGg11jqtj13U7ad+vcV3enenko46mkjkiemnWRHicRsh9b87+0KxHc8T31ANINqWjYOwIt6/XUltv3opNXW2reRxLH29MgpyaJiTgcgVbI8edVTpFuJNpdQNz2yssZq9yXjhJTJbOEyBQTO0SuHHAeC2T24YJUr3vd53dRbg6bX+y0Ukd2rzXpRU9TCEia7pJLg1CA9i+BIGPgMnIcQMCi7LsD7Z66bbuV2enp4ZJLhSv6Tu6KVgLAZIz+WdO/zgsfJOqDO+7EtvUKtpqimrFmutHRzRz0tAJ0etjkKBVUMQ4KPFnuMFTnjop7jtlz3jtmXa24bjTQQVdvWnraeKEVk/rgq3rcUXipBXsCSvfuO2NVfY9uEtWYq68VlDbpqWnq0jRgIWd14uyk/lYhUyc4GSce4nUjX3Evaqkpclr7bFOaUNTYaP1G78RDEPcpjB/NjPLsR8hxbaVVC0C0O6Nz3S50UQWCCuvMNKnqBQqcoYoznPbJZe3k6H/Sav3Zube9zve571Vw1EVwltVFJNDHijKdpYwi9uTSemvP54Y/VgzFL1Qt9nltctHa7lJUSSAwS1kYEckbOY3cAMT7uLcTyIyR27jTy1z2U3K+XOSsihtsFdJdKKOTjTgyz+lNFI2WyzgzsVVgAWAxkg6C3XuxbdvFmrYp7c1S1EEqql6pIhDUoXciYZbzlGx7kbAU5OF1VJbQtzulIu23+jtVsWKrqqm4VJnpaEKodZAexZsBWVeQPtBYBWBM7fL7Tw228JBX/AEFCyJUMHg41CMjRJDEpVySmQBy4jBI7ktjV+2JYZ7PtdjckxcbnPJcK1SF9sshB4kAAZVQinAwSpPzoK3SbNha2Vh24t5he4QgtW11xmphI4iEaymNCHJwq+0hR27Aap/U3p39VsKsbde5qq4XJo1emo7RbggrKiJeYBjXlI6lgXbDLjPLIwMaA1AbpjvAtTT7aoqaW+NimpqioA40qyMoeQ/JVQOXEfmKqP3EGMdz2WzbXs1HtPbFx2/e6K/oYoYK+tZfpWZRJI5l/IyJnkG5Iw7ZDE6qFg6QPeNu0V9qL6zSVtKzGPHtVXBHtHHt2wdWbfctNfLHZ7bYFjuEdspriWq3YRDjDIYlkkXueL8XbgOzNgeAcXG03mw0Fjt9FHcU409NFEPY/wgH21RQLdsm1bYt257Il0NwqblbG5iZQ7wsDgDx5PPIHnKftqBOyq6LqPa7K9dT3WmNtkpZHFNKscSBGwkjIQfcO4OfnGjUNx2hvFxGB49r/APbXI7htJXBuSkfbDf8AbQf/2Q==">`;
/* ===== akun lokal (tersimpan di browser perangkat ini) ===== */
const MEM={};
const store={
  get(k,s){let v=null;try{v=(s?sessionStorage:localStorage).getItem(k)}catch{}return v??MEM[(s?'s:':'l:')+k]??null},
  set(k,v,s){const m=(s?'s:':'l:')+k;try{(s?sessionStorage:localStorage).setItem(k,v);delete MEM[m]}catch{MEM[m]=v}},
  del(k,s){try{(s?sessionStorage:localStorage).removeItem(k)}catch{}delete MEM[(s?'s:':'l:')+k]}
};
const canKeep=(()=>{try{localStorage.setItem('fx-t','1');localStorage.removeItem('fx-t');return true}catch{return false}})();

const sha256=(()=>{
  const pr=[];for(let n=2;pr.length<64;n++){if(pr.every(p=>n%p))pr.push(n)}
  const fr=x=>Math.floor((x%1)*4294967296)>>>0;
  const K=pr.map(p=>fr(Math.cbrt(p))),H0=pr.slice(0,8).map(p=>fr(Math.sqrt(p)));
  const rr=(x,n)=>(x>>>n)|(x<<(32-n));
  return m=>{
    const l=m.length,n=((l+9+63)>>6)<<6,b=new Uint8Array(n);
    b.set(m);b[l]=128;
    const dv=new DataView(b.buffer);
    dv.setUint32(n-8,Math.floor(l*8/4294967296));dv.setUint32(n-4,(l*8)>>>0);
    const h=H0.slice(),w=new Uint32Array(64);
    for(let o=0;o<n;o+=64){
      for(let i=0;i<16;i++)w[i]=dv.getUint32(o+i*4);
      for(let i=16;i<64;i++){
        const s0=rr(w[i-15],7)^rr(w[i-15],18)^(w[i-15]>>>3),s1=rr(w[i-2],17)^rr(w[i-2],19)^(w[i-2]>>>10);
        w[i]=(w[i-16]+s0+w[i-7]+s1)|0;
      }
      let [a,bb,c,d,e,f,g,hh]=h;
      for(let i=0;i<64;i++){
        const t1=(hh+(rr(e,6)^rr(e,11)^rr(e,25))+((e&f)^(~e&g))+K[i]+w[i])|0;
        const t2=((rr(a,2)^rr(a,13)^rr(a,22))+((a&bb)^(a&c)^(bb&c)))|0;
        hh=g;g=f;f=e;e=(d+t1)|0;d=c;c=bb;bb=a;a=(t1+t2)|0;
      }
      [a,bb,c,d,e,f,g,hh].forEach((x,i)=>{h[i]=(h[i]+x)|0});
    }
    const out=new Uint8Array(32),ov=new DataView(out.buffer);
    h.forEach((x,i)=>ov.setUint32(i*4,x));
    return out;
  };
})();
const enc=new TextEncoder(),hex=u=>[...u].map(x=>x.toString(16).padStart(2,'0')).join('');
const rnd=n=>{const a=new Uint8Array(n);if(self.crypto&&crypto.getRandomValues)crypto.getRandomValues(a);else a.forEach((_,i)=>a[i]=Math.random()*256);return hex(a)};
function kdf(pw,salt,n=8000){
  let h=sha256(enc.encode(salt+'\u0000'+pw));const s=enc.encode(salt);
  for(let i=0;i<n;i++){const b=new Uint8Array(32+s.length);b.set(h);b.set(s,32);h=sha256(b)}
  return hex(h);
}
const safeEq=(a,b)=>{if(a.length!==b.length)return false;let r=0;for(let i=0;i<a.length;i++)r|=a.charCodeAt(i)^b.charCodeAt(i);return r===0};
const tick=()=>new Promise(r=>setTimeout(r,40));
const HUES=[275,200,330,155,40,15];

const Auth={
  db(){try{return JSON.parse(store.get('fx-users')||'{}')||{}}catch{return{}}},
  put(d){store.set('fx-users',JSON.stringify(d))},
  key(){return store.get('fx-sess')||store.get('fx-sess',1)},
  user(){const k=this.key();return k?(this.db()[k]||null):null},
  start(k,remember){store.del('fx-sess');store.del('fx-sess',1);store.set('fx-sess',k,!remember)},
  async register(o){
    const name=o.name.trim(),user=o.user.trim().toLowerCase(),email=o.email.trim().toLowerCase(),pw=o.pw;
    if(name.length<2)throw new Error('Nama minimal 2 karakter.');
    if(!/^[a-z0-9_.]{3,20}$/.test(user))throw new Error('Username 3–20 karakter: huruf, angka, titik, atau garis bawah.');
    if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))throw new Error('Format email belum benar.');
    if(pw.length<8||!/[a-z]/i.test(pw)||!/\d/.test(pw))throw new Error('Password minimal 8 karakter dan memuat huruf serta angka.');
    if(pw!==o.pw2)throw new Error('Konfirmasi password tidak sama.');
    const d=this.db();
    if(d[user])throw new Error('Username sudah dipakai. Coba yang lain.');
    if(email&&Object.values(d).some(x=>x.email===email))throw new Error('Email ini sudah terdaftar.');
    await tick();
    const salt=rnd(16),now=Date.now();
    d[user]={user,name,email,salt,hash:kdf(pw,salt),av:HUES[Math.floor(Math.random()*HUES.length)],created:now,last:now,favs:[],recent:[]};
    this.put(d);this.start(user,o.remember);
    return d[user];
  },
  async login(id,pw,remember){
    let lk={};try{lk=JSON.parse(store.get('fx-lock')||'{}')||{}}catch{}
    if(lk.until&&lk.until>Date.now())throw new Error('Terlalu banyak percobaan. Coba lagi dalam '+Math.ceil((lk.until-Date.now())/1000)+' detik.');
    id=id.trim().toLowerCase();
    if(!id||!pw)throw new Error('Isi username/email dan password.');
    const d=this.db(),u=d[id]||Object.values(d).find(x=>x.email&&x.email===id);
    await tick();
    if(!u||!safeEq(kdf(pw,u.salt),u.hash)){
      const n=(lk.n||0)+1;
      store.set('fx-lock',JSON.stringify(n>=5?{n:0,until:Date.now()+30000}:{n}));
      throw new Error('Username/email atau password salah.');
    }
    store.del('fx-lock');u.last=Date.now();d[u.user]=u;this.put(d);this.start(u.user,remember);
    return u;
  },
  logout(){store.del('fx-sess');store.del('fx-sess',1)},
  update(fn){const d=this.db(),k=this.key();if(!k||!d[k])return null;fn(d[k]);this.put(d);return d[k]},
  track(id){this.update(u=>{u.recent=[{id,t:Date.now()},...(u.recent||[]).filter(r=>r.id!==id)].slice(0,12)})},
  toggleFav(id){let on=false;this.update(u=>{const s=new Set(u.favs||[]);on=!s.has(id);on?s.add(id):s.delete(id);u.favs=[...s]});return on},
  isFav(id){const u=this.user();return !!(u&&(u.favs||[]).includes(id))},
  async changePw(oldPw,newPw,newPw2){
    const u=this.user();if(!u)throw new Error('Sesi berakhir. Masuk lagi.');
    if(newPw.length<8||!/[a-z]/i.test(newPw)||!/\d/.test(newPw))throw new Error('Password baru minimal 8 karakter dan memuat huruf serta angka.');
    if(newPw!==newPw2)throw new Error('Konfirmasi password baru tidak sama.');
    await tick();
    if(!safeEq(kdf(oldPw,u.salt),u.hash))throw new Error('Password lama salah.');
    const salt=rnd(16),hash=kdf(newPw,salt);
    this.update(x=>{x.salt=salt;x.hash=hash});
  },
  remove(){const d=this.db(),k=this.key();if(k){delete d[k];this.put(d)}this.logout()}
};

/* ===== helper tampilan akun ===== */
const ini=u=>((u.name||u.user).trim().split(/\s+/).slice(0,2).map(w=>w[0]).join('')||'?');
const avt=(u,cls='')=>`<span class="avt ${cls}" style="--h:${u.av}">${esc(ini(u))}</span>`;
const dfmt=(t,o)=>new Date(t).toLocaleDateString('id-ID',o||{day:'numeric',month:'long',year:'numeric'});
const ago=t=>{const s=Math.max(1,Math.round((Date.now()-t)/1000));if(s<60)return 'baru saja';const m=Math.round(s/60);if(m<60)return m+' menit lalu';const h=Math.round(m/60);if(h<24)return h+' jam lalu';const d=Math.round(h/24);return d<30?d+' hari lalu':dfmt(t,{day:'numeric',month:'short'})};
const favBtn=id=>`<button class="fv${Auth.isFav(id)?' on':''}" data-fav="${esc(id)}" aria-label="Favorit" title="Favorit"><i data-lucide="star"></i></button>`;
const tcard=(t,i)=>`<div class="tlw"><a class="tl rv" data-cat="${esc(t.c)}" href="#/${t.id}" style="--d:${Math.min(i,12)*35}ms"><div class="ib"><i data-lucide="${t.i}"></i></div><b>${esc(t.n)}</b><span>${esc(t.c)}</span></a>${favBtn(t.id)}</div>`;
const msg=(el,t,ok)=>{if(!el)return;el.className='auth-msg'+(t?(ok?' ok2':' er2'):'');el.textContent=t||''};
let NEXT='';

/* ===== halaman masuk / daftar ===== */
function authPage(mode){
  if(adminToken()){location.replace('#/admin');return}
  if(Auth.user()){location.replace('#/');return}
  const login=mode==='masuk';
  const inp=(id,ic2,label,type,ph,extra='')=>`<div class="fl"><label for="a_${id}">${label}</label><div class="inp"><i data-lucide="${ic2}"></i><input id="a_${id}" name="${id}" type="${type}" placeholder="${ph}" ${extra}>${type==='password'?'<button type="button" class="eye" data-eye aria-label="Tampilkan password"><i data-lucide="eye"></i></button>':''}</div></div>`;
  view.innerHTML=`<section class="auth pg"><div class="auth-card">
    <div class="auth-logo">${LOGO}</div>
    <h1>${login?'Masuk ke TOOLS FRUYX':'Buat akun TOOLS FRUYX'}</h1>
    <p class="auth-sub">${login?'Buka dashboard, simpan tools favorit, dan lihat riwayat pemakaianmu.':'Gratis dan cepat. Cukup nama, username, dan password.'}</p>
    <div class="auth-tabs"><a href="#/masuk" class="${login?'on':''}">Masuk</a><a href="#/daftar" class="${login?'':'on'}">Daftar</a></div>
    <form id="af" data-m="${mode}" novalidate>
      ${login
        ?inp('id','user','Username atau email','text','username kamu','autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false"')+inp('pw','lock','Password','password','Password kamu','autocomplete="current-password"')
        :inp('name','user','Nama tampilan','text','Nama kamu','autocomplete="name" maxlength="40"')+inp('user','at-sign','Username','text','huruf, angka, _ atau .','autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="20"')+inp('email','mail','Email (opsional)','email','nama@email.com','autocomplete="email" autocapitalize="none"')+inp('pw','lock','Password','password','Minimal 8 karakter','autocomplete="new-password"')+'<div class="meter" id="mt" data-s="0"><i></i><i></i><i></i><i></i></div><p class="hintm" id="mh">Gunakan huruf dan angka. Makin panjang makin kuat.</p><div style="height:14px"></div>'+inp('pw2','shield-check','Ulangi password','password','Ketik ulang password','autocomplete="new-password"')}
      <label class="chk-row"><input type="checkbox" id="a_rem" checked>Tetap masuk di perangkat ini</label>
      <button class="b p" type="submit"><i data-lucide="${login?'log-in':'user-plus'}"></i>${login?'Masuk':'Buat akun'}</button>
    </form>
    <div class="auth-msg" id="am" role="alert"></div>
    <div class="auth-note"><i data-lucide="shield-check"></i><span>${canKeep?'Akun disimpan di browser perangkat ini dan password diacak sebelum disimpan. Akun tidak ikut pindah ke perangkat atau browser lain.':'Browser ini memblokir penyimpanan, jadi akun hanya bertahan sampai halaman ditutup. Buka file lewat Chrome biasa agar akun tersimpan.'}</span></div>
    <p class="auth-alt">${login?'Belum punya akun? <a href="#/daftar">Daftar sekarang</a>':'Sudah punya akun? <a href="#/masuk">Masuk di sini</a>'}</p>
  </div></section>`;
}

/* ===== dashboard ===== */
function dashPage(mode){
  const u=Auth.user();
  if(!u){NEXT='#/dashboard';location.replace('#/masuk');return}
  const favs=(u.favs||[]).map(id=>T.find(t=>t.id===id)).filter(Boolean);
  const rec=(u.recent||[]).map(r=>({t:T.find(t=>t.id===r.id),at:r.t})).filter(r=>r.t);
  const cnt=c=>T.filter(t=>t.c===c).length;
  const hr=new Date().getHours(),sal=hr<11?'Selamat pagi':hr<15?'Selamat siang':hr<19?'Selamat sore':'Selamat malam';
  view.innerHTML=`
  <section class="dh pg">
    ${avt(u)}
    <div class="g1"><p class="dsal">${sal}</p><h1>${esc(u.name)}</h1><p class="dmeta">@${esc(u.user)}${u.email?' · '+esc(u.email):''}</p></div>
    <button class="b sm" data-act="logout"><i data-lucide="log-out"></i>Keluar</button>
  </section>
  <div class="dstats">
    <div class="ds" data-cat="Generator"><div class="ib"><i data-lucide="layers"></i></div><b>${T.length}</b><span>Tools tersedia</span></div>
    <div class="ds" data-cat="Bot"><div class="ib"><i data-lucide="star"></i></div><b>${favs.length}</b><span>Favorit</span></div>
    <div class="ds" data-cat="Downloader"><div class="ib"><i data-lucide="history"></i></div><b>${rec.length}</b><span>Riwayat terakhir</span></div>
    <div class="ds" data-cat="Islami"><div class="ib"><i data-lucide="calendar"></i></div><b>${esc(dfmt(u.created,{day:'numeric',month:'short',year:'2-digit'}))}</b><span>Bergabung</span></div>
  </div>

  ${adminToken()?`<div class="dash-section"><div><span class="dash-label">Admin</span><h2>Panel Admin</h2></div></div>
  <a class="b k" href="#/admin" style="margin-bottom:20px;display:inline-flex"><i data-lucide="shield"></i>Kelola Tools (Admin)</a>`:''}
<div class="dash-section"><div><span class="dash-label">Favorit</span><h2>Tools andalanmu</h2></div></div>
  ${favs.length?`<div class="grid" style="margin-bottom:24px">${favs.map((t,i)=>tcard(t,i)).join('')}</div>`:`<div class="emp" style="margin-bottom:24px">Belum ada favorit. Ketuk ikon bintang di tools mana pun untuk menyimpannya di sini.<br><a class="b k" href="#/" style="margin-top:14px"><i data-lucide="search"></i>Jelajahi tools</a></div>`}

  <div class="dash-section"><div><span class="dash-label">Riwayat</span><h2>Terakhir dibuka</h2></div>${rec.length?'<button class="b sm" data-act="wipe"><i data-lucide="trash"></i>Hapus</button>':''}</div>
  ${rec.length?`<div class="rlist">${rec.slice(0,8).map(r=>`<a class="rrow" data-cat="${esc(r.t.c)}" href="#/${r.t.id}"><div class="ib"><i data-lucide="${r.t.i}"></i></div><div class="g1"><b>${esc(r.t.n)}</b><span>${esc(r.t.c)}</span></div><em>${esc(ago(r.at))}</em></a>`).join('')}</div>`:`<div class="emp">Riwayat masih kosong. Tools yang kamu buka akan muncul di sini.</div>`}

  <div class="dash-section" style="margin-top:26px"><div><span class="dash-label">Kategori</span><h2>Akses cepat</h2></div></div>
  <div class="qc">${CATS.slice(1).map(c=>`<button class="qcb" data-gocat="${esc(c)}" data-cat="${esc(c)}"><span>${esc(c)}</span><em>${cnt(c)}</em></button>`).join('')}</div>

  <div class="dash-section" id="set" style="margin-top:28px"><div><span class="dash-label">Pengaturan</span><h2>Akun</h2></div></div>
  <section class="pn">
    <form id="pf" novalidate>
      <div class="fl"><label for="p_name">Nama tampilan</label><input id="p_name" value="${esc(u.name)}" maxlength="40" autocomplete="name"></div>
      <label>Warna avatar</label>
      <div class="sw-av" style="margin-bottom:16px">${HUES.map(h=>`<button type="button" data-av="${h}" class="${h===u.av?'on':''}" style="--h:${h}" aria-label="Warna ${h}"></button>`).join('')}</div>
      <button class="b k" type="submit"><i data-lucide="save"></i>Simpan profil</button>
      <div class="auth-msg" id="pm" role="alert"></div>
    </form>
  </section>
  <section class="pn">
    <form id="pwf" novalidate>
      <div class="fl"><label for="w_old">Password lama</label><div class="inp"><i data-lucide="lock"></i><input id="w_old" type="password" autocomplete="current-password"><button type="button" class="eye" data-eye aria-label="Tampilkan password"><i data-lucide="eye"></i></button></div></div>
      <div class="fl"><label for="w_new">Password baru</label><div class="inp"><i data-lucide="key-round"></i><input id="w_new" type="password" autocomplete="new-password" placeholder="Minimal 8 karakter"><button type="button" class="eye" data-eye aria-label="Tampilkan password"><i data-lucide="eye"></i></button></div></div>
      <div class="fl"><label for="w_new2">Ulangi password baru</label><div class="inp"><i data-lucide="shield-check"></i><input id="w_new2" type="password" autocomplete="new-password"><button type="button" class="eye" data-eye aria-label="Tampilkan password"><i data-lucide="eye"></i></button></div></div>
      <button class="b k" type="submit"><i data-lucide="key-round"></i>Ganti password</button>
      <div class="auth-msg" id="wm" role="alert"></div>
    </form>
  </section>
  <section class="pn dz">
    <b>Hapus akun</b>
    <p style="margin:6px 0 14px;font-size:12.5px">Akun, favorit, dan riwayat di perangkat ini akan dihapus permanen.</p>
    <button class="b" data-act="delacc" style="border-color:var(--er);color:var(--er)"><i data-lucide="trash"></i>Hapus akun saya</button>
  </section>`;
  if(mode==='akun')setTimeout(()=>{const s=$('#set');s&&s.scrollIntoView({behavior:'smooth',block:'start'})},120);
}

/* ===== sinkron header, navigasi bawah, layar sambutan ===== */
let uiKey='';
function uiSync(){
  const u=Auth.user(),k=u?'in:'+u.user+u.name+u.av:'out';
  const ac=$('#acct'),bn=$('#bn'),wl=$('#enterLogin');
  document.body.classList.toggle('guest',!u);
  if(k!==uiKey){
    uiKey=k;
    if(u){
      ac.href='#/dashboard';ac.setAttribute('aria-label','Dashboard');
      ac.innerHTML=avt(u,'sm')+'<span class="lbl">'+esc(u.name.split(' ')[0])+'</span>';
      bn.innerHTML='<a href="#/" data-nav="home"><i data-lucide="home"></i><span>Beranda</span></a><a href="#/dashboard" data-nav="dashboard"><i data-lucide="layout-dashboard"></i><span>Dashboard</span></a><a href="#/akun" data-nav="akun"><i data-lucide="user"></i><span>Akun</span></a>';
      if(wl){wl.href='#/dashboard';wl.textContent='Buka dashboard, '+u.name.split(' ')[0]}
    }else{
      ac.href='#/masuk';ac.setAttribute('aria-label','Masuk');
      ac.innerHTML='<i data-lucide="log-in"></i><span class="lbl">Masuk</span>';
      bn.innerHTML='<a href="#/" data-nav="home"><i data-lucide="home"></i><span>Beranda</span></a><a href="#/masuk" data-nav="masuk"><i data-lucide="log-in"></i><span>Masuk</span></a><a href="#/daftar" data-nav="daftar"><i data-lucide="user-plus"></i><span>Daftar</span></a>';
      if(wl){wl.href='#/masuk';wl.textContent='Sudah punya akun? Masuk'}
    }
    ic();
  }
  const cur=location.hash.slice(2).split('/')[0]||'home';
  const act=['dashboard','akun','masuk','daftar'].includes(cur)?cur:'home';
  $$('#bn a').forEach(a=>a.classList.toggle('on',a.dataset.nav===act));
}

/* ===== event akun ===== */
document.addEventListener('click',e=>{
  const fv=e.target.closest('[data-fav]');
  if(fv){
    e.preventDefault();e.stopPropagation();
    if(!Auth.user()){NEXT=location.hash||'#/';toast('Masuk dulu untuk menyimpan favorit');setTimeout(()=>{location.hash='#/masuk'},450);return}
    const id=fv.dataset.fav,on=Auth.toggleFav(id);
    $$('[data-fav="'+id+'"]').forEach(b=>b.classList.toggle('on',on));
    toast(on?'Ditambahkan ke favorit':'Dihapus dari favorit');
    if(/^#\/(dashboard|akun)/.test(location.hash)){const y=scrollY;dashPage('dashboard');ic();rev();scrollTo(0,y)}
    return;
  }
  const eye=e.target.closest('[data-eye]');
  if(eye){
    const i=$('input',eye.parentElement),show=i.type==='password';
    i.type=show?'text':'password';
    eye.innerHTML='<i data-lucide="'+(show?'eye-off':'eye')+'"></i>';ic();return;
  }
  const act=e.target.closest('[data-act]');
  if(act&&['logout','wipe','delacc'].includes(act.dataset.act)){
    const a=act.dataset.act;
    if(a==='logout'){Auth.logout();toast('Kamu sudah keluar');location.hash='#/';return}
    if(a==='wipe'){Auth.update(u=>{u.recent=[]});toast('Riwayat dihapus');dashPage('dashboard');ic();rev();return}
    if(a==='delacc'){if(confirm('Hapus akun ini secara permanen? Tindakan ini tidak bisa dibatalkan.')){Auth.remove();toast('Akun dihapus');location.hash='#/'}return}
  }
  const gc=e.target.closest('[data-gocat]');
  if(gc){cat=gc.dataset.gocat;q='';location.hash='#/';return}
  const av=e.target.closest('[data-av]');
  if(av){
    const h=+av.dataset.av;Auth.update(u=>{u.av=h});
    $$('[data-av]').forEach(b=>b.classList.toggle('on',b===av));
    $$('.dh .avt').forEach(a=>a.style.setProperty('--h',h));uiSync();return;
  }
});
document.addEventListener('input',e=>{
  const el=e.target;
  if(el.id==='a_pw'&&$('#mt')){
    const v=el.value;let s=0;
    if(v.length>=8)s++;if(/[a-z]/i.test(v)&&/\d/.test(v))s++;if(/[a-z]/.test(v)&&/[A-Z]/.test(v)||/[^a-z0-9]/i.test(v))s++;if(v.length>=12)s++;
    if(!v)s=0;
    $('#mt').dataset.s=s;
    $('#mh').textContent=['Gunakan huruf dan angka. Makin panjang makin kuat.','Masih lemah.','Cukup.','Kuat.','Sangat kuat.'][s];
  }
  if(el.closest&&el.closest('#af'))msg($('#am'),'');
});
document.addEventListener('submit',async e=>{
  const f=e.target;
  if(!['af','pf','pwf'].includes(f.id))return;
  e.preventDefault();
  const btn=$('button[type=submit]',f),old=btn.innerHTML;
  const busy=on=>{btn.disabled=on;btn.innerHTML=on?SP+' Memproses...':old;ic()};
  if(f.id==='af'){
    const login=f.dataset.m==='masuk',m=$('#am'),v=k=>((f.elements[k]||{}).value)||'';
    busy(true);msg(m,'');
    try{
      const rem=$('#a_rem')?$('#a_rem').checked:true;
      // Coba login admin backend dulu (kalau username+password cocok akun admin)
      if(login){
        try{
          const j=await api('/api/auth/login',{method:'POST',body:JSON.stringify({username:v('id').trim(),password:v('pw')})});
          setAdminToken(j.token);
          toast('Masuk sebagai admin: '+j.username);
          location.hash='#/admin';
          return;
        }catch(adminErr){
          // bukan admin / gagal → lanjut login akun biasa
        }
      }
      const u=login?await Auth.login(v('id'),v('pw'),rem):await Auth.register({name:v('name'),user:v('user'),email:v('email'),pw:v('pw'),pw2:v('pw2'),remember:rem});
      toast(login?'Selamat datang kembali, '+u.name.split(' ')[0]:'Akun berhasil dibuat');
      const go=NEXT||'#/';NEXT='';location.hash=go;
    }catch(er){msg(m,er.message);busy(false)}
    return;
  }
  if(f.id==='pf'){
    const m=$('#pm'),n=$('#p_name').value.trim();
    if(n.length<2){msg(m,'Nama minimal 2 karakter.');return}
    Auth.update(u=>{u.name=n});msg(m,'Profil disimpan.',true);
    $$('.dh h1').forEach(h=>h.textContent=n);$$('.dh .avt').forEach(a=>a.textContent=ini({name:n,user:''}));uiSync();
    return;
  }
  if(f.id==='pwf'){
    const m=$('#wm');busy(true);msg(m,'');
    try{await Auth.changePw($('#w_old').value,$('#w_new').value,$('#w_new2').value);f.reset();msg(m,'Password berhasil diganti.',true)}
    catch(er){msg(m,er.message)}
    busy(false);
  }
});
function openAdminRoute(){
  if(adminToken()){adminPanel({n:'Kelola Tools (Admin)',i:'plus-circle',c:'Tools'});return}
  // belum login admin → arahkan ke halaman masuk
  NEXT='#/admin';
  location.replace('#/masuk');
}
const PG={masuk:authPage,daftar:authPage,dashboard:dashPage,akun:dashPage,admin:openAdminRoute};

/* ===== FRUYX TEMPLATE STUDIO: editor slideshow lokal ===== */
function templateStudio(t){
  view.innerHTML=`<section class="pn fx-studio">
    ${head(t)}
    <p class="fx-intro">Studio video FRUYX: pilih preset, susun media, lalu ekspor video. File diproses langsung di browser.</p>
    <div class="fx-import-panel">
      <div class="fx-panel-title"><b>IMPORT TEMPLATE</b><span>Link & proyek FRUYX</span></div>
      <div class="fx-link-row"><input id="fx_template_url" type="url" placeholder="Tempel link TikTok / YouTube / CapCut / Alight Motion / Template Viral" autocomplete="url"><button class="b p" id="fx_check_link" type="button">Periksa link</button></div>
      <div id="fx_link_result" class="fx-link-result" role="status">Tempel tautan untuk memeriksa platform dan membuka template sumber.</div>
      <div class="fx-import-actions"><label class="b" for="fx_project_file">Import proyek FRUYX (.json)</label><input id="fx_project_file" type="file" accept="application/json,.json" hidden><button class="b" id="fx_save_project" type="button">Simpan proyek JSON</button></div>
      <p class="fx-legal">Link CapCut/Alight Motion akan diarahkan ke sumber atau aplikasi resminya. FRUYX belum bisa membongkar proyek privat/proprietary dari link tersebut. Untuk edit langsung di studio, gunakan file proyek JSON FRUYX.</p>
    </div>
    <div class="fx-presets"><div class="fx-panel-title"><b>PRESET SIAP PAKAI</b><span>Pilih gaya awal</span></div><div class="fx-preset-grid" id="fx_presets"><button type="button" data-preset="cinematic"><b>Cinematic</b><small>Foto + judul dramatis</small></button><button type="button" data-preset="memory"><b>Memory</b><small>Kenangan hangat</small></button><button type="button" data-preset="minimal"><b>Minimal</b><small>Bersih dan sederhana</small></button><button type="button" data-preset="flash"><b>Flash Story</b><small>Potongan cepat</small></button></div></div>
    <div class="fx-layout">
      <div class="fx-preview-wrap">
        <div class="fx-preview-head"><b>PRATINJAU</b><span id="fx_count">0 FOTO</span></div>
        <canvas id="fx_canvas" width="540" height="960" aria-label="Pratinjau video"></canvas>
        <div class="fx-preview-note">Pratinjau format vertikal 9:16</div>
      </div>
      <div class="fx-controls">
        <label class="fx-upload" for="fx_files"><i data-lucide="images"></i><b>Pilih foto atau gambar</b><span>JPG, PNG, atau WebP · bisa pilih beberapa</span></label>
        <input id="fx_files" type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple hidden>
        <div class="fl"><label>Judul video</label><input id="fx_title" maxlength="70" placeholder="Contoh: Kenangan terbaik"></div>
        <div class="fl"><label>Teks tambahan</label><input id="fx_subtitle" maxlength="100" placeholder="Tulis pesan singkat..."></div>
        <div class="fx-two">
          <div class="fl"><label>Rasio video</label><select id="fx_ratio"><option value="9:16">9:16 · Shorts / Reels</option><option value="1:1">1:1 · Kotak</option><option value="16:9">16:9 · Landscape</option></select></div>
          <div class="fl"><label>Durasi per foto</label><select id="fx_duration"><option value="2">2 detik</option><option value="3" selected>3 detik</option><option value="4">4 detik</option><option value="5">5 detik</option></select></div>
        </div>
        <div class="fl"><label>Gaya tampilan</label><select id="fx_style"><option value="midnight">Midnight · Gelap</option><option value="sunset">Sunset · Hangat</option><option value="clean">Clean · Minimal</option></select></div>
        <div class="fl"><label>Urutan foto</label><div id="fx_files_list" class="fx-file-list"><span class="fx-empty">Belum ada foto yang dipilih.</span></div></div>
        <div class="fx-actions"><button class="b p" id="fx_export" type="button"><i data-lucide="film"></i>Export video</button><button class="b" id="fx_clear" type="button">Reset</button></div>
        <div id="fx_status" class="fx-status" role="status">Pilih minimal satu foto untuk memulai.</div>
        <p class="fx-legal">Ekspor menggunakan format video yang didukung browser (umumnya WebM di Chrome Android; MP4 hanya jika tersedia). Ini editor slideshow lokal, bukan pengimpor proyek CapCut/Alight Motion.</p>
      </div>
    </div>
  </section>`;
  const canvas=$('#fx_canvas'),ctx=canvas.getContext('2d');
  const filesInput=$('#fx_files'),titleInput=$('#fx_title'),subInput=$('#fx_subtitle'),ratioInput=$('#fx_ratio'),durationInput=$('#fx_duration'),styleInput=$('#fx_style');
  const status=$('#fx_status'),listBox=$('#fx_files_list'),count=$('#fx_count'),exportBtn=$('#fx_export');
  const linkInput=$('#fx_template_url'),linkResult=$('#fx_link_result');
  let photos=[],busy=false,activePreset='cinematic';
  const presets={cinematic:{title:'A Story to Remember',subtitle:'Every moment has a story',style:'midnight',duration:'4'},memory:{title:'Kenangan Kita',subtitle:'Momen yang tak terlupakan',style:'sunset',duration:'4'},minimal:{title:'Simple Moments',subtitle:'',style:'clean',duration:'3'},flash:{title:'FLASH STORY',subtitle:'',style:'midnight',duration:'2'}};
  $('#fx_presets').addEventListener('click',e=>{const b=e.target.closest('[data-preset]');if(!b)return;const p=presets[b.dataset.preset];if(!p)return;activePreset=b.dataset.preset;titleInput.value=p.title;subInput.value=p.subtitle;styleInput.value=p.style;durationInput.value=p.duration;$('#fx_presets').querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));draw(0,0);setStatus('Preset '+b.dataset.preset+' diterapkan.');});
  function classifyTemplateUrl(raw){let u;try{u=new URL(raw.trim())}catch{return null}if(!['http:','https:'].includes(u.protocol))return null;const h=u.hostname.toLowerCase().replace(/^www\./,'');const map=[[/capcut\.com$|capcut\.net$/,'CapCut'],[/alightmotion\.com$|alightcreative\.com$/,'Alight Motion'],[/tiktok\.com$|tiktokv\.com$/,'TikTok'],[/youtube\.com$|youtu\.be$/,'YouTube'],[/templateviral\.web\.id$/,'Template Viral']];const found=map.find(x=>x[0].test(h));return found?{url:u.href,platform:found[1],host:h}:null}
  $('#fx_check_link').addEventListener('click',()=>{const info=classifyTemplateUrl(linkInput.value);if(!info){linkResult.textContent='Link tidak dikenali atau formatnya tidak valid. Gunakan URL HTTPS dari platform yang didukung.';linkResult.classList.add('error');return}linkResult.classList.remove('error');linkResult.innerHTML=`<b>${esc(info.platform)} terdeteksi</b><span>Link valid secara format. Buka sumber untuk memakai template; penggantian media otomatis hanya tersedia untuk proyek FRUYX.</span><a href="${esc(info.url)}" target="_blank" rel="noopener noreferrer">Buka template sumber ↗</a>`;});
  $('#fx_save_project').addEventListener('click',()=>{const data={format:'fruyx-template-project',version:1,preset:activePreset,title:titleInput.value,subtitle:subInput.value,ratio:ratioInput.value,duration:durationInput.value,style:styleInput.value,photoNames:photos.map(p=>p.name)};const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='FRUYX-template-project.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);setStatus('Pengaturan proyek berhasil disimpan sebagai JSON. Foto tidak ikut dimasukkan; pilih ulang foto saat membuka proyek.');});
  $('#fx_project_file').addEventListener('change',async e=>{const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;try{if(f.size>256*1024){throw new Error('File proyek maksimal 256 KB.')}const d=JSON.parse(await f.text());if(d.format!=='fruyx-template-project'||d.version!==1)throw new Error('Format proyek bukan FRUYX Template Project.');if(typeof d.title==='string')titleInput.value=d.title.slice(0,70);if(typeof d.subtitle==='string')subInput.value=d.subtitle.slice(0,100);if(['9:16','1:1','16:9'].includes(d.ratio))ratioInput.value=d.ratio;if(['2','3','4','5'].includes(String(d.duration)))durationInput.value=String(d.duration);if(['midnight','sunset','clean'].includes(d.style))styleInput.value=d.style;if(presets[d.preset])activePreset=d.preset;fitCanvas();draw(0,0);setStatus('Proyek berhasil dimuat. Pilih ulang file foto karena JSON hanya menyimpan pengaturan.')}catch(err){setStatus(err.message||'Gagal membaca proyek.',true)}});
  const palettes={midnight:['#090b18','#252b4a','#ffffff'],sunset:['#3b172e','#e47a48','#fff8ed'],clean:['#dce5ee','#8297ad','#101827']};
  function setStatus(msg,isError=false){status.textContent=msg;status.classList.toggle('error',isError)}
  function dimensions(){const r=ratioInput.value;if(r==='1:1')return[800,800];if(r==='16:9')return[960,540];return[540,960]}
  function fitCanvas(){const [w,h]=dimensions();canvas.width=w;canvas.height=h;draw(0,0)}
  function draw(index=0,progress=0){
    const w=canvas.width,h=canvas.height,p=palettes[styleInput.value]||palettes.midnight;
    const g=ctx.createLinearGradient(0,0,w,h);g.addColorStop(0,p[0]);g.addColorStop(1,p[1]);ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
    if(photos.length){const item=photos[index%photos.length];if(item&&item.img){
      const im=item.img,scale=Math.max(w/im.width,h/im.height)*(1+progress*.035),iw=im.width*scale,ih=im.height*scale;
      ctx.save();ctx.globalAlpha=.30;ctx.filter='blur(18px)';ctx.drawImage(im,(w-iw)/2,(h-ih)/2,iw,ih);ctx.restore();
      const s=Math.max(w/im.width,h/im.height),dw=im.width*s,dh=im.height*s;
      ctx.drawImage(im,(w-dw)/2,(h-dh)/2,dw,dh);
      const shade=ctx.createLinearGradient(0,h*.45,0,h);shade.addColorStop(0,'rgba(0,0,0,0)');shade.addColorStop(1,'rgba(0,0,0,.78)');ctx.fillStyle=shade;ctx.fillRect(0,0,w,h);
    }}else{
      ctx.fillStyle='rgba(255,255,255,.12)';ctx.textAlign='center';ctx.font=`600 ${Math.max(20,w*.055)}px system-ui`;ctx.fillText('FRUYX TEMPLATE STUDIO',w/2,h/2);
    }
    const title=titleInput.value.trim(),sub=subInput.value.trim();
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=14;
    const base=Math.max(24,Math.min(w*.075,54));
    if(title){ctx.font=`800 ${base}px system-ui`;wrapText(ctx,title,w*.82,h*.76,base*1.2)}
    if(sub){ctx.font=`500 ${Math.max(16,base*.48)}px system-ui`;wrapText(ctx,sub,w*.82,h*.86,base*.75)}
    ctx.shadowBlur=0;ctx.fillStyle='rgba(255,255,255,.8)';ctx.font=`600 ${Math.max(11,w*.022)}px system-ui`;ctx.fillText('FRUYX',w/2,h*.95);
  }
  function wrapText(c,text,maxWidth,y,lineHeight){const words=text.split(/\s+/);let line='',lines=[];for(const word of words){const test=line?line+' '+word:word;if(c.measureText(test).width>maxWidth&&line){lines.push(line);line=word}else line=test}if(line)lines.push(line);const start=y-(lines.length-1)*lineHeight/2;lines.forEach((v,i)=>c.fillText(v,wCenter(),start+i*lineHeight))}
  function wCenter(){return canvas.width/2}
  function refreshList(){
    count.textContent=photos.length+' FOTO'+(photos.length===1?'':'');
    listBox.innerHTML=photos.length?photos.map((p,i)=>`<div class="fx-file-row"><img src="${p.url}" alt=""><span>${esc(p.name)}</span><button type="button" data-fx-up="${i}" aria-label="Geser foto ke atas" ${i===0?'disabled':''}>↑</button><button type="button" data-fx-down="${i}" aria-label="Geser foto ke bawah" ${i===photos.length-1?'disabled':''}>↓</button><button type="button" data-fx-remove="${i}" aria-label="Hapus foto">×</button></div>`).join(''):'<span class="fx-empty">Belum ada foto yang dipilih.</span>';
    draw(0,0);
  }
  filesInput.addEventListener('change',()=>{
    const chosen=Array.from(filesInput.files||[]).slice(0,20-photos.length);
    if(!chosen.length)return;
    chosen.forEach(file=>{
      if(!/^image\/(jpeg|png|webp|gif)$/.test(file.type)){setStatus('Ada file yang formatnya tidak didukung.',true);return}
      if(file.size>12*1024*1024){setStatus('Ukuran tiap foto maksimal 12 MB.',true);return}
      const url=URL.createObjectURL(file),img=new Image();img.onload=()=>{photos.push({name:file.name,url,img});refreshList();setStatus('Foto siap digunakan.')};img.onerror=()=>{URL.revokeObjectURL(url);setStatus('Salah satu foto tidak bisa dibaca.',true)};img.src=url;
    });
    filesInput.value='';
  });
  listBox.addEventListener('click',e=>{const up=e.target.closest('[data-fx-up]'),down=e.target.closest('[data-fx-down]'),del=e.target.closest('[data-fx-remove]');if(up||down){const i=Number((up||down).dataset[up?'fxUp':'fxDown']),j=i+(up?-1:1);if(j>=0&&j<photos.length){[photos[i],photos[j]]=[photos[j],photos[i]];refreshList()}return}if(del){const i=Number(del.dataset.fxRemove);if(photos[i])URL.revokeObjectURL(photos[i].url);photos.splice(i,1);refreshList()}});
  [titleInput,subInput,styleInput].forEach(el=>el.addEventListener('input',()=>draw(0,0)));
  ratioInput.addEventListener('change',fitCanvas);
  $('#fx_clear').addEventListener('click',()=>{photos.forEach(p=>URL.revokeObjectURL(p.url));photos=[];titleInput.value='';subInput.value='';refreshList();setStatus('Editor sudah direset.')});
  exportBtn.addEventListener('click',async()=>{
    if(busy)return;
    if(!photos.length){setStatus('Pilih minimal satu foto terlebih dahulu.',true);return}
    if(!window.MediaRecorder||!canvas.captureStream){setStatus('Browser ini belum mendukung ekspor video. Coba Chrome versi terbaru.',true);return}
    const mime=['video/mp4;codecs=h264','video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].find(x=>MediaRecorder.isTypeSupported(x));
    if(!mime){setStatus('Format ekspor video tidak didukung browser ini.',true);return}
    busy=true;exportBtn.disabled=true;setStatus('Menyiapkan video... jangan tutup halaman.');
    const stream=canvas.captureStream(30),chunks=[],rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:4500000});
    const perPhoto=Number(durationInput.value)*1000,total=perPhoto*photos.length,start=performance.now();let raf=0;
    rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
    rec.onerror=()=>{cancelAnimationFrame(raf);stream.getTracks().forEach(x=>x.stop());busy=false;exportBtn.disabled=false;setStatus('Gagal membuat video. Coba kurangi jumlah atau ukuran foto.',true)};
    rec.onstop=()=>{
      cancelAnimationFrame(raf);stream.getTracks().forEach(x=>x.stop());busy=false;exportBtn.disabled=false;
      if(!chunks.length){setStatus('Video kosong. Coba lagi.',true);return}
      const blob=new Blob(chunks,{type:mime}),ext=mime.includes('mp4')?'mp4':'webm',url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='FRUYX-template.'+ext;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);setStatus('Video selesai dibuat ('+ext.toUpperCase()+'). File tersimpan melalui unduhan browser.');
    };
    rec.start(500);
    function frame(now){const elapsed=now-start;if(elapsed>=total){draw(photos.length-1,1);if(rec.state!=='inactive')rec.stop();return}const idx=Math.min(photos.length-1,Math.floor(elapsed/perPhoto)),prog=(elapsed%perPhoto)/perPhoto;draw(idx,prog);setStatus('Mengekspor... '+Math.min(100,Math.floor(elapsed/total*100))+'%');raf=requestAnimationFrame(frame)}
    raf=requestAnimationFrame(frame);
  });
  fitCanvas();refreshList();ic();
}

/* ===== animasi scroll & router ===== */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
const rev=()=>$$('.rv:not(.in)').forEach(e=>io.observe(e));
function route(){
  kreq++;
  $$('body>.sheet').forEach(x=>x.remove());document.body.style.overflow='';
  const p=location.hash.slice(2).split('/');
  ARGS=p.slice(1).map(x=>{try{return decodeURIComponent(x)}catch{return x}});
  if(!Auth.user()&&p[0]!=='masuk'&&p[0]!=='daftar'){location.replace(Object.keys(Auth.db()).length?'#/masuk':'#/daftar');return}
  const t=T.find(x=>x.id===p[0]);
  try{window.scrollTo({top:0,behavior:p[0]==='komik'?'instant':'smooth'})}catch{window.scrollTo(0,0)}
  if(t&&t.kind==='template-studio'){templateStudio(t);Auth.track(t.id)}else if(t){tool(t);Auth.track(t.id)}else if(PG[p[0]])PG[p[0]](p[0]);else home();
  view.classList.remove('pg');void view.offsetWidth;view.classList.add('pg');
  ic();rev();uiSync();
}
addEventListener('hashchange',route);

/* ===== event ===== */
document.addEventListener('click',async e=>{
  const el=e.target.closest('[data-a],[data-up],[data-paste],[data-c],[data-back]');
  if(!el)return;
  const d=el.dataset;
  if('back' in d){location.hash='#/';return}
  if(d.c){cat=d.c;$$('.chip').forEach(c=>c.classList.toggle('on',c.dataset.c===cat));list();return}
  if(d.a==='rt'){const bx=el.closest('.rdf');if(!bx)return;const im=document.createElement('img');im.className='rd';im.alt='';im.referrerPolicy='no-referrer';im.dataset.o=d.u;im.dataset.i=d.i;im.onload=()=>im.classList.add('ld');im.onerror=()=>imgFail(im);im.src=d.u;bx.replaceWith(im);return}
  if(d.a==='dl')return dl(d.u,d.n,el);
  if(d.a==='hls')return hlsDl(d.u,d.n,el);
  if(d.a==='cp'){try{await navigator.clipboard.writeText(d.u);toast('Disalin')}catch{prompt('Salin:',d.u)}return}
  if(d.paste){try{const s=await navigator.clipboard.readText();$('#f_'+d.paste).value=s.trim()}catch{toast('Izin clipboard ditolak')}return}
  if(d.up){
    const fi=document.createElement('input');fi.type='file';fi.accept=d.acc||'image/*';
    fi.onchange=async()=>{
      const f=fi.files[0];if(!f)return;
      if(d.acc&&f.type&&f.type!==d.acc){toast('Pilih file PNG');return}
      const old=el.innerHTML;el.disabled=true;el.innerHTML=SP+' Upload...';ic();
      try{const u=await upload(f);const inp=$('#f_'+d.up);inp.value=u;inp.classList.remove('er');inp.dispatchEvent(new Event('input',{bubbles:true}));toast('Upload berhasil')}
      catch(er){toast(er.message)}
      finally{el.disabled=false;el.innerHTML=old;ic()}
    };
    fi.click();
  }
});
document.addEventListener('input',e=>{
  const el=e.target;
  if(el.id==='q'){q=el.value;list();return}
  if(el.id&&el.id.startsWith('f_')){
    const pv=$('#pv_'+el.id.slice(2));
    if(pv)pv.innerHTML=/^https?:\/\//.test(el.value)?`<img src="${esc(el.value)}" referrerpolicy="no-referrer" onerror="this.remove()">`:'';
  }
});
document.addEventListener('change',e=>{
  const el=e.target;
  if(el.id==='qs')$$('audio[data-ay]').forEach(a=>{
    const s=((curAyat[a.dataset.ay]||{}).audio||{})[el.value];
    if(s){a.pause();a.src=s;a.load()}
  });
});
document.addEventListener('toggle',e=>{
  const d=e.target;
  if(d.matches&&d.matches('details[data-i]')&&d.open){
    const b=$('.tf',d);
    if(b&&!b.textContent)b.textContent=(curAyat[d.dataset.i]||{}).tafsir||'';
  }
},true);
document.documentElement.classList.add('d');
(async()=>{
  await loadCustomTools();
  ic();route();ping();
})();

/* ===== LAB JAVASCRIPT: utilitas lokal, tanpa mengirim input ke server ===== */
function jsLab(t){
  view.innerHTML=`<section class="pn">${head(t)}
    <p style="margin:-5px 0 16px">Semua proses berjalan di browser perangkat ini. Data yang dimasukkan tidak dikirim ke server.</p>
    <div class="fl"><label>Fungsi</label><select id="jl_mode">
      <option value="json">JSON Formatter / Validator</option>
      <option value="b64e">Base64 Encode</option><option value="b64d">Base64 Decode</option>
      <option value="url">URL Encode / Decode</option><option value="jwt">JWT Decoder</option>
      <option value="sha">SHA-256 Hash</option><option value="regex">Regex Tester</option>
    </select></div>
    <div class="fl"><label id="jl_label">Input JSON</label><textarea id="jl_input" rows="8" placeholder='{"nama":"FRUYX","status":true}'></textarea></div>
    <div class="fl" id="jl_flags" hidden><label>Opsi URL</label><select id="jl_urlmode"><option value="enc">Encode</option><option value="dec">Decode</option></select></div>
    <div class="fl" id="jl_regex" hidden><label>Pattern regex</label><input id="jl_pattern" placeholder="contoh: [A-Z]+"><label style="margin-top:10px">Flags</label><input id="jl_flagsin" value="gi" placeholder="gi"></div>
    <button class="b p" id="jl_run" type="button"><i data-lucide="play"></i>Jalankan</button>
    <div class="res"><div class="sec">HASIL</div><pre id="jl_output" style="white-space:pre-wrap;word-break:break-word;background:var(--in);border:1px solid var(--ln);border-radius:12px;padding:14px;min-height:90px;overflow:auto">Hasil akan muncul di sini.</pre>
    <button class="b sm" id="jl_copy" type="button"><i data-lucide="copy"></i>Salin hasil</button></div>
  </section>`;
  const mode=$('#jl_mode'),input=$('#jl_input'),label=$('#jl_label'),flags=$('#jl_flags'),regex=$('#jl_regex'),out=$('#jl_output');
  function sync(){
    const m=mode.value;
    label.textContent=({json:'Input JSON',b64e:'Teks untuk Base64',b64d:'Base64 untuk di-decode',url:'Teks atau URL',jwt:'JWT token (header.payload.signature)',sha:'Teks untuk SHA-256',regex:'Teks yang akan diuji'})[m];
    flags.hidden=m!=='url';regex.hidden=m!=='regex';
    input.placeholder=m==='json'?'{"nama":"FRUYX"}':m==='jwt'?'eyJhbGciOi...':m==='regex'?'Masukkan teks untuk dicocokkan':'Masukkan teks di sini...';
  }
  mode.onchange=sync;sync();
  $('#jl_run').onclick=async()=>{
    try{
      const v=input.value,m=mode.value;let result='';
      if(m==='json'){const obj=JSON.parse(v);result=JSON.stringify(obj,null,2)}
      else if(m==='b64e'){result=btoa(unescape(encodeURIComponent(v)))}
      else if(m==='b64d'){result=decodeURIComponent(escape(atob(v.trim())))}
      else if(m==='url'){result=$('#jl_urlmode').value==='enc'?encodeURIComponent(v):decodeURIComponent(v)}
      else if(m==='jwt'){
        const parts=v.trim().split('.');if(parts.length!==3)throw new Error('Format JWT harus memiliki tiga bagian.');
        const dec=s=>JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/_/g,'/').padEnd(Math.ceil(s.length/4)*4,'=')))));
        result='HEADER\\n'+JSON.stringify(dec(parts[0]),null,2)+'\\n\\nPAYLOAD\\n'+JSON.stringify(dec(parts[1]),null,2)+'\\n\\nCatatan: isi token hanya di-decode, tanda tangan tidak diverifikasi.';
      }
      else if(m==='sha'){const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v));result=[...new Uint8Array(digest)].map(x=>x.toString(16).padStart(2,'0')).join('')}
      else if(m==='regex'){
        const pattern=$('#jl_pattern').value,fl=$('#jl_flagsin').value;
        if(pattern.length>300||v.length>20000)throw new Error('Batas pattern 300 karakter dan teks 20.000 karakter.');
        const re=new RegExp(pattern,fl);const matches=[...v.matchAll(new RegExp(re.source,re.flags.includes('g')?re.flags:re.flags+'g'))];
        result=matches.length?matches.map((x,i)=>`${i+1}. "${x[0]}" — indeks ${x.index}`).join('\\n'):`Tidak ada kecocokan.`;
      }
      out.textContent=result;
    }catch(err){out.textContent='ERROR: '+err.message}
  };
  $('#jl_copy').onclick=async()=>{try{await navigator.clipboard.writeText(out.textContent);toast('Hasil disalin')}catch{prompt('Salin hasil:',out.textContent)}};
  ic();
}

/* ===== BILIBILI HUB: pencarian dan pembuka halaman resmi ===== */
function bilibiliHub(t){
  view.innerHTML=`<section class="pn">${head(t)}
    <p style="margin:-5px 0 16px">Cari anime atau video melalui halaman resmi Bilibili. Hasil dan pemutaran dibuka di situs Bilibili.</p>
    <form id="bh_search"><div class="fl"><label>Kata kunci</label><input id="bh_q" maxlength="120" placeholder="Cari anime atau video..." required></div><button class="b p"><i data-lucide="search"></i>Cari di Bilibili</button></form>
    <div class="sec">BUKA BERDASARKAN TAUTAN</div>
    <form id="bh_open"><div class="fl"><label>URL atau ID Bilibili</label><input id="bh_url" maxlength="500" placeholder="https://www.bilibili.tv/en/video/... atau /play/... " required></div><button class="b" style="width:100%"><i data-lucide="external-link"></i>Buka halaman</button></form>
    <div class="li" style="margin-top:14px"><i data-lucide="info"></i><div class="g1"><b>Info kompatibilitas</b><p>Modul Bilibili di ZIP memakai Node.js dan permintaan server. Versi HTML ini menyediakan pencarian dan navigasi resmi tanpa mengklaim fungsi unduh server-side yang belum terpasang.</p></div></div>
  </section>`;
  $('#bh_search').onsubmit=e=>{e.preventDefault();const q=$('#bh_q').value.trim();if(q)window.open('https://www.bilibili.tv/en/search-result?q='+encodeURIComponent(q),'_blank','noopener')};
  $('#bh_open').onsubmit=e=>{
    e.preventDefault();let raw=$('#bh_url').value.trim();
    if(/^\d+$/.test(raw))raw='https://www.bilibili.tv/en/video/'+raw;
    if(!/^https:\/\/www\.bilibili\.tv\/(en\/)?(video|play)\//i.test(raw)){toast('Masukkan URL video/play Bilibili yang valid');return}
    window.open(raw,'_blank','noopener');
  };
  ic();
}

/* ===== ADMIN: login + kelola tools lewat backend (database beneran) ===== */
const ATK='fruyx_admin_token';
function adminToken(){return localStorage.getItem(ATK)||''}
function setAdminToken(tok){tok?localStorage.setItem(ATK,tok):localStorage.removeItem(ATK)}
async function api(path,opts={}){
  const headers=Object.assign({'Content-Type':'application/json'},opts.headers||{});
  const tok=adminToken();if(tok)headers.Authorization='Bearer '+tok;
  const r=await fetch(path,Object.assign({},opts,{headers}));
  let j={};try{j=await r.json()}catch{}
  if(!r.ok)throw new Error(j.error||('Error '+r.status));
  return j;
}

function adminPage(t){
  adminToken()?adminPanel(t):adminLogin(t);
}

function adminLogin(t){
  view.innerHTML=`<section class="pn">${head(t)}
    <p style="margin:-5px 0 16px">Masuk sebagai admin untuk mengelola tools.</p>
    <form id="lg_f">
      <div class="fl"><label>Username</label><input id="lg_u" required autocomplete="username"></div>
      <div class="fl"><label>Password</label><input id="lg_p" type="password" required autocomplete="current-password"></div>
      <button class="b p" type="submit"><i data-lucide="log-in"></i>Masuk</button>
    </form>
    <div id="lg_err"></div>
  </section>`;
  $('#lg_f').onsubmit=async e=>{
    e.preventDefault();
    const u=$('#lg_u').value.trim(),p=$('#lg_p').value;
    $('#lg_err').innerHTML='';
    try{
      const j=await api('/api/auth/login',{method:'POST',body:JSON.stringify({username:u,password:p})});
      setAdminToken(j.token);
      toast('Berhasil masuk sebagai '+j.username);
      adminPanel(t);
    }catch(err){
      $('#lg_err').innerHTML=`<div class="err"><i data-lucide="triangle-alert"></i><span class="g1">${esc(err.message)}</span></div>`;ic();
    }
  };
  ic();
}

async function adminPanel(t,editing=null){
  view.innerHTML=`<section class="pn">${head(t)}
    <div class="row" style="margin:-5px 0 16px">
      <p style="margin:0">Masuk sebagai admin. Perubahan langsung tersimpan di database server &mdash; kelihatan oleh semua pengunjung.</p>
      <button class="b sm" id="ad_logout" type="button" style="margin-left:auto"><i data-lucide="log-out"></i>Keluar</button>
    </div>
    <form id="ad_f">
      <input type="hidden" id="ad_id" value="${editing?esc(editing.id):''}">
      <div class="fl"><label>Nama Tool</label><input id="ad_name" required value="${editing?esc(editing.name):''}" placeholder="Contoh: Cek IP Publik"></div>
      <div class="fl"><label>Kategori</label><input id="ad_cat" required list="ad_cats" value="${editing?esc(editing.category):''}" placeholder="Tools"><datalist id="ad_cats">${CATS.filter(c=>c!=='Semua').map(c=>`<option value="${esc(c)}">`).join('')}</datalist></div>
      <div class="fl"><label>Icon <span class="opt">(opsional, fallback ke ikon file)</span></label><input id="ad_icon" value="${editing?esc(editing.icon):'layers'}" placeholder="layers"></div>
      <div class="fl"><label>Jenis Tool</label><select id="ad_mode">
        <option value="json"${editing&&editing.kind==='json'?' selected':''}>API JSON (ambil & tampilkan data dari endpoint)</option>
        <option value="img"${editing&&editing.kind==='img'?' selected':''}>API Gambar (endpoint balikin file gambar langsung)</option>
        <option value="customjs"${editing&&editing.kind==='customjs'?' selected':''}>JavaScript Lokal (kode jalan di browser pengunjung)</option>
      </select></div>
      <div class="fl" id="ad_ep_wrap"><label>Endpoint <span class="opt">(path relatif ke API situs, atau URL penuh https://...)</span></label><input id="ad_ep" value="${editing?esc(editing.endpoint||''):''}" placeholder="/api/contoh  atau  https://api-lain.com/cek"></div>
      <div class="fl"><label>Input Fields <span class="opt">(JSON array; "k"=key, "l"=label, "ph"=placeholder)</span></label>
        <textarea id="ad_fields" rows="4">${esc(JSON.stringify(editing?editing.fields:[{k:'url',l:'Masukkan Link',ph:'https://...'}],null,0))}</textarea></div>
      <div class="fl" id="ad_js_wrap" hidden><label>Kode JavaScript <span class="opt">(dapat objek <code>v</code> = isi input, WAJIB return string)</span></label>
        <textarea id="ad_code" rows="8" placeholder="return 'Hasil: ' + esc(v.url);">${editing?esc(editing.js_code||editing.jsCode||''):''}</textarea></div>
      <button class="b p" type="submit"><i data-lucide="save"></i>${editing?'Update Tool':'Simpan Tool'}</button>
      ${editing?'<button class="b sm" id="ad_cancel" type="button"><i data-lucide="x"></i>Batal Edit</button>':''}
    </form>
    <div class="sec" style="margin-top:22px">TOOL DI DATABASE</div>
    <div id="ad_list"><p>Memuat...</p></div>
  </section>`;
  const mode=$('#ad_mode'),epWrap=$('#ad_ep_wrap'),jsWrap=$('#ad_js_wrap');
  const sync=()=>{const isJs=mode.value==='customjs';jsWrap.hidden=!isJs;epWrap.hidden=isJs};
  mode.onchange=sync;sync();

  $('#ad_logout').onclick=()=>{setAdminToken('');toast('Keluar dari admin');location.hash='#/masuk'};
  if(editing)$('#ad_cancel').onclick=()=>adminPanel(t);

  $('#ad_f').onsubmit=async e=>{
    e.preventDefault();
    const id=$('#ad_id').value;
    const name=$('#ad_name').value.trim(),category=$('#ad_cat').value.trim(),icon=$('#ad_icon').value.trim()||'layers',kind=mode.value;
    if(!name||!category){toast('Isi nama dan kategori dulu');return}
    let fields=[];
    try{fields=JSON.parse($('#ad_fields').value.trim()||'[]');if(!Array.isArray(fields))throw 0}
    catch{toast('Format Input Fields harus JSON array yang valid');return}
    const body={name,category,icon,kind,fields};
    if(kind==='customjs')body.jsCode=$('#ad_code').value.trim();
    else body.endpoint=$('#ad_ep').value.trim();
    try{
      if(id)await api('/api/admin/tools/'+id,{method:'PUT',body:JSON.stringify(body)});
      else await api('/api/admin/tools',{method:'POST',body:JSON.stringify(body)});
      toast('Tool tersimpan di database');
      loadAdminList(t);
      if(!id)e.target.reset();
      await loadCustomTools();
    }catch(err){toast(err.message)}
  };
  loadAdminList(t);
  ic();
}

async function loadAdminList(t){
  const box=$('#ad_list');if(!box)return;
  try{
    const j=await api('/api/admin/tools');
    const list=j.tools||[];
    box.innerHTML=list.length?list.map(x=>`<div class="li"><i data-lucide="${esc(x.icon||'layers')}"></i><div class="g1"><b>${esc(x.name)}</b><p>${esc(x.category)} · ${x.kind==='customjs'?'JS Lokal':x.kind==='img'?'API Gambar':'API JSON'}${x.enabled?'':' · nonaktif'}</p></div>
      <button class="b sm" data-edit="${esc(x.id)}" type="button"><i data-lucide="pen-tool"></i></button>
      <button class="b sm" data-toggle="${esc(x.id)}" data-en="${x.enabled?1:0}" type="button"><i data-lucide="${x.enabled?'eye':'eye-off'}"></i></button>
      <button class="b sm" data-del="${esc(x.id)}" type="button"><i data-lucide="trash"></i></button></div>`).join(''):'<p>Belum ada tool di database.</p>';
    box.onclick=async e=>{
      const ed=e.target.closest('[data-edit]'),tg=e.target.closest('[data-toggle]'),del=e.target.closest('[data-del]');
      if(ed){const row=list.find(x=>x.id===ed.dataset.edit);if(row)adminPanel(t,row);return}
      if(tg){
        try{await api('/api/admin/tools/'+tg.dataset.toggle,{method:'PUT',body:JSON.stringify({enabled:tg.dataset.en!=='1'})});loadAdminList(t);await loadCustomTools()}catch(err){toast(err.message)}
        return;
      }
      if(del){
        if(!confirm('Hapus tool ini dari database?'))return;
        try{await api('/api/admin/tools/'+del.dataset.del,{method:'DELETE'});toast('Tool dihapus');loadAdminList(t);await loadCustomTools()}catch(err){toast(err.message)}
      }
    };
    ic();
  }catch(err){
    if(String(err.message).includes('Token')){setAdminToken('');location.hash='#/masuk';return}
    box.innerHTML=`<div class="err"><i data-lucide="triangle-alert"></i><span class="g1">${esc(err.message)}</span></div>`;ic();
  }
}

/* ===== TOOL KUSTOM MODE JS: jalankan kode milik pembuatnya sendiri, lokal di browser ===== */
function customJsTool(t){
  view.innerHTML=`<section class="pn">${head(t)}
    <p style="margin:-5px 0 16px">Tool kustom (JavaScript lokal). Diproses di browser ini saja.</p>
    <form id="fm">${t.f.map(fld).join('')}<button class="b p" id="go" type="submit"><i data-lucide="play"></i>Jalankan</button></form>
    <div id="out"></div>
  </section>`;
  const fm=$('#fm'),out=$('#out');
  fm.onsubmit=async e=>{
    e.preventDefault();
    const v={};t.f.forEach(f=>{const el=$('#f_'+f.k);if(el)v[f.k]=el.value.trim()});
    try{
      const AsyncFunction=Object.getPrototypeOf(async function(){}).constructor;
      const fn=new AsyncFunction('v','esc',t.jsCode);
      const res=await fn(v,esc);
      const txt=typeof res==='string'?res:JSON.stringify(res,null,2);
      out.innerHTML=`<div class="res"><div class="sec">HASIL</div><pre style="white-space:pre-wrap;word-break:break-word;background:var(--in);border:1px solid var(--ln);border-radius:12px;padding:14px;min-height:60px">${typeof res==='string'?txt:esc(txt)}</pre></div>`;
    }catch(err){
      out.innerHTML=`<div class="err"><i data-lucide="triangle-alert"></i><span class="g1">Error kode JS: ${esc(err.message)}</span></div>`;
    }
    ic();
  };
  ic();
}


/* ===== FRUYX PLAYER: render kartu player (iOS/Spotify/vinyl/visualizer) jadi video MP4 ===== */
function toskyPlayer(t){
  view.innerHTML=`<section class="pn">${head(t)}
  <p style="margin:-5px 0 16px">Upload cover + audio, pilih gaya tampilan, lalu render jadi video MP4 (prosesnya di browser sendiri, tidak diupload ke server mana pun).</p>
  <div class="tosky-wrap">
  <style>
  .tosky-wrap{--tbg:var(--in);--tcard:var(--cd);--ttx:var(--fg);--tmut:var(--mut);--tbd:var(--ln);--tac:var(--ac);--tact:var(--dkf)}
  .tosky-wrap *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
  .tosky-wrap .stage{display:flex;justify-content:center;background:var(--tcard);border:1px solid var(--tbd);border-radius:18px;padding:10px}
  .tosky-wrap #pv{max-width:100%;max-height:54vh;width:auto;height:auto;border-radius:12px}
  .tosky-wrap .bar{display:flex;align-items:center;gap:10px;margin:10px 0}.tosky-wrap .bar input{flex:1}.tosky-wrap .bar span{font-size:12px;color:var(--tmut);min-width:84px;text-align:right}
  .tosky-wrap .pills{display:flex;gap:6px;overflow-x:auto;padding:2px 0 8px;scrollbar-width:none}.tosky-wrap .pills::-webkit-scrollbar{display:none}
  .tosky-wrap .pill,.tosky-wrap .tbtn,.tosky-wrap button{font:inherit;border:1px solid var(--tbd);background:var(--tcard);color:var(--ttx);border-radius:99px;padding:9px 14px;cursor:pointer;white-space:nowrap}
  .tosky-wrap .pill.on,.tosky-wrap .primary,.tosky-wrap #play{background:var(--tac);color:var(--tact);border-color:var(--tac);font-weight:700}
  .tosky-wrap #play{width:42px;height:42px;padding:0;font-size:15px}
  .tosky-wrap .trow{display:flex;gap:8px;margin-bottom:10px}.tosky-wrap .trow>*{flex:1;text-align:center}
  .tosky-wrap .tsec{background:var(--tcard);border:1px solid var(--tbd);border-radius:16px;padding:12px;margin-bottom:10px}
  .tosky-wrap .tsec h3{margin:0 0 8px;font-size:12px;color:var(--tmut);text-transform:uppercase;letter-spacing:.06em}
  .tosky-wrap label{display:block;font-size:12px;color:var(--tmut);margin:8px 0 3px}
  .tosky-wrap input[type=text],.tosky-wrap input[type=number],.tosky-wrap select{width:100%;padding:10px;border-radius:12px;border:1px solid var(--tbd);background:var(--tbg);color:var(--ttx);font:inherit}
  .tosky-wrap .g2{display:grid;grid-template-columns:1fr 1fr;gap:8px}
  .tosky-wrap .primary{width:100%;padding:14px;font-size:15px;border-radius:16px}
  .tosky-wrap #ov{position:fixed;inset:0;background:rgba(0,0,0,.8);display:none;align-items:center;justify-content:center;padding:24px;z-index:9}
  .tosky-wrap #ov>div{background:var(--tcard);border-radius:20px;padding:20px;width:100%;max-width:340px;text-align:center}
  .tosky-wrap .pb{height:8px;border-radius:9px;background:var(--tbd);overflow:hidden;margin:12px 0}.tosky-wrap .pb b{display:block;height:100%;width:0;background:var(--tac)}
  .tosky-wrap #res{display:none}.tosky-wrap #res video{width:100%;max-height:50vh;border-radius:12px;background:#000}.tosky-wrap #res a{display:block;text-align:center;text-decoration:none;margin-top:8px}
  </style>
  <div class="stage"><canvas id="pv"></canvas></div>
  <div class="bar"><button id="play" type="button">▶</button><input type="range" id="seek" min="0" max="1000" value="0"><span id="tm">0:00 / 0:00</span></div>
  <div class="pills" id="themes"></div>
  <div class="trow"><label class="tbtn">Cover<input type="file" id="fc" accept="image/*" hidden></label><label class="tbtn">Sound<input type="file" id="fa" accept="audio/*,video/*" hidden></label></div>
  <div class="tsec"><h3>Detail lagu</h3>
  <label>Nama sound</label><input type="text" id="ti" value="Without Me">
  <div class="g2"><div><label>Artis</label><input type="text" id="ar" value="Eminem"></div><div><label>Album</label><input type="text" id="al" value="The Eminem Show"></div></div>
  <div class="g2"><div><label>Logo dan merk HP</label><select id="br"></select></div><div><label>Lencana E</label><select id="ex"><option value="1">Tampil</option><option value="0">Sembunyi</option></select></div></div>
  <div id="cuw" style="display:none"><label>Teks perangkat custom</label><input type="text" id="cu" placeholder="Contoh: ROG Phone 8"></div>
  <label>Volume tampilan</label><input type="range" id="vo" min="0" max="1" step="0.01" value="0.85" style="width:100%">
  </div>
  <div class="tsec"><h3>Pengaturan render</h3>
  <div class="g2"><div><label>Ukuran / rasio</label><select id="r"><option value="9:16">9:16 Story, Reels, TikTok</option><option value="4:5">4:5 Feed</option><option value="1:1">1:1 Kotak</option><option value="3:4">3:4</option><option value="16:9">16:9 YouTube</option></select></div>
  <div><label>Resolusi grafik</label><select id="tq"><option value="360">Rendah 360p (paling ringan)</option><option value="540">Sedang 540p</option><option value="720" selected>HD 720p (disarankan)</option><option value="1080">Full HD 1080p</option></select></div></div>
  <div class="g2"><div><label>FPS</label><select id="fps"><option value="24">24 (ringan)</option><option value="30" selected>30</option></select></div><div><label>Mulai dari (detik)</label><input type="number" id="st" value="0" min="0"></div></div>
  <label>Durasi (detik) — 0 berarti sepanjang audio</label><input type="number" id="ln" value="0" min="0">
  </div>
  <button class="primary" id="go" type="button">Render MP4</button>
  <div id="res" class="tsec" style="margin-top:10px"><video id="rv" controls playsinline></video><a class="tbtn" id="dl">Download MP4</a><p id="ri" style="font-size:12px;color:var(--tmut);text-align:center;margin:8px 0 0"></p></div>
  <div id="ov"><div><b>Merender video...</b><p id="os" style="font-size:12px;color:var(--tmut)">Mulai</p><div class="pb"><b id="of"></b></div><button id="cn" type="button">Batal</button></div></div>
  <audio id="au" preload="auto"></audio>
  </div>
  </section>`;
  (function(){
  const $=i=>document.getElementById(i),sleep=ms=>new Promise(r=>setTimeout(r,ms)),mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
  const fmt=s=>{s=Math.max(0,s|0);return(s/60|0)+':'+String(s%60).padStart(2,'0')};
  const FONT='"Instrument Sans",system-ui,-apple-system,sans-serif';
  const APPLE=new Path2D("M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.67-.81 1.12-1.94 1-3.08-.96.04-2.13.64-2.82 1.45-.61.7-.15 1.85-1.02 2.97 1.07.08 2.17-.53 2.84-1.34z");
  const BR=[['iphone','iPhone',''],['samsung','Samsung Galaxy','S'],['xiaomi','Xiaomi','mi'],['redmi','Redmi','R'],['poco','POCO','POCO'],['oppo','OPPO','oppo'],['vivo','vivo','vivo'],['realme','realme','r'],['infinix','Infinix','IX'],['tecno','TECNO','T'],['itel','itel','itel'],['rog','ROG Phone','ROG'],['pixel','Google Pixel','G'],['huawei','HUAWEI','HW'],['sony','Sony Xperia','SONY'],['custom','My Phone','HP'],['none','Tanpa label','']];
  const TH={
  ios:{n:'iOS Dark',fill:'rgba(24,24,27,.8)',fg:'#fff',r:.11,acc:'#fff'},
  light:{n:'iOS Light',fill:'rgba(255,255,255,.8)',fg:'#111',r:.11,acc:'#111',light:1},
  nexa:{n:'Nexa Glass',fill:'rgba(22,19,17,.7)',fg:'#fff',r:.09,acc:'#fff',nexa:1},
  spotify:{n:'Spotify',fill:'rgba(14,14,16,.93)',fg:'#fff',r:.06,acc:'#1DB954'},
  vinyl:{n:'Vinyl',fill:'rgba(18,18,21,.86)',fg:'#fff',r:.1,acc:'#fff',vinyl:1},
  avee:{n:'Avee Visualizer',fill:'rgba(13,14,18,.82)',fg:'#fff',r:.1,acc:'#38bdf8',avee:1}};
  const S={theme:'ios',brand:'iphone',custom:'',ex:1,title:'Without Me',artist:'Eminem',album:'The Eminem Show',vol:.85,buf:null,img:null,ver:0,pb:null};
  const au=$('au'),pv=$('pv'),pc=pv.getContext('2d');
  let busy=false,cancel=false,drag=false;
  // artwork bawaan
  (function(){const c=mk(600,600),g=c.getContext('2d'),l=g.createLinearGradient(0,0,600,600);l.addColorStop(0,'#5c1111');l.addColorStop(.5,'#9a1c1c');l.addColorStop(1,'#1c0808');g.fillStyle=l;g.fillRect(0,0,600,600);for(let i=0;i<600;i+=30){g.fillStyle=i%60?'rgba(255,255,255,.04)':'rgba(0,0,0,.2)';g.fillRect(i,0,15,600)}g.fillStyle='#fff';g.textAlign='center';g.font='800 64px '+FONT;g.fillText('FRUYX',300,300);g.font='600 20px '+FONT;g.fillStyle='rgba(255,255,255,.75)';g.fillText('PLAYER',300,340);S.img=c})();
  // FFT untuk spektrum (deterministik, tidak bergantung real-time)
  const FN=512,re=new Float32Array(FN),im=new Float32Array(FN);
  function fft(){const n=FN;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t}}
  for(let L=2;L<=n;L<<=1){const a=-2*Math.PI/L,wr=Math.cos(a),wi=Math.sin(a);for(let i=0;i<n;i+=L){let cr=1,ci=0;for(let k=0;k<L/2;k++){const x=i+k,y=x+L/2,xr=re[y]*cr-im[y]*ci,xi=re[y]*ci+im[y]*cr;re[y]=re[x]-xr;im[y]=im[x]-xi;re[x]+=xr;im[x]+=xi;const tt=cr*wr-ci*wi;ci=cr*wi+ci*wr;cr=tt}}}}
  function bars(t){const pb=S.pb||(S.pb=new Array(32).fill(0)),d=S.buf&&S.buf.getChannelData(0);
  if(d){const s=Math.floor(t*S.buf.sampleRate)-FN/2;for(let i=0;i<FN;i++){re[i]=(d[s+i]||0)*(.5-.5*Math.cos(2*Math.PI*i/FN));im[i]=0}fft()}
  for(let i=0;i<32;i++){let v=.12+.05*Math.sin(t*4+i);if(d){const k=1+Math.floor(Math.pow(i/32,1.7)*90);v=Math.min(1,Math.sqrt(Math.hypot(re[k],im[k])/FN*8)*1.6)}pb[i]=Math.max(v,pb[i]*.84)}return pb}
  // helper gambar
  const rr=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r)};
  function cover(c,m,x,y,w,h){const mw=m.naturalWidth||m.width,mh=m.naturalHeight||m.height,s=Math.max(w/mw,h/mh);c.drawImage(m,x+(w-mw*s)/2,y+(h-mh*s)/2,mw*s,mh*s)}
  const tri=(c,x,y,s,d)=>{c.beginPath();c.moveTo(x,y-s);c.lineTo(x+d*s*1.3,y);c.lineTo(x,y+s);c.closePath();c.fill()};
  function fit(c,s,mw){if(c.measureText(s).width<=mw)return s;while(s.length>2&&c.measureText(s+'…').width>mw)s=s.slice(0,-1);return s+'…'}
  let bgK='',bgC;
  function bgFor(W,H){const L=!!TH[S.theme].light,k=W+'x'+H+'_'+S.ver+L;if(k===bgK)return bgC;bgK=k;
  const sw=Math.max(12,W>>5),sh=Math.max(12,Math.round(sw*H/W)),s=mk(sw,sh);cover(s.getContext('2d'),S.img,-sw*.1,-sh*.1,sw*1.2,sh*1.2);
  const m=mk(W>>2,H>>2),mc=m.getContext('2d');mc.imageSmoothingQuality='high';mc.drawImage(s,0,0,m.width,m.height);
  bgC=mk(W,H);const g=bgC.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(m,0,0,W,H);g.fillStyle=L?'rgba(255,255,255,.28)':'rgba(0,0,0,.45)';g.fillRect(0,0,W,H);return bgC}
  function brand(c,x,y,u,col){if(S.brand==='none')return;const b=BR.find(v=>v[0]===S.brand),label=S.brand==='custom'?(S.custom||b[1]):b[1];c.fillStyle=col;c.strokeStyle=col;let ox=0;
  if(S.brand==='iphone'){c.save();c.translate(x-u*.3,y-u*3);c.scale(u*.15,u*.15);c.fill(APPLE);c.restore();ox=u*4.2}
  else{c.font=`800 ${u*2.2}px ${FONT}`;const w=Math.max(u*3.8,c.measureText(b[2]).width+u*1.6);c.lineWidth=u*.3;rr(c,x,y-u*3,w,u*3.6,u*.9);c.stroke();c.textAlign='center';c.fillText(b[2],x+w/2,y-u*.4);ox=w+u*1.2}
  c.textAlign='left';c.font=`500 ${u*3.1}px ${FONT}`;c.fillText(label,x+ox,y)}
  // ===== Satu fungsi gambar untuk preview DAN render video =====
  function draw(c,W,H,t,playing){
  const th=TH[S.theme],dur=S.buf?S.buf.duration:180,fg=th.fg,sec=th.light?'rgba(17,17,17,.55)':'rgba(255,255,255,.58)',trk=th.light?'rgba(17,17,17,.16)':'rgba(255,255,255,.22)';
  c.drawImage(bgFor(W,H),0,0);
  const bs=th.avee?bars(t):null,bass=bs?(bs[0]+bs[1]+bs[2])/3:0;
  const cw=Math.min(W*.86,H*.88/1.58),ch=cw*1.58,cx=(W-cw)/2,cy=(H-ch)/2,u=cw/100,p=7.5*u,a=cw-2*p,ax=cx+p,ay=cy+p;
  c.save();c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=cw*.1;c.shadowOffsetY=cw*.04;rr(c,cx,cy,cw,ch,cw*th.r);c.fillStyle=th.fill;c.fill();c.restore();
  rr(c,cx,cy,cw,ch,cw*th.r);c.lineWidth=Math.max(1,u*.25);c.strokeStyle=th.light?'rgba(255,255,255,.9)':'rgba(255,255,255,.1)';c.stroke();
  // artwork
  if(th.vinyl){const R=a*.47;c.save();c.translate(ax+a/2,ay+a/2);c.rotate(t*.96);c.fillStyle='#0c0c0e';c.beginPath();c.arc(0,0,R,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.06)';c.lineWidth=u*.3;for(let r=R*.58;r<R*.96;r+=u*1.2){c.beginPath();c.arc(0,0,r,0,7);c.stroke()}
  c.save();c.beginPath();c.arc(0,0,R*.52,0,7);c.clip();cover(c,S.img,-R*.52,-R*.52,R*1.04,R*1.04);c.restore();c.fillStyle='#09090b';c.beginPath();c.arc(0,0,u*1.8,0,7);c.fill();c.restore()}
  else{const z=1+bass*.06,s=a*z;c.save();rr(c,ax,ay,a,a,u*5.5);c.clip();cover(c,S.img,ax-(s-a)/2,ay-(s-a)/2,s,s);
  if(bs){const g=c.createLinearGradient(0,ay+a*.6,0,ay+a);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.8)');c.fillStyle=g;c.fillRect(ax,ay+a*.6,a,a*.4);
  const gp=u*.8,bw=(a-u*6-31*gp)/32;for(let i=0;i<32;i++){const h=Math.max(u*.8,bs[i]*a*.3),x=ax+u*3+i*(bw+gp),y=ay+a-u*3-h,gr=c.createLinearGradient(0,y,0,ay+a);gr.addColorStop(0,'#38bdf8');gr.addColorStop(1,'#fff');c.fillStyle=gr;rr(c,x,y,bw,h,bw/2);c.fill()}}
  c.restore()}
  const y0=ay+a+5*u;c.textBaseline='alphabetic';
  if(th.nexa){c.fillStyle=sec;for(let i=-1;i<2;i++){c.beginPath();c.arc(cx+cw/2+i*u*3,y0-u*1.5,u*.5,0,7);c.fill()}}
  brand(c,ax,y0+u*3.6,u,sec);
  // judul + lencana E
  c.fillStyle=fg;c.font=`700 ${u*5.2}px ${FONT}`;c.textAlign='left';const tw=a-(S.ex?u*6.5:0)-(th.nexa?u*9:0),ttl=fit(c,S.title||'Untitled',tw);c.fillText(ttl,ax,y0+u*10.4);
  if(S.ex){const bx=ax+c.measureText(ttl).width+u*1.4;rr(c,bx,y0+u*6.6,u*4,u*4,u*.8);c.fill();c.fillStyle=th.light?'#fff':'#0a0a0a';c.font=`800 ${u*2.8}px ${FONT}`;c.textAlign='center';c.fillText('E',bx+u*2,y0+u*9.6);c.textAlign='left'}
  if(th.nexa){c.fillStyle=fg;for(let i=0;i<4;i++){const h=u*(1.2+((i*7+(t*6|0))%4)*.6);rr(c,ax+a-u*7+i*u*1.7,y0+u*10.4-h,u*1,h,u*.4);c.fill()}}
  c.fillStyle=sec;c.font=`400 ${u*4.2}px ${FONT}`;c.fillText(fit(c,[S.artist,S.album].filter(Boolean).join(' — ')||'Unknown Artist',a),ax,y0+u*16);
  // progress
  const ry=y0+u*21,ratio=Math.max(0,Math.min(1,t/dur));rr(c,ax,ry,a,u*1.3,u);c.fillStyle=trk;c.fill();if(ratio>0){rr(c,ax,ry,Math.max(u*1.3,a*ratio),u*1.3,u);c.fillStyle=th.acc;c.fill()}
  c.fillStyle=sec;c.font=`500 ${u*3.1}px ${FONT}`;c.fillText(fmt(t),ax,y0+u*28);c.textAlign='right';c.fillText('-'+fmt(dur-t),ax+a,y0+u*28);c.textAlign='left';
  // kontrol
  const my=y0+u*40,mx=cx+cw/2,s=u*3.6;c.fillStyle=fg;
  if(playing){c.fillRect(mx-u*3.6,my-u*5,u*2.8,u*10);c.fillRect(mx+u*.8,my-u*5,u*2.8,u*10)}else{c.beginPath();c.moveTo(mx-u*3,my-u*5.5);c.lineTo(mx+u*5,my);c.lineTo(mx-u*3,my+u*5.5);c.fill()}
  let px=mx-u*22,nx=mx+u*22;tri(c,px+s*.65,my,s,-1);tri(c,px-s*.65,my,s,-1);tri(c,nx-s*.65,my,s,1);tri(c,nx+s*.65,my,s,1);
  c.strokeStyle=fg;c.lineWidth=u*.55;c.globalAlpha=.65;
  if(th.nexa){const sx=ax+u*3.5;c.beginPath();for(let i=0;i<10;i++){const r=i%2?u*1.7:u*3.4,an=-Math.PI/2+i*Math.PI/5;c.lineTo(sx+Math.cos(an)*r,my+Math.sin(an)*r)}c.closePath();c.stroke()}
  else{const xr=ax+a-u*3.5;c.beginPath();c.arc(xr,my-u*.4,u*3.2,Math.PI*.78,Math.PI*2.22);c.stroke();c.beginPath();c.arc(xr,my-u*.4,u*1.9,Math.PI*.78,Math.PI*2.22);c.stroke();c.fillStyle=fg;c.beginPath();c.moveTo(xr,my);c.lineTo(xr-u*2.4,my+u*3.6);c.lineTo(xr+u*2.4,my+u*3.6);c.fill()}
  c.globalAlpha=1;
  // volume
  const vy=y0+u*53,vx=ax+u*5,vw=a-u*10;c.fillStyle=sec;c.beginPath();c.moveTo(ax,vy-u*.8);c.lineTo(ax+u*1.5,vy-u*.8);c.lineTo(ax+u*3.2,vy-u*2.2);c.lineTo(ax+u*3.2,vy+u*2.2);c.lineTo(ax+u*1.5,vy+u*.8);c.lineTo(ax,vy+u*.8);c.fill();
  rr(c,vx,vy-u*.6,vw,u*1.2,u);c.fillStyle=trk;c.fill();rr(c,vx,vy-u*.6,Math.max(u*1.2,vw*S.vol),u*1.2,u);c.fillStyle=th.acc;c.globalAlpha=.85;c.fill();c.globalAlpha=1;
  const sx2=ax+a-u*3.6;c.fillStyle=sec;c.beginPath();c.moveTo(sx2-u*1.6,vy-u*1.2);c.lineTo(sx2,vy-u*1.2);c.lineTo(sx2+u*1.8,vy-u*2.6);c.lineTo(sx2+u*1.8,vy+u*2.6);c.lineTo(sx2,vy+u*1.2);c.lineTo(sx2-u*1.6,vy+u*1.2);c.fill();
  c.strokeStyle=sec;c.lineWidth=u*.45;c.beginPath();c.arc(sx2+u*1.8,vy,u*1.8,-.9,.9);c.stroke()}
  // ===== Preview =====
  const BQ={360:9e5,540:16e5,720:28e5,1080:5e6};
  function dims(q,r){const[a,b]=r.split(':').map(Number);let W,H;if(a<=b){W=q;H=q*b/a}else{H=q;W=q*a/b}return[Math.round(W/2)*2,Math.round(H/2)*2]}
  function sizePv(){const[w,h]=dims(450,$('r').value);pv.width=w;pv.height=h}
  function loop(){
  if(!document.body.contains(pv))return; // pindah tool lain -> hentikan loop biar gak bocor
  if(!busy){const t=S.buf||au.currentTime?au.currentTime:0;draw(pc,pv.width,pv.height,t,!au.paused);
  const d=au.duration||0;if(!drag)$('seek').value=d?t/d*1000:0;$('tm').textContent=fmt(t)+' / '+fmt(d);$('play').textContent=au.paused?'▶':'❚❚'}requestAnimationFrame(loop)}
  // ===== UI =====
  Object.keys(TH).forEach(k=>{const b=document.createElement('button');b.type='button';b.className='pill'+(k==='ios'?' on':'');b.textContent=TH[k].n;b.onclick=()=>{S.theme=k;S.pb=null;$('themes').querySelectorAll('.pill').forEach(x=>x.classList.toggle('on',x===b))};$('themes').appendChild(b)});
  BR.forEach(b=>{const o=document.createElement('option');o.value=b[0];o.textContent=b[1];$('br').appendChild(o)});
  $('br').onchange=e=>{S.brand=e.target.value;$('cuw').style.display=S.brand==='custom'?'block':'none'};
  $('cu').oninput=e=>S.custom=e.target.value.trim();$('ti').oninput=e=>S.title=e.target.value.trim();$('ar').oninput=e=>S.artist=e.target.value.trim();$('al').oninput=e=>S.album=e.target.value.trim();
  $('ex').onchange=e=>S.ex=+e.target.value;$('vo').oninput=e=>{S.vol=+e.target.value;au.volume=S.vol};$('r').onchange=sizePv;
  $('fc').onchange=e=>{const f=e.target.files[0];if(!f)return;const i=new Image();i.onload=()=>{S.img=i;S.ver++;toast('Cover diterapkan')};i.src=URL.createObjectURL(f);e.target.value=''};
  $('fa').onchange=async e=>{const f=e.target.files[0];if(!f)return;e.target.value='';toast('Memproses audio...');
  try{const ac=new(window.AudioContext||window.webkitAudioContext)();S.buf=await ac.decodeAudioData(await f.arrayBuffer());ac.close();au.src=URL.createObjectURL(f);au.volume=S.vol;S.pb=null;
  const n=f.name.replace(/\.[^/.]+$/,'');$('ti').value=S.title=n;toast('Sound siap • '+fmt(S.buf.duration))}catch(x){toast('Gagal membaca file audio')}};
  $('play').onclick=()=>{if(!au.src)return toast('Upload sound dulu');au.paused?au.play():au.pause()};
  $('seek').onpointerdown=()=>drag=true;$('seek').onpointerup=()=>drag=false;$('seek').oninput=e=>{if(au.duration)au.currentTime=e.target.value/1000*au.duration};
  $('cn').onclick=()=>cancel=true;
  // ===== Render MP4 offline (WebCodecs): cepat, durasi pasti sama dengan audio =====
  async function pickV(W,H,fps,br){for(const codec of['avc1.640028','avc1.640034','avc1.4d0028','avc1.42001f']){const cfg={codec,width:W,height:H,framerate:fps,bitrate:br,avc:{format:'avc'}};try{if((await VideoEncoder.isConfigSupported(cfg)).supported)return cfg}catch(e){}}return null}
  async function render(){
  if(busy)return;if(!S.buf)return toast('Upload sound dulu');
  if(!window.VideoEncoder||!window.AudioEncoder||!window.Mp4Muxer)return toast('Browser belum mendukung. Pakai Chrome terbaru.');
  const q=+$('tq').value,fps=+$('fps').value,[W,H]=dims(q,$('r').value),total=S.buf.duration;
  const t0=Math.min(Math.max(0,+$('st').value||0),Math.max(0,total-1)),ln=+$('ln').value,len=ln>0?Math.min(ln,total-t0):total-t0,n=Math.max(1,Math.round(len*fps));
  const nc=Math.min(2,S.buf.numberOfChannels),sr=S.buf.sampleRate,ac={codec:'mp4a.40.2',sampleRate:sr,numberOfChannels:nc,bitrate:128000};
  const vc=await pickV(W,H,fps,BQ[q]*fps/30);let aok=false;try{aok=(await AudioEncoder.isConfigSupported(ac)).supported}catch(e){}
  if(!vc||!aok)return toast('Encoder H.264/AAC tidak tersedia di browser ini. Coba resolusi lebih rendah atau Chrome.');
  busy=true;cancel=false;au.pause();S.pb=null;$('ov').style.display='flex';let wl=null;try{wl=await navigator.wakeLock.request('screen')}catch(e){}
  const setP=(p,m)=>{$('of').style.width=p+'%';$('os').textContent=m+' ('+Math.round(p)+'%)'};
  try{
  try{await Promise.all([document.fonts.load('400 20px '+FONT),document.fonts.load('500 20px '+FONT),document.fonts.load('700 20px '+FONT),document.fonts.load('800 20px '+FONT)])}catch(e){}
  const mx=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:W,height:H},audio:{codec:'aac',numberOfChannels:nc,sampleRate:sr},fastStart:'in-memory',firstTimestampBehavior:'offset'});
  let err=null;const onE=e=>err=e;
  const ae=new AudioEncoder({output:(ch,m)=>mx.addAudioChunk(ch,m),error:onE});ae.configure(ac);
  const ve=new VideoEncoder({output:(ch,m)=>mx.addVideoChunk(ch,m),error:onE});ve.configure(vc);
  // 1) audio dulu (cepat)
  const s0=Math.floor(t0*sr),s1=Math.min(S.buf.length,s0+Math.round(len*sr));
  for(let s=s0;s<s1&&!cancel;s+=sr){if(err)throw err;const m=Math.min(sr,s1-s),d=new Float32Array(m*nc);for(let k=0;k<nc;k++)d.set(S.buf.getChannelData(k).subarray(s,s+m),k*m);
  const ad=new AudioData({format:'f32-planar',sampleRate:sr,numberOfFrames:m,numberOfChannels:nc,timestamp:Math.round((s-s0)/sr*1e6),data:d});ae.encode(ad);ad.close();
  while(ae.encodeQueueSize>8)await sleep(4);setP((s-s0)/(s1-s0)*8,'Memproses audio')}
  // 2) frame video: waktu dihitung per frame, bukan real-time
  const cv=mk(W,H),c=cv.getContext('2d',{alpha:false});
  for(let i=0;i<n&&!cancel;i++){if(err)throw err;draw(c,W,H,t0+i/fps,true);
  const vf=new VideoFrame(cv,{timestamp:Math.round(i*1e6/fps),duration:Math.round(1e6/fps)});ve.encode(vf,{keyFrame:i%(fps*2)===0});vf.close();
  while(ve.encodeQueueSize>6)await sleep(2);if(i%6===0){setP(8+i/n*90,'Frame '+i+' / '+n);await sleep(0)}}
  if(cancel){ae.close();ve.close();toast('Render dibatalkan');return}
  setP(98,'Menyelesaikan file');await ve.flush();await ae.flush();if(err)throw err;mx.finalize();
  const blob=new Blob([mx.target.buffer],{type:'video/mp4'}),url=URL.createObjectURL(blob),nm=(S.title||'tosky').replace(/[^a-zA-Z0-9_-]/g,'_')+'_'+S.theme+'_'+W+'x'+H+'.mp4';
  $('rv').src=url;$('dl').href=url;$('dl').download=nm;$('res').style.display='block';$('ri').textContent='Durasi '+fmt(len)+' • '+W+'×'+H+' • '+fps+' fps • '+(blob.size/1048576).toFixed(1)+' MB';
  $('res').scrollIntoView({behavior:'smooth'});toast('Selesai! Durasi video sama dengan audio')
  }catch(e){console.error(e);toast('Render gagal: '+(e.message||e)+'. Coba resolusi lebih rendah.')}
  finally{busy=false;$('ov').style.display='none';try{wl&&wl.release()}catch(e){}}}
  $('go').onclick=render;
  sizePv();requestAnimationFrame(loop);
  })();
  ic();
}

/* ===== CEK IP ADDRESS: info jaringan publik (negara, ISP, timezone) via ipwho.is ===== */
function ipCheck(t){
  view.innerHTML=`<section class="pn">${head(t)}
    <p style="margin:-5px 0 16px">Cek info publik sebuah alamat IP: lokasi perkiraan, ISP, timezone. Kosongkan buat cek IP kamu sendiri. Ini data jaringan publik, bukan data pribadi seseorang.</p>
    <div class="fl"><label>Alamat IP <span class="opt">(opsional)</span></label><input id="ip_q" placeholder="8.8.8.8"></div>
    <button class="b p" id="ip_go" type="button"><i data-lucide="search"></i>Cek IP</button>
    <div id="ip_out"></div>
  </section>`;
  $('#ip_go').onclick=async()=>{
    const q=$('#ip_q').value.trim();
    const out=$('#ip_out');
    out.innerHTML=`<div class="res"><div class="sec">MEMERIKSA...</div></div>`;ic();
    try{
      const r=await fetch('https://ipwho.is/'+encodeURIComponent(q));
      const j=await r.json();
      if(!j.success){out.innerHTML=`<div class="err"><i data-lucide="triangle-alert"></i><span class="g1">${esc(j.message||'IP tidak valid / tidak ditemukan')}</span></div>`;ic();return}
      const rows=[
        ['IP',j.ip],['Tipe',j.type],
        ['Negara',[j.country,j.country_code].filter(Boolean).join(' · ')],
        ['Wilayah',j.region],['Kota',j.city],['Kode pos',j.postal],
        ['Koordinat',(j.latitude!=null&&j.longitude!=null)?j.latitude+', '+j.longitude:''],
        ['ISP / Organisasi',j.connection&&(j.connection.isp||j.connection.org)],
        ['ASN',j.connection&&j.connection.asn],
        ['Timezone',j.timezone&&(j.timezone.id+(j.timezone.utc?' (UTC'+j.timezone.utc+')':''))],
        ['Kode telepon negara',j.calling_code?'+'+j.calling_code:'']
      ].filter(r=>r[1]);
      out.innerHTML=`<div class="res"><div class="sec">HASIL</div>${rows.map(r=>`<div class="row"><span class="g1">${esc(r[0])}</span><b>${esc(String(r[1]))}</b></div>`).join('')}</div>`;
    }catch(e){
      out.innerHTML=`<div class="err"><i data-lucide="triangle-alert"></i><span class="g1">Gagal mengambil data: ${esc(e.message)}</span></div>`;
    }
    ic();
  };
  ic();
}

/* ===== CEK NOMOR HP: validasi format + deteksi operator dari prefix (tanpa API luar, tanpa data pribadi) ===== */
function phoneCheck(t){
  const OPS=[
    [['0811','0812','0813','0821','0822','0823','0851','0852','0853'],'Telkomsel'],
    [['0814','0815','0816','0855','0856','0857','0858'],'Indosat Ooredoo Hutchison'],
    [['0817','0818','0819','0859','0877','0878'],'XL Axiata'],
    [['0831','0832','0833','0838'],'AXIS'],
    [['0895','0896','0897','0898','0899'],'Tri (3)'],
    [['0881','0882','0883','0884','0885','0886','0887','0888','0889'],'Smartfren']
  ];
  view.innerHTML=`<section class="pn">${head(t)}
    <p style="margin:-5px 0 16px">Validasi format nomor HP Indonesia &amp; deteksi perkiraan operator dari kode prefix publik. Diproses di browser kamu sendiri, tidak mengirim nomor ke server mana pun, dan <b>tidak</b> menampilkan nama/identitas pemilik nomor.</p>
    <div class="fl"><label>Nomor HP</label><input id="pc_q" placeholder="08123456789 / +6281234567 89"></div>
    <button class="b p" id="pc_go" type="button"><i data-lucide="search"></i>Cek Nomor</button>
    <div id="pc_out"></div>
  </section>`;
  $('#pc_go').onclick=()=>{
    const out=$('#pc_out');
    let raw=$('#pc_q').value.trim().replace(/[\s()-]/g,'');
    if(!raw){toast('Isi nomornya dulu');return}
    let norm=raw;
    if(norm.startsWith('+62'))norm='0'+norm.slice(3);
    else if(norm.startsWith('62'))norm='0'+norm.slice(2);
    if(!/^0\d{9,13}$/.test(norm)){
      out.innerHTML=`<div class="err"><i data-lucide="triangle-alert"></i><span class="g1">Format nomor tidak valid. Pastikan nomor HP Indonesia (contoh: 08123456789).</span></div>`;ic();return;
    }
    const prefix=norm.slice(0,4);
    const found=OPS.find(o=>o[0].includes(prefix));
    const intl='+62'+norm.slice(1);
    const rows=[
      ['Format nasional',norm],
      ['Format internasional',intl],
      ['Panjang digit',String(norm.length)],
      ['Operator (perkiraan)',found?found[1]:'Tidak terdeteksi dari tabel prefix publik'],
    ];
    out.innerHTML=`<div class="res"><div class="sec">HASIL</div>${rows.map(r=>`<div class="row"><span class="g1">${esc(r[0])}</span><b>${esc(r[1])}</b></div>`).join('')}
      <p style="margin-top:10px">Catatan: deteksi operator berbasis blok prefix publik, bisa saja meleset kalau nomornya hasil transfer/porting antar operator.</p></div>`;
    ic();
  };
  ic();
}
