const API="https://frosty-moon-2b57.oakambe24fi.workers.dev",TK="asaplimo_session_token",TH="asaplimo_theme",SUB="subscription";
const $=id=>document.getElementById(id);
const JSONH={"Content-Type":"application/json"};
const SPARK='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/></svg>';
const COPY='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 012-2h9"/></svg>';
const FILE='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"/><path d="M14 3v5h5"/></svg>';
const FILEL='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"/><path d="M14 3v5h5"/></svg>';
const GLOBE='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg>';
const CHEV='<svg class="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
const SI_CODE='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/></svg>';
const SI_RELOAD='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 10-2.3 5.7M20 4v7h-7"/></svg>';
const SI_FULL='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4h5v5M9 20H4v-5M20 4l-6 6M4 20l6-6"/></svg>';
const SI_EXIT='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const IC_THINK='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z"/></svg>';
const IC_BOOK='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z"/><path d="M4 19V5M8 7h7"/></svg>';
const IC_TERM='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 10l3 2-3 2M13 14h4"/></svg>';
const IC_BAD='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/></svg>';
const DOTS='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="4.5" r="2.4"/><circle cx="12" cy="12" r="2.4"/><circle cx="12" cy="19.5" r="2.4"/></svg>';
const REPEAT='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l4 4-4 4M3 11V9a3 3 0 013-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 01-3 3H3"/></svg>';
const PENCIL='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg>';
const IC_EDIT='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg>';
const IC_TRASH='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 002 2h6a2 2 0 002-2l1-12M9 7V4h6v3"/></svg>';
const LANGS=["Auto-detect","JavaScript","TypeScript","Python","HTML & CSS","Java","C#","C++","Go","Rust","PHP","Lua","Kotlin","Swift"];
const TOPICS=["Java","C++","C","C#","Python","JavaScript","TypeScript","Rust","Go","Kotlin","Lua","SQL","HTML & CSS"];
const MONTHS=["January","February","March","April","May","June","July","August","September","October","November","December"];
const DOWS=["Mo","Tu","We","Th","Fr","Sa","Su"];
const MICONS={Google:"icons/IOS_Google_icon.png",OpenAI:"icons/OpenAI-Emblem.png",Anthropic:"icons/claude-ai-circle-icon-on-a-transparent-background-free-png.png",Quando:"icons/logo.png"};
const RAW="https://raw.githubusercontent.com/brandonlua/cuddly-barnacle/main/";
function iconFor(el,maker){
  const p=MICONS[maker];
  if(!p){el.hidden=true;return}
  el.hidden=false;
  el.onerror=()=>{el.onerror=()=>{el.hidden=true};el.src=RAW+p};
  el.src=p;
}
const TITLES={account:"Account",usage:"Usage",billing:"Tokens",appearance:"Appearance"};
let me=null,premium=false,limited=false,limitUntil=0,ended=false,convId=null,convs=[],busy=false,models=[],cur="",img=null,packsLoaded=false;
let mode="chat",lang="Auto-detect",topic="",view="home",calY=0,calM=0,calSel=null,calInit=false;
const tok=()=>{try{return localStorage.getItem(TK)}catch(e){return null}};
const goSub=()=>{location.href=SUB};

async function api(path,opt){
  const o=opt||{};
  o.headers=Object.assign({Authorization:"Bearer "+tok()},o.headers||{});
  const r=await fetch(API+path,o);
  if(r.status===401){location.href="./";throw new Error("auth")}
  return r;
}
function theme(t){
  document.documentElement.setAttribute("data-theme",t);
  try{localStorage.setItem(TH,t)}catch(e){}
  $("th-light").classList.toggle("on",t==="light");
  $("th-dark").classList.toggle("on",t==="dark");
}
document.querySelectorAll("[data-th]").forEach(b=>b.onclick=()=>theme(b.dataset.th));

function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
function inline(s){
  s=esc(s);
  const codes=[],links=[];
  s=s.replace(/`([^`\n]+)`/g,(m,c)=>{codes.push(c);return "\u0000"+(codes.length-1)+"\u0000"});
  s=s.replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s)"]+)\)|(https?:\/\/(?:(?!&lt;|&gt;)[^\s"])+)/g,(m,label,mdUrl,bare)=>{
    let url=mdUrl||bare,text=label||"",tail="";
    if(bare){
      for(;;){
        const c=url.slice(-1);
        const open=(url.match(/\(/g)||[]).length,close=(url.match(/\)/g)||[]).length;
        if(/[.,;:!?'*\]]/.test(c)||(c===")"&&close>open)){tail=c+tail;url=url.slice(0,-1)}
        else break;
      }
      if(!/^https?:\/\/[^\s/]+/.test(url))return m;
      text=url;
    }
    links.push('<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+text+'</a>');
    return "\u0001"+(links.length-1)+"\u0001"+tail;
  });
  s=s.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>");
  s=s.replace(/(^|[^*\w])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>");
  s=s.replace(/\u0001(\d+)\u0001/g,(m,i)=>links[i]);
  return s.replace(/\u0000(\d+)\u0000/g,(m,i)=>"<code>"+codes[i]+"</code>");
}
function block(t){
  const out=[];let list=null;
  const close=()=>{if(list){out.push("</"+list+">");list=null}};
  t.split("\n").forEach(l=>{
    let m;
    if(m=l.match(/^\s*[-*+]\s+(.*)/)){if(list!=="ul"){close();out.push("<ul>");list="ul"}out.push("<li>"+inline(m[1])+"</li>")}
    else if(m=l.match(/^\s*\d+[.)]\s+(.*)/)){if(list!=="ol"){close();out.push("<ol>");list="ol"}out.push("<li>"+inline(m[1])+"</li>")}
    else{
      close();
      if(m=l.match(/^#{1,6}\s+(.*)/))out.push("<h4>"+inline(m[1])+"</h4>");
      else if(l.trim())out.push("<p>"+inline(l)+"</p>");
    }
  });
  close();
  return out.join("");
}
const docs=[],sims=[],LONG=300,TEXTEXT=["md","markdown","txt","text"],WEBEXT=["html","htm"];
function docCard(attrs,body){
  const at=n=>{const m=attrs.match(new RegExp(n+'\\s*=\\s*["\']([^"\']*)["\']'));return m?m[1]:""};
  const title=at("title")||"Document";
  let type=(at("type")||at("lang")).toLowerCase();
  const dot=title.lastIndexOf(".");
  if(!type&&dot>0)type=title.slice(dot+1).toLowerCase();
  if(!type)type="txt";
  let c=body.replace(/^\s*\n/,"").replace(/\s+$/,"");
  c=c.replace(/^```\w*\n([\s\S]*?)\n```$/,"$1");
  docs.push({title,ext:type,content:c});
  const kind=TEXTEXT.includes(type)?"Document":"Code";
  const icon=WEBEXT.includes(type)?GLOBE:FILEL;
  return '<button class="dcard" type="button" data-doc="'+(docs.length-1)+'"><span class="dic">'+icon+'</span><span class="dt"><b>'+esc(title)+'</b><small>'+kind+' &middot; '+esc(type.toUpperCase())+'</small></span></button>';
}
function simCard(attrs,body){
  const m=attrs.match(/title\s*=\s*["']([^"']*)["']/);
  const title=(m&&m[1])||"Simulation";
  let c=body.replace(/^\s*\n/,"").replace(/\s+$/,"");
  c=c.replace(/^```\w*\n([\s\S]*?)(?:\n```)?$/,"$1");
  sims.push({title,content:c});
  return '<div class="sim" data-sim="'+(sims.length-1)+'"><div class="simh"><span class="simt">'+SPARK+'<b>'+esc(title)+'</b></span><span class="sima"><button type="button" class="simbtn" data-act="code" aria-label="Show code" title="Code">'+SI_CODE+'</button><button type="button" class="simbtn" data-act="reload" aria-label="Restart" title="Restart">'+SI_RELOAD+'</button><button type="button" class="simbtn" data-act="copy" aria-label="Copy code" title="Copy code">'+COPY+'</button><button type="button" class="simbtn" data-act="full" aria-label="Fullscreen" title="Fullscreen">'+SI_FULL+'</button></span></div><div class="simb"></div></div>';
}
function simDoc(c){
  const meta='<meta name="viewport" content="width=device-width,initial-scale=1">';
  if(/<head[^>]*>/i.test(c)&&!/name=["']viewport["']/i.test(c))return c.replace(/<head([^>]*)>/i,"<head$1>"+meta);
  return c;
}
function paintSim(el){
  const s=sims[+el.dataset.sim];
  if(!s)return;
  const body=el.querySelector(".simb");
  body.innerHTML="";
  el.querySelector('[data-act="code"]').classList.toggle("on",!!el._code);
  if(el._code){
    const d=document.createElement("div");
    d.className="simcode";
    const p=document.createElement("pre");
    p.textContent=s.content;
    d.appendChild(p);
    body.appendChild(d);
    return;
  }
  const ld=document.createElement("div");
  ld.className="simload";
  ld.textContent="Building simulation";
  const f=document.createElement("iframe");
  f.setAttribute("sandbox","allow-scripts allow-forms");
  f.setAttribute("allow","fullscreen");
  f.title=s.title;
  f.onload=()=>{ld.remove()};
  f.srcdoc=simDoc(s.content);
  body.appendChild(f);
  body.appendChild(ld);
  setTimeout(()=>{if(ld.parentNode)ld.remove()},6000);
}
function mountSims(root){
  root.querySelectorAll(".sim").forEach(el=>{
    if(el.dataset.ready)return;
    el.dataset.ready="1";
    paintSim(el);
  });
}
function setFull(el,on){
  el.classList.toggle("full",on);
  const b=el.querySelector('[data-act="full"]');
  b.innerHTML=on?SI_EXIT:SI_FULL;
  b.setAttribute("aria-label",on?"Exit fullscreen":"Fullscreen");
}
function simAction(btn){
  const el=btn.closest(".sim"),s=sims[+el.dataset.sim],a=btn.dataset.act;
  if(!s)return;
  if(a==="code"){el._code=!el._code;paintSim(el)}
  else if(a==="reload"){el._code=false;paintSim(el)}
  else if(a==="copy")navigator.clipboard.writeText(s.content).then(()=>flash(btn)).catch(()=>{});
  else if(a==="full")setFull(el,!el.classList.contains("full"));
}
function pcardEl(content){
  const i=docs.push({title:"Pasted text",ext:"txt",content})-1;
  const n=content.split("\n").length;
  const d=document.createElement("div");
  d.className="pcard";d.dataset.doc=i;d.tabIndex=0;d.setAttribute("role","button");
  d.setAttribute("aria-label","Open pasted text");
  d.innerHTML='<span class="dic">'+FILEL+'</span><span class="dt"><b>Pasted text</b><small>'+n.toLocaleString()+' lines &middot; Click to open</small></span>';
  return d;
}
function parseUser(text){
  const pasted=[];
  let rest=text.replace(/<pasted_text>\n?([\s\S]*?)\n?<\/pasted_text>/g,(m,c)=>{pasted.push(c);return ""}).trim();
  if(rest.split("\n").length>LONG){pasted.push(rest);rest=""}
  return{pasted,rest};
}
function render(t){
  const parts=t.split(/<(document|simulation)\b([^>]*)>([\s\S]*?)(?:<\/\1>|$)/g);
  let h="";
  for(let i=0;i<parts.length;i+=4){
    h+=renderMd(parts[i]||"");
    if(parts[i+1]!==undefined)h+=parts[i+1]==="simulation"?simCard(parts[i+2],parts[i+3]):docCard(parts[i+2],parts[i+3]);
  }
  return h;
}
function renderMd(t){
  const p=t.split(/```(\w*)\n?([\s\S]*?)```/g);let h="";
  for(let i=0;i<p.length;i+=3){
    h+=block(p[i]||"");
    if(p[i+2]!==undefined){
      const code=p[i+2].replace(/\n$/,""),lang=p[i+1]||"code";
      const nums=code.split("\n").map((x,n)=>n+1).join("\n");
      h+='<div class="code"><div class="chead"><span>'+FILE+esc(lang.charAt(0).toUpperCase()+lang.slice(1))+'</span><button class="cp" type="button" aria-label="Copy code">'+COPY+'</button></div><div class="cbody"><div class="gut">'+nums+'</div><pre><code>'+esc(code)+"</code></pre></div></div>";
    }
  }
  return h;
}
function clock(d){return d.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}
function srcList(raw){
  if(!Array.isArray(raw))return [];
  const seen=new Set(),out=[];
  raw.forEach(s=>{
    const url=typeof s==="string"?s:(s&&(s.url||s.link||s.href));
    if(!url||!/^https?:\/\//i.test(url)||seen.has(url))return;
    let host="";
    try{host=new URL(url).hostname.replace(/^www\./,"")}catch(e){return}
    seen.add(url);
    out.push({url,host,title:(s&&typeof s==="object"&&(s.title||s.name))||host});
  });
  return out;
}
function favEl(host){
  const i=document.createElement("img");
  i.alt="";
  i.loading="lazy";
  i.referrerPolicy="no-referrer";
  i.src="https://www.google.com/s2/favicons?domain="+encodeURIComponent(host)+"&sz=64";
  i.onerror=()=>{i.style.visibility="hidden"};
  return i;
}
function sourcesEl(raw){
  const list=srcList(raw);
  if(!list.length)return null;
  const w=document.createElement("div");
  w.className="srcs";
  const b=document.createElement("button");
  b.type="button";
  b.className="sbtn";
  const f=document.createElement("span");
  f.className="favs";
  list.slice(0,3).forEach(s=>f.appendChild(favEl(s.host)));
  const n=document.createElement("span");
  n.className="sn";
  n.textContent=list[0].title;
  b.appendChild(f);
  b.appendChild(n);
  if(list.length>1){
    const c=document.createElement("span");
    c.className="sc";
    c.textContent="+"+(list.length-1);
    b.appendChild(c);
  }
  const l=document.createElement("div");
  l.className="slist";
  l.hidden=true;
  list.forEach(s=>{
    const a=document.createElement("a");
    a.href=s.url;
    a.target="_blank";
    a.rel="noopener noreferrer";
    a.appendChild(favEl(s.host));
    const t=document.createElement("span");
    t.className="stt";
    const tb=document.createElement("b");
    tb.textContent=s.title;
    const th=document.createElement("small");
    th.textContent=s.host;
    t.appendChild(tb);
    t.appendChild(th);
    a.appendChild(t);
    l.appendChild(a);
  });
  b.onclick=()=>{l.hidden=!l.hidden};
  w.appendChild(b);
  w.appendChild(l);
  return w;
}
function stepIcon(x){
  if(/failed|returned nothing|could not|double-check failed/i.test(x))return IC_BAD;
  if(/^Effort/.test(x))return IC_BOOK;
  if(/^Passing/.test(x))return IC_TERM;
  return IC_THINK;
}
function stepRow(text,cls,icon){
  const r=document.createElement("div");
  r.className="actr "+cls;
  const i=document.createElement("span");
  i.className="ai";
  i.innerHTML=icon||stepIcon(text);
  const sp=document.createElement("span");
  sp.className="at";
  sp.textContent=text;
  r.appendChild(i);
  r.appendChild(sp);
  return r;
}
function stepsEl(list){
  const d=document.createElement("details");
  d.className="act";
  const s=document.createElement("summary");
  const t=document.createElement("span");
  t.textContent="Finished \u00b7 "+list.length+" step"+(list.length===1?"":"s");
  s.appendChild(t);
  s.insertAdjacentHTML("beforeend",CHEV);
  d.appendChild(s);
  const b=document.createElement("div");
  b.className="actb";
  list.forEach(x=>{
    b.appendChild(stepRow(x,/failed|returned nothing/i.test(x)?"bad":"ok"));
  });
  d.appendChild(b);
  return d;
}
function liveSteps(host){
  host.innerHTML='<details class="act" open><summary><span>Working...</span>'+CHEV+'</summary><div class="actb"></div></details>';
  const title=host.querySelector("summary span"),box=host.querySelector(".actb");
  const log=[];
  const t0=Date.now();
  const fmt=()=>{const s=Math.floor((Date.now()-t0)/1000);return s<60?s+"s":Math.floor(s/60)+"m "+(s%60)+"s"};
  title.textContent="Working \u00b7 0s";
  const iv=setInterval(()=>{
    if(!host.isConnected){clearInterval(iv);return}
    title.textContent="Working \u00b7 "+fmt();
  },1000);
  return {
    log,
    add(text){
      const idx=log.length;
      log.push(text);
      const row=stepRow(text,"run");
      box.appendChild(row);
      $("msgs").scrollTop=$("msgs").scrollHeight;
      const set=(cls,t)=>{
        row.className="actr "+cls;
        const sp=row.querySelector(".at");
        if(t){sp.textContent=t;log[idx]=t}
        row.querySelector(".ai").innerHTML=stepIcon(sp.textContent);
      };
      return {done:t=>set("ok",t),fail:t=>set("bad",t)};
    },
    finish(){
      clearInterval(iv);
      title.textContent="Finished \u00b7 "+log.length+" step"+(log.length===1?"":"s")+" \u00b7 "+fmt();
    }
  };
}
function add(role,text,thinking,time,sources,steps){
  $("hello").hidden=true;
  const m=document.createElement("div");
  m.className="m "+role;
  if(role==="user"){
    const {pasted,rest}=parseUser(text);
    m._raw=[rest].concat(pasted).filter(Boolean).join("\n\n");
    if(pasted.length){
      const pc=document.createElement("div");
      pc.className="pcards";
      pasted.forEach(p=>pc.appendChild(pcardEl(p)));
      m.appendChild(pc);
    }
    if(rest){
      const u=document.createElement("div");
      u.className="ub";
      u.textContent=rest;
      m.appendChild(u);
    }
    m._full=text;m._rest=rest;m._pasted=pasted;
    const a=document.createElement("div");
    a.className="uact";
    if(time){const s=document.createElement("span");s.textContent=time;a.appendChild(s)}
    [["copy",COPY,"Copy message"],["redo",REPEAT,"Resend"],["edit",PENCIL,"Edit"]].forEach(([k,ic,lb])=>{
      const b=document.createElement("button");
      b.type="button";b.className="ucopy";b.dataset.a=k;b.title=lb;b.setAttribute("aria-label",lb);b.innerHTML=ic;
      a.appendChild(b);
    });
    m.appendChild(a);
  }else{
    m.innerHTML='<div class="bub">'+(thinking?'<details class="th"><summary><span>Thought process</span>'+CHEV+'</summary><div class="tb"></div></details>':"")+render(text)+"</div>";
    if(thinking){
      const tb=m.querySelector(".th .tb");
      thinking.trim().split(/\n{2,}/).forEach(s=>{
        const r=document.createElement("div");
        r.className="actr ok";
        const sp=document.createElement("span");
        sp.className="at";
        sp.textContent=s.trim();
        r.appendChild(sp);
        tb.appendChild(r);
      });
    }
    const se=sourcesEl(sources);
    if(se)m.querySelector(".bub").appendChild(se);
    if(steps&&steps.length){const bb=m.querySelector(".bub");bb.insertBefore(stepsEl(steps),bb.firstChild)}
  }
  $("thread").appendChild(m);
  mountSims(m);
  $("msgs").scrollTop=$("msgs").scrollHeight;
  return m;
}
function typing(){
  $("hello").hidden=true;
  const m=document.createElement("div");
  m.className="m assistant";
  m.innerHTML='<span class="dots"><i></i><i></i><i></i></span>';
  $("thread").appendChild(m);
  $("msgs").scrollTop=$("msgs").scrollHeight;
  return m;
}
function flash(btn){const h=btn.innerHTML;btn.textContent="Copied";setTimeout(()=>{btn.innerHTML=h},1500)}
$("thread").addEventListener("click",e=>{
  if(e.target.closest("a"))return;
  const sb=e.target.closest(".simbtn");
  if(sb){simAction(sb);return}
  const dc=e.target.closest("[data-doc]");
  if(dc){
    if(dc.classList.contains("pcard"))openPaste(+dc.dataset.doc,dc);
    else openViewer(+dc.dataset.doc);
    return;
  }
  const uc=e.target.closest(".ucopy");
  if(uc){
    const m=uc.closest(".m"),k=uc.dataset.a;
    if(k==="redo")send(m._full);
    else if(k==="edit")editMsg(m);
    else navigator.clipboard.writeText(m._raw||"").then(()=>flash(uc)).catch(()=>{});
    return;
  }
  const btn=e.target.closest(".cp");
  if(!btn)return;
  const txt=btn.closest(".code").querySelector("pre").textContent;
  navigator.clipboard.writeText(txt).then(()=>flash(btn)).catch(()=>{});
});
$("pchips").addEventListener("click",e=>{
  const dc=e.target.closest("[data-doc]");
  if(dc)openPaste(+dc.dataset.doc,dc);
});
document.addEventListener("keydown",e=>{
  if((e.key==="Enter"||e.key===" ")&&e.target.classList&&e.target.classList.contains("pcard")){
    e.preventDefault();
    openPaste(+e.target.dataset.doc,e.target);
  }
});

/* pasted text popup */
function openPaste(i,card){
  const d=docs[i];
  if(!d)return;
  const pending=pend.some(p=>p.el===card);
  const msg=card.closest(".m.user");
  const ov=document.createElement("div");
  ov.className="overlay";
  ov.style.zIndex=80;
  ov.innerHTML='<div class="pmodal"><div class="pmh"><b>Pasted text</b><span class="hsp"></span><button type="button" class="b2" data-a="redo">Redo</button><button type="button" class="b2" data-a="del"'+(pending?"":" hidden")+'>Delete</button><button type="button" class="icon" data-a="x" aria-label="Close">&times;</button></div><div class="pmb"><div class="gut"></div><pre></pre></div></div>';
  ov.querySelector(".gut").textContent=d.content.split("\n").map((x,n)=>n+1).join("\n");
  ov.querySelector("pre").textContent=d.content;
  document.body.appendChild(ov);
  ov.onmousedown=e=>{if(e.target===ov)ov.remove()};
  ov.onclick=e=>{
    const b=e.target.closest("[data-a]");
    if(!b)return;
    const a=b.dataset.a;
    ov.remove();
    if(a==="del"){pend=pend.filter(p=>p.el!==card);card.remove();drawPend();upd()}
    else if(a==="redo"){if(msg)send(msg._full);else send()}
  };
}
function editMsg(m){
  if(ended||limited)return;
  inp.value=m._rest||"";
  m._pasted.forEach(addPend);
  grow();upd();inp.focus();
}

/* code side panel */
let vdoc=null,vmode="preview",vtabs=[];
function previewable(d){return WEBEXT.includes(d.ext)||d.ext==="md"||d.ext==="markdown"}
const HLX=["java","js","mjs","ts","jsx","tsx","py","c","cpp","h","cs","go","rs","kt","lua","swift","php","json","sh","rb"];
const KW=/^(abstract|assert|boolean|break|byte|case|catch|char|class|const|continue|default|do|double|else|enum|export|extends|false|final|finally|float|for|from|function|if|implements|import|in|instanceof|int|interface|let|long|new|null|package|private|protected|public|return|short|static|super|switch|this|throw|throws|true|try|var|void|while|def|elif|lambda|None|True|False|pass|async|await|fn|mut|pub|use|struct|impl|match|func|type|val|fun|object|local|end|then|and|or|not)$/;
const HL_RE=/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|(\b\d[\d_.]*[fFdDlL]?\b)|([A-Za-z_$][\w$]*)(\s*\()?/g;
const HL_RE_HASH=/(\/\/[^\n]*|\/\*[\s\S]*?\*\/|#[^\n]*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|(\b\d[\d_.]*[fFdDlL]?\b)|([A-Za-z_$][\w$]*)(\s*\()?/g;
function hl(src,ext){
  if(!HLX.includes(ext))return esc(src);
  const re=new RegExp((["py","sh","rb"].includes(ext)?HL_RE_HASH:HL_RE).source,"g");
  let out="",last=0,m;
  while((m=re.exec(src))){
    out+=esc(src.slice(last,m.index));
    const c=m[1],s=m[2],n=m[3],w=m[4],p=m[5];
    if(c)out+='<i class="hc">'+esc(c)+'</i>';
    else if(s)out+='<i class="hs">'+esc(s)+'</i>';
    else if(n)out+='<i class="hn">'+n+'</i>';
    else if(KW.test(w))out+='<i class="hk">'+w+'</i>'+esc(p||"");
    else if(p)out+='<i class="hf">'+w+'</i>'+esc(p);
    else if(/^[A-Z]/.test(w))out+='<i class="ht">'+w+'</i>';
    else out+=w;
    last=re.lastIndex;
  }
  return out+esc(src.slice(last));
}
const moreFiles=()=>Array.from(document.querySelectorAll("#thread .dcard")).map(c=>+c.dataset.doc).filter(i=>!vtabs.includes(i));
function paintTabs(){
  const box=$("ptabs");
  box.innerHTML="";
  vtabs.forEach(i=>{
    const d=docs[i];
    const t=document.createElement("div");
    t.className="ptab"+(d===vdoc?" on":"");
    t.insertAdjacentHTML("beforeend",SI_CODE);
    const n=document.createElement("button");
    n.type="button";n.className="ptn";n.textContent=d.title;
    n.onclick=()=>openViewer(i);
    const x=document.createElement("button");
    x.type="button";x.className="ptx";x.setAttribute("aria-label","Close tab");x.innerHTML="&times;";
    x.onclick=e=>{e.stopPropagation();closeTab(i)};
    t.appendChild(n);
    t.appendChild(x);
    box.appendChild(t);
  });
  $("padd").hidden=!moreFiles().length;
}
function closeTab(i){
  const k=vtabs.indexOf(i);
  vtabs.splice(k,1);
  if(!vtabs.length){closePanel();return}
  if(docs[i]===vdoc)openViewer(vtabs[Math.max(0,k-1)]);
  else paintTabs();
}
$("padd").onclick=()=>{const l=moreFiles();if(l.length)openViewer(l[0])};
$("pcode").addEventListener("click",e=>{
  const pc=$("pcode"),l=pc.querySelector(".pline");
  const n=Math.floor((e.clientY-pc.getBoundingClientRect().top+pc.scrollTop-8)/24);
  const total=vdoc?vdoc.content.split("\n").length:0;
  if(n<0||n>=total){l.hidden=true;return}
  l.style.top=(8+n*24)+"px";
  l.hidden=false;
});
function paintPanel(){
  const d=vdoc;
  if(!d)return;
  const can=previewable(d);
  if(!can)vmode="code";
  const dot=d.title.lastIndexOf(".");
  $("ptitle").textContent=dot>0?d.title.slice(0,dot):d.title;
  $("pext").textContent="\u00b7 "+d.ext.toUpperCase();
  $("pseg").hidden=!can;
  $("pb-view").classList.toggle("on",vmode==="preview");
  $("pb-code").classList.toggle("on",vmode==="code");
  const pv=$("pview"),pc=$("pcode");
  pv.innerHTML="";
  if(vmode==="preview"&&can){
    pc.hidden=true;pv.hidden=false;
    if(WEBEXT.includes(d.ext)){
      const f=document.createElement("iframe");
      f.setAttribute("sandbox","allow-scripts allow-forms allow-modals allow-popups");
      f.title=d.title;
      f.srcdoc=d.content;
      pv.appendChild(f);
    }else{
      const b=document.createElement("div");
      b.className="bub mdv";
      b.innerHTML=renderMd(d.content);
      pv.appendChild(b);
    }
  }else{
    pv.hidden=true;pc.hidden=false;
    pc.querySelector(".gut").textContent=d.content.split("\n").map((x,n)=>n+1).join("\n");
    pc.querySelector("pre").innerHTML=hl(d.content,d.ext);
    pc.querySelector(".pline").hidden=true;
    pc.scrollTop=0;
  }
}
function markOpen(i){
  document.querySelectorAll(".dcard,.pcard").forEach(c=>c.classList.toggle("on",i!==null&&+c.dataset.doc===i));
}
function openViewer(i){
  const d=docs[i];
  if(!d)return;
  vdoc=d;
  if(!vtabs.includes(i))vtabs.push(i);
  vmode=previewable(d)?"preview":"code";
  $("panel").hidden=false;
  paintPanel();
  paintTabs();
  markOpen(i);
}
function closePanel(){
  $("panel").hidden=true;
  $("shell").classList.remove("pwide");
  $("pmenu").hidden=true;
  $("pview").innerHTML="";
  vdoc=null;
  vtabs=[];
  markOpen(null);
}
$("pclose").onclick=closePanel;
$("pexp").onclick=()=>$("shell").classList.toggle("pwide");
$("pb-view").onclick=()=>{vmode="preview";paintPanel()};
$("pb-code").onclick=()=>{vmode="code";paintPanel()};
$("pcopy").onclick=()=>{if(vdoc)navigator.clipboard.writeText(vdoc.content).then(()=>flash($("pcopy"))).catch(()=>{})};
$("pmore").onclick=e=>{e.stopPropagation();$("pmenu").hidden=!$("pmenu").hidden};
$("pdl").onclick=()=>{
  $("pmenu").hidden=true;
  if(!vdoc)return;
  const name=/\.\w+$/.test(vdoc.title)?vdoc.title:vdoc.title.replace(/\s+/g,"-")+"."+vdoc.ext;
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([vdoc.content],{type:"text/plain"}));
  a.download=name;
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};

function left(){
  const m=Math.ceil(Math.max(0,limitUntil-Date.now())/6e4);
  if(m<1)return "under a minute";
  if(m<60)return m+"m";
  const h=Math.floor(m/60),r=m%60;
  return h+"h"+(r?" "+r+"m":"");
}
function setCrumb(){
  const c=convs.find(x=>x.id===convId);
  $("crumb").textContent=c?(c.title||"New chat"):"New chat";
}
function greet(){
  if(!me)return;
  const first=me.shown.split(" ")[0];
  if(mode==="code")$("hi").textContent="What are we building, "+first+"?";
  else if(mode==="learn")$("hi").textContent=topic?"Let's learn "+topic+", "+first+".":"What do you want to learn, "+first+"?";
  else $("hi").textContent="Hi, "+first+". How can I help?";
}
function paintInput(){
  inp.readOnly=limited||ended;
  let ph="Message the agent...";
  if(mode==="code")ph="Describe what to build, or paste code...";
  if(mode==="learn")ph=topic?"Answer, or ask anything about "+topic+"...":"Pick a topic above to start learning";
  inp.placeholder=ended?"This conversation was ended. Start a new chat.":limited?"You're out of usage. Resets in "+left()+".":ph;
  upd();
}
function setEnded(v){
  ended=!!v;
  $("ended").hidden=!ended;
  paintInput();
}
const LV="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/";
const LICON={"JavaScript":"javascript/javascript-original","TypeScript":"typescript/typescript-original","Python":"python/python-original","HTML & CSS":"html5/html5-original","Java":"java/java-original","C#":"csharp/csharp-original","C++":"cplusplus/cplusplus-original","C":"c/c-original","SQL":"mysql/mysql-original","Go":"go/go-original","Rust":"rust/rust-original","PHP":"php/php-original","Lua":"lua/lua-original","Kotlin":"kotlin/kotlin-original","Swift":"swift/swift-original"};
const LAUTO='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="2.2"/><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="8" r="2.2"/><path d="M6 8.2v7.6M18 10.2c0 4-6 3-11 6.3"/></svg>';
const LBOOK='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.5M22 9v6"/></svg>';
const LGEN='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/></svg>';
function langIcon(l,fallback){
  const s=document.createElement("span");
  s.className="lico";
  const p=LICON[l];
  if(!p){s.innerHTML=fallback||LAUTO;return s}
  const i=document.createElement("img");
  i.alt="";
  i.className="li"+(l==="Rust"?" inv":"");
  i.onerror=()=>{s.innerHTML=LGEN};
  i.src=LV+p+".svg";
  s.appendChild(i);
  return s;
}
function buildPicker(){
  const learn=mode==="learn";
  const items=learn?TOPICS:LANGS;
  const current=learn?topic:lang;
  $("lang-panel").innerHTML="";
  items.forEach(l=>{
    const b=document.createElement("button");
    b.type="button";
    b.className="mrow"+(l===current?" on":"");
    b.appendChild(langIcon(l));
    const tx=document.createElement("span");
    tx.textContent=l;
    b.appendChild(tx);
    b.onclick=()=>{
      $("lang-panel").hidden=true;
      if(learn)pickTopic(l);
      else{lang=l;paintPicker()}
    };
    $("lang-panel").appendChild(b);
  });
}
function paintPicker(){
  const learn=mode==="learn";
  $("langn").textContent=learn?(topic||"Choose topic"):lang;
  const n=learn?langIcon(topic,LBOOK):langIcon(lang);
  n.id="lico";
  $("lico").replaceWith(n);
  buildPicker();
}
function buildTopicGrid(){
  const g=$("topics");
  g.innerHTML="";
  TOPICS.forEach(t=>{
    const b=document.createElement("button");
    b.type="button";
    b.className="tbtn";
    b.appendChild(langIcon(t,LBOOK));
    const tx=document.createElement("span");
    tx.textContent=t;
    b.appendChild(tx);
    b.onclick=()=>pickTopic(t);
    g.appendChild(b);
  });
}
function pickTopic(t){
  if(window.Learn){Learn.pick(t);return}
  if(t===topic&&convId)return;
  startLearn(t);
}
function startLearn(t){
  reset();
  topic=t;
  paintPicker();
  greet();
  paintInput();
  inp.value="I want to learn "+t+". Start from the basics.";
  send();
}
function paintMode(){
  $("md-chat").classList.toggle("on",mode==="chat");
  $("md-code").classList.toggle("on",mode==="code");
  $("md-learn").classList.toggle("on",mode==="learn");
  $("lwrap").hidden=mode==="chat";
  $("topics").hidden=mode!=="learn";
  paintPicker();
  greet();
  paintInput();
  if(window.Learn)Learn.sync(mode);
}
function setMode(m){
  if(m===mode)return;
  mode=m;
  topic="";
  paintMode();
  reset();
}
$("md-chat").onclick=()=>setMode("chat");
$("md-code").onclick=()=>{if(!premium){goSub();return}setMode("code")};
$("md-learn").onclick=()=>setMode("learn");
$("lang").onclick=e=>{e.stopPropagation();$("lang-panel").hidden=!$("lang-panel").hidden};

function reset(){
  convId=null;
  if(mode==="learn"){topic="";paintPicker();greet();paintInput();if(window.Learn)Learn.sync(mode)}
  $("thread").innerHTML="";
  $("hello").hidden=false;
  setEnded(false);
  closePanel();
  renderList();
  $("in").focus();
}
function closeSide(){$("side").classList.remove("open");$("scrim").classList.remove("on")}
function setView(v){
  view=v;
  $("r-home").classList.toggle("on",v==="home");
  $("r-cal").classList.toggle("on",v==="cal");
  $("calbtn").classList.toggle("on",v==="cal");
  $("side").classList.remove("collapsed");
  $("sidetitle").textContent=v==="home"?"Home":"Calendar";
  $("list").hidden=v!=="home";
  $("cal").hidden=v!=="cal";
  $("new").hidden=v!=="home";
  $("sbtn").hidden=v!=="home";
  if(v!=="home"){$("q").hidden=true;$("q").value=""}
  if(v==="cal"&&!calInit){
    const n=new Date();
    calY=n.getFullYear();calM=n.getMonth();calSel=dayKey(n.getTime());calInit=true;
  }
  renderList();
}
function openSearch(){
  setView("home");
  $("q").hidden=false;
  $("q").focus();
}
$("new").onclick=()=>{reset();closeSide()};
$("endnew").onclick=()=>{setView("home");reset()};
$("r-new").onclick=()=>{setView("home");reset()};
$("r-home").onclick=()=>{setView("home");reset()};
$("crumb-home").onclick=()=>{setView("home");reset()};
$("r-cal").onclick=()=>setView(view==="cal"?"home":"cal");
$("calbtn").onclick=()=>setView(view==="cal"?"home":"cal");
$("r-search").onclick=openSearch;
$("r-up").onclick=()=>openSettings("billing");
$("r-set").onclick=()=>openSettings("account");
$("burger").onclick=()=>{$("side").classList.add("open");$("scrim").classList.add("on")};
$("collapse").onclick=()=>{if(matchMedia("(max-width:760px)").matches)closeSide();else $("side").classList.add("collapsed")};
$("scrim").onclick=closeSide;
$("sbtn").onclick=()=>{$("q").hidden=!$("q").hidden;if(!$("q").hidden)$("q").focus();else{$("q").value="";renderList()}};
$("q").oninput=renderList;
async function logout(){try{await api("/api/logout",{method:"POST"})}catch(e){}try{localStorage.removeItem(TK)}catch(e){}location.href="./"}
$("out2").onclick=logout;
$("ageout").onclick=logout;

async function loadConvs(){
  const r=await api("/api/conversations"),d=await r.json();
  convs=d.conversations||[];
  renderList();
}
function convTime(c){
  const v=c.updatedAt||c.updated_at||c.updated||c.createdAt||c.created_at||c.created;
  if(v===undefined||v===null)return null;
  const t=typeof v==="number"?(v<1e12?v*1000:v):Date.parse(v);
  return isNaN(t)?null:t;
}
function groupOf(t){
  if(t===null)return "Recents";
  const now=new Date(),d=new Date(t),day=864e5;
  const start=new Date(now.getFullYear(),now.getMonth(),now.getDate()).getTime();
  if(t>=start)return "Today";
  if(t>=start-6*day)return "Last 7 days";
  if(d.getFullYear()===now.getFullYear()&&d.getMonth()===now.getMonth())return "Earlier this month";
  if(t>=start-60*day)return "Last month";
  return "Older";
}
function dayKey(t){const d=new Date(t);return d.getFullYear()+"-"+d.getMonth()+"-"+d.getDate()}
function modeOf(c){return c.mode==="code"?"code":c.mode==="learn"?"learn":"chat"}

/* chat rows: three dots menu */
let menuEl=null,listAll=false;
const LISTMAX=8;
function closeCmenu(){if(menuEl){menuEl.remove();menuEl=null}}
function convBtn(c){
  const row=document.createElement("div");
  row.className="conv"+(c.id===convId?" on":"");
  const t=document.createElement("button");
  t.type="button";
  t.className="t";
  t.textContent=c.title||"New chat";
  t.onclick=()=>{closeSide();openConv(c.id)};
  const d=document.createElement("button");
  d.type="button";
  d.className="cdots";
  d.setAttribute("aria-label","Chat options");
  d.innerHTML=DOTS;
  d.onclick=e=>{e.stopPropagation();openCmenu(d,c)};
  const ic=document.createElement("span");
  ic.className="ci";
  row.appendChild(ic);
  row.appendChild(t);
  row.appendChild(d);
  return row;
}
function openCmenu(btn,c){
  closeCmenu();
  const m=document.createElement("div");
  m.className="cmenu";
  const ren=document.createElement("button");
  ren.type="button";
  ren.className="pi";
  ren.innerHTML=IC_EDIT+"Rename";
  ren.onclick=()=>{closeCmenu();renameConv(c)};
  const del=document.createElement("button");
  del.type="button";
  del.className="pi danger";
  del.innerHTML=IC_TRASH+"Delete";
  del.onclick=()=>{closeCmenu();deleteConv(c)};
  m.appendChild(ren);
  m.appendChild(del);
  document.body.appendChild(m);
  const r=btn.getBoundingClientRect();
  m.style.top=Math.max(8,Math.min(r.bottom+4,innerHeight-m.offsetHeight-8))+"px";
  m.style.left=Math.max(8,Math.min(r.right-m.offsetWidth,innerWidth-m.offsetWidth-8))+"px";
  menuEl=m;
}
function askDialog(title,msg,val,okText){
  return new Promise(res=>{
    const ov=document.createElement("div");
    ov.className="overlay";
    ov.style.zIndex=80;
    const box=document.createElement("div");
    box.className="lmodal";
    const h=document.createElement("h3");
    h.textContent=title;
    box.appendChild(h);
    if(msg){const p=document.createElement("p");p.textContent=msg;box.appendChild(p)}
    let f=null;
    if(val!==null){f=document.createElement("input");f.className="sin full";f.maxLength=120;f.value=val;box.appendChild(f)}
    const ok=document.createElement("button");
    ok.type="button";ok.className="bp";ok.textContent=okText;
    const no=document.createElement("button");
    no.type="button";no.className="lx";no.textContent="Cancel";
    box.appendChild(ok);
    box.appendChild(no);
    ov.appendChild(box);
    document.body.appendChild(ov);
    const done=v=>{ov.remove();res(v)};
    ok.onclick=()=>done(f?f.value.trim():true);
    no.onclick=()=>done(null);
    ov.onmousedown=e=>{if(e.target===ov)done(null)};
    if(f){f.focus();f.select();f.onkeydown=e=>{if(e.key==="Enter")ok.click();if(e.key==="Escape")no.click()}}
  });
}
async function renameConv(c){
  const v=await askDialog("Rename chat",null,c.title||"","Save");
  if(!v||v===c.title)return;
  const r=await api("/api/conversations/"+c.id,{method:"PATCH",headers:JSONH,body:JSON.stringify({title:v})});
  if(r.ok){c.title=v;renderList()}
}
async function deleteConv(c){
  const ok=await askDialog("Delete chat?","This chat will be permanently deleted.",null,"Delete");
  if(!ok)return;
  const r=await api("/api/conversations/"+c.id,{method:"DELETE"});
  if(!r.ok)return;
  convs=convs.filter(x=>x.id!==c.id);
  if(c.id===convId)reset();else renderList();
}
function renderCal(){
  const by={};
  convs.forEach(c=>{const t=convTime(c);if(t===null)return;const k=dayKey(t);(by[k]=by[k]||[]).push(c)});
  const lead=(new Date(calY,calM,1).getDay()+6)%7,total=new Date(calY,calM+1,0).getDate(),todayK=dayKey(Date.now());
  $("calt").textContent=MONTHS[calM]+" "+calY;
  const g=$("calg");
  g.innerHTML="";
  DOWS.forEach(d=>{const s=document.createElement("span");s.className="dow";s.textContent=d;g.appendChild(s)});
  for(let i=0;i<lead;i++)g.appendChild(document.createElement("span"));
  for(let d=1;d<=total;d++){
    const k=calY+"-"+calM+"-"+d,b=document.createElement("button");
    b.type="button";
    b.className="cd"+(k===todayK?" today":"")+(by[k]?" has":"")+(k===calSel?" sel":"");
    b.textContent=d;
    b.onclick=()=>{calSel=k;renderCal()};
    g.appendChild(b);
  }
  const items=(by[calSel]||[]).slice().sort((a,b)=>(convTime(b)||0)-(convTime(a)||0));
  const p=(calSel||"").split("-").map(Number);
  const label=p.length===3?new Date(p[0],p[1],p[2]).toLocaleDateString([],{weekday:"short",day:"numeric",month:"short"}):"";
  $("caldh").textContent=label+(items.length?" \u00b7 "+items.length+" chat"+(items.length===1?"":"s"):"");
  const lst=$("cald");
  lst.innerHTML="";
  if(!items.length){
    const e=document.createElement("div");
    e.className="cempty";
    e.textContent="No chats on this day.";
    lst.appendChild(e);
  }
  items.forEach(c=>lst.appendChild(convBtn(c)));
}
$("calp").onclick=()=>{calM--;if(calM<0){calM=11;calY--}renderCal()};
$("caln").onclick=()=>{calM++;if(calM>11){calM=0;calY++}renderCal()};
function renderList(){
  setCrumb();
  if(view==="cal"){renderCal();return}
  const q=$("q").value.trim().toLowerCase();
  $("list").innerHTML="";
  let n=0;
  const items=convs.filter(c=>modeOf(c)===mode&&(!q||(c.title||"").toLowerCase().includes(q)));
  const shown=(q||listAll)?items:items.slice(0,LISTMAX);
  shown.forEach(c=>{$("list").appendChild(convBtn(c));n++});
  if(!q&&items.length>LISTMAX){
    const v=document.createElement("button");
    v.type="button";
    v.className="vall";
    v.textContent=listAll?"Show less":"View all";
    v.onclick=()=>{listAll=!listAll;renderList()};
    $("list").appendChild(v);
  }
  if(!n){
    const e=document.createElement("div");
    e.className="cempty";
    e.textContent=q?"No chats found.":(mode==="code"?"No code chats yet.":mode==="learn"?"No lessons yet.":"No chats yet.");
    $("list").appendChild(e);
  }
}
async function openConv(id){
  const r=await api("/api/conversations/"+id);
  if(!r.ok)return;
  const c=await r.json();
  convId=c.id;
  const m=modeOf(c);
  mode=m;
  topic=m==="learn"?(c.topic||""):"";
  paintMode();
  closePanel();
  $("thread").innerHTML="";
  if(c.messages&&c.messages.length)c.messages.forEach(x=>add(x.role,x.text,x.thinking,x.ts?clock(new Date(x.ts)):null,x.sources||x.citations,x.steps));else $("hello").hidden=false;
  setEnded(c.ended);
  renderList();
}

function openSettings(t){
  $("settings").hidden=false;
  $("stitle").textContent=TITLES[t]||"Settings";
  document.querySelectorAll(".snav button").forEach(b=>b.classList.toggle("on",b.dataset.t===t));
  document.querySelectorAll("[data-p]").forEach(s=>{s.hidden=s.dataset.p!==t});
  if(t==="billing"&&!premium)loadPacks();
  closeSide();
}
document.querySelectorAll(".snav button").forEach(b=>b.onclick=()=>openSettings(b.dataset.t));
$("sclose").onclick=()=>{$("settings").hidden=true};
$("settings").addEventListener("mousedown",e=>{if(e.target===$("settings"))$("settings").hidden=true});
$("pill").onclick=()=>openSettings("billing");
$("gosub").onclick=goSub;

function showLimit(){
  const u=(me&&me.usage)||{};
  const ai=u.kind==="ai";
  $("ltime").textContent=left();
  $("lbody").textContent=ai?"The AI limited your usage.":"You've used all of your free usage and have no tokens left.";
  $("lnote").textContent=ai&&u.note?u.note:"";
  $("lnote").hidden=!(ai&&u.note);
  $("limit").hidden=false;
}
$("lclose").onclick=()=>{$("limit").hidden=true};
$("limit").addEventListener("mousedown",e=>{if(e.target===$("limit"))$("limit").hidden=true});
$("lbuy").onclick=()=>{$("limit").hidden=true;openSettings("billing")};
$("lcode").onclick=()=>{$("limit").hidden=true;openSettings("billing");setTimeout(()=>{if(!$("codein").offsetParent)return;$("codein").focus()},60)};

function showAge(){
  $("agebox").hidden=false;
  setTimeout(()=>$("agein").focus(),50);
}
$("agego").onclick=async()=>{
  const n=Math.floor(Number($("agein").value)),er=$("ageerr");
  er.textContent="";
  if(!n||n<1||n>120){er.textContent="Enter a valid age.";return}
  $("agego").disabled=true;
  try{
    const r=await api("/api/age",{method:"POST",headers:JSONH,body:JSON.stringify({age:n})});
    const d=await r.json().catch(()=>({}));
    if(r.ok){
      me.age=d.age;
      $("sage").textContent=d.age;
      $("agebox").hidden=true;
      inp.focus();
    }else{
      er.textContent=d.error==="too_young"?"You must be 13 or older to use asaplimo.":"Could not save your age. Try again.";
    }
  }catch(e){
    if(e.message!=="auth")er.textContent="Could not reach the server.";
  }finally{
    $("agego").disabled=false;
  }
};
$("agein").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();$("agego").click()}};

document.addEventListener("keydown",e=>{
  if(e.key!=="Escape")return;
  const fs=document.querySelector(".sim.full");
  if(fs){setFull(fs,false);return}
  closeCmenu();
  $("settings").hidden=true;
  $("limit").hidden=true;
  $("model-panel").hidden=true;
  $("effort-panel").hidden=true;
  $("lang-panel").hidden=true;
  $("plus-menu").hidden=true;
  $("pmenu").hidden=true;
  if(!$("panel").hidden)closePanel();
});
document.addEventListener("click",e=>{
  if(!e.target.closest(".cmenu"))closeCmenu();
  if(!e.target.closest(".mwrap")){$("model-panel").hidden=true;$("effort-panel").hidden=true}
  if(!e.target.closest(".lwrap"))$("lang-panel").hidden=true;
  if(!e.target.closest("#plus-menu"))$("plus-menu").hidden=true;
  if(!e.target.closest(".psplit"))$("pmenu").hidden=true;
});

function paintAv(el){
  el.innerHTML="";
  if(me.avatarUrl){const i=document.createElement("img");i.src=me.avatarUrl;i.alt="";el.appendChild(i)}
  else el.textContent=(me.shown||"?").charAt(0).toUpperCase();
}
function applyUsage(){
  const u=me.usage||{};
  const tk=u.tokens||0;
  limited=!premium&&!!u.limited&&u.limitedUntil>Date.now();
  limitUntil=limited?u.limitedUntil:0;
  const lim=u.limit||0,used=u.used||0;
  const pct=premium||!lim?0:Math.min(100,Math.round(used/lim*100));
  $("ubar").style.width=(limited?100:pct)+"%";
  $("ubarw").classList.toggle("full",limited||pct>=100);
  $("ubarw").hidden=premium;
  $("uplan").textContent=premium?"Unlimited":tk.toLocaleString()+" tokens";
  $("uplan").classList.toggle("pro",premium);
  $("utext").textContent=premium?"Unlimited usage":(limited?"Out of usage":used+" of "+lim+" free usage used");
  $("ustatus").textContent=premium?"Your account has no usage limits.":(limited?"Free usage resets in "+left()+", or buy tokens to keep going.":(tk?tk.toLocaleString()+" tokens are used after your free usage.":"You can keep chatting."));
  $("uh1").textContent="Free accounts get "+lim+" free usage points. A normal chat message costs 1, and big code updates cost more (about 1 point per 25 lines of code, up to 30). When they run out, tokens you bought are used. With no tokens left, your next wait is "+(u.nextWaitHours||1)+(u.nextWaitHours===1?" hour":" hours")+".";
  const ai=limited&&u.kind==="ai"&&u.note;
  $("unotebox").hidden=!ai;
  if(ai)$("unote").textContent=u.note;
  $("pill").hidden=premium;
  const tt=tk?tk.toLocaleString()+' tokens &middot; ':"";
  $("pill").innerHTML=limited?'<span class="long">Out of usage &middot; resets in '+left()+' &middot; </span><b>Buy tokens</b>':'<span class="long">'+used+'/'+lim+' free used &middot; '+tt+'</span><b>Tokens</b>';
  $("planname").textContent=premium?"Unlimited":tk.toLocaleString()+" tokens";
  $("planname").classList.toggle("pro",premium);
  $("plansub").textContent=premium?"No usage limits":"Used after your free usage runs out";
  $("gosub").textContent=premium?"View subscription":"Get Premium";
  $("subsub").textContent=premium?"You have Premium":"Unlimited messages and premium models";
  paintInput();
}
function applyMe(){
  premium=!!(me.paid||me.networkUnlocked);
  me.shown=me.displayName||me.name||(me.email||"").split("@")[0]||"there";
  $("semail").textContent=me.email||"";
  $("sage").textContent=me.age||"Not set";
  $("fname").value=me.displayName||me.name||"";
  paintAv($("bigav"));paintAv($("rbadge"));
  $("r-up").hidden=premium;
  $("code-tag").hidden=premium;
  $("payarea").hidden=premium;
  $("paid").hidden=!premium;
  $("traincard").hidden=!premium;
  $("trainopt").checked=!!me.trainOptIn;
  greet();
  applyUsage();
  if(window.Learn&&mode==="learn")Learn.sync(mode);
  if(!me.age)showAge();
}
async function refreshMe(){
  const r=await api("/api/me"),d=await r.json();
  if(!d.authenticated){location.href="./";return}
  me=d;applyMe();
}
setInterval(()=>{
  if(!me)return;
  if(limited&&Date.now()>=limitUntil){refreshMe().catch(()=>{});return}
  applyUsage();
  if(!$("limit").hidden)$("ltime").textContent=left();
},20000);
async function saveProfile(p){
  const r=await api("/api/profile",{method:"POST",headers:JSONH,body:JSON.stringify(p)});
  if(r.ok){const d=await r.json();me.displayName=d.displayName;me.avatarUrl=d.avatarUrl;applyMe()}
}
$("fname").onchange=()=>saveProfile({displayName:$("fname").value});
$("trainopt").onchange=async()=>{
  const el=$("trainopt"),want=el.checked;
  el.disabled=true;
  try{
    const r=await api("/api/training-optin",{method:"POST",headers:JSONH,body:JSON.stringify({optIn:want})});
    if(r.ok)me.trainOptIn=want;else el.checked=!want;
  }catch(e){el.checked=!want}
  el.disabled=false;
};
$("bigav").onclick=()=>$("photo").click();
$("photo").onchange=e=>{
  const f=e.target.files[0];
  e.target.value="";
  if(!f)return;
  const url=URL.createObjectURL(f),im=new Image();
  im.onload=()=>{
    const s=Math.min(im.width,im.height),c=document.createElement("canvas");
    c.width=c.height=256;
    c.getContext("2d").drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,256,256);
    URL.revokeObjectURL(url);
    saveProfile({avatarUrl:c.toDataURL("image/jpeg",.85)});
  };
  im.src=url;
};

async function loadPacks(){
  if(packsLoaded)return;
  try{
    const r=await api("/api/tokens"),d=await r.json();
    const box=$("packs");
    box.innerHTML="";
    (d.packs||[]).forEach(p=>{
      const row=document.createElement("div");
      row.className="srow";
      const l=document.createElement("div");
      const t=document.createElement("div");
      t.className="sl";
      t.textContent=p.tokens.toLocaleString()+" tokens";
      const s=document.createElement("small");
      s.textContent="$"+(p.cents/100).toFixed(2)+" one-time";
      l.appendChild(t);
      l.appendChild(s);
      const b=document.createElement("button");
      b.type="button";
      b.className="b2";
      b.textContent="Buy";
      b.onclick=()=>buyPack(p.id,b);
      row.appendChild(l);
      row.appendChild(b);
      box.appendChild(row);
    });
    packsLoaded=true;
  }catch(e){
    if(e.message!=="auth")$("payerr").textContent="Could not load token packs."
  }
}
async function buyPack(id,b){
  const er=$("payerr");
  er.textContent="";
  b.disabled=true;
  try{
    const r=await api("/api/tokens/checkout",{method:"POST",headers:JSONH,body:JSON.stringify({pack:id})});
    const d=await r.json().catch(()=>({}));
    if(d.url){location.href=d.url;return}
    er.textContent="Could not start checkout. Try again.";
  }catch(e){
    if(e.message!=="auth")er.textContent="Could not reach the server.";
  }finally{
    b.disabled=false;
  }
}
$("codebtn").onclick=async()=>{
  const r=await api("/api/network-unlock",{method:"POST",headers:JSONH,body:JSON.stringify({code:$("codein").value})});
  if(r.ok){$("codeerr").textContent="";await refreshMe();loadModels()}
  else $("codeerr").textContent="That code isn't valid.";
};
function pollTokens(){
  const before=(me&&me.usage&&me.usage.tokens)||0;
  let n=0;
  const iv=setInterval(async()=>{
    n++;
    try{await refreshMe()}catch(e){}
    if(((me.usage&&me.usage.tokens)||0)>before||n>=8)clearInterval(iv);
  },2500);
}

const EFFORTS=[["low","Low"],["medium","Medium"],["high","High"],["extra","Extra"],["max","Max"]];
let effort="medium";
try{const e=localStorage.getItem("asaplimo_effort");if(EFFORTS.some(x=>x[0]===e))effort=e}catch(e){}
const STDEFF=["low","medium","high"];
const isQ=()=>cur==="quando-0.2";
// Normal models only have Low / Medium / High; Extra and Max count as High there.
const effOf=()=>STDEFF.indexOf(effort)>=0?effort:"high";
const effortLabel=()=>{const id=isQ()?effort:effOf();return (EFFORTS.find(x=>x[0]===id)||EFFORTS[1])[1]};
function paintEffort(){
  const p=$("effort-panel");
  p.innerHTML="";
  const d=document.createElement("div");
  d.className="efd";
  d.textContent=isQ()?"Higher effort means more models work together on your answer, but it takes longer.":"Higher effort means the model thinks longer and more carefully, but it takes longer.";
  p.appendChild(d);
  const shown=isQ()?EFFORTS:EFFORTS.filter(x=>STDEFF.indexOf(x[0])>=0);
  const curId=isQ()?effort:effOf();
  shown.forEach(([id,label])=>{
    const b=document.createElement("button");
    b.type="button";
    b.className="mrow efr";
    const n=document.createElement("span");
    n.textContent=label;
    b.appendChild(n);
    if(id==="medium"){const t=document.createElement("span");t.className="mtag";t.textContent="Recommended";b.appendChild(t)}
    if(id==="max"||(id==="high"&&!isQ())){const t=document.createElement("span");t.className="mtag warn";t.textContent="Slowest";b.appendChild(t)}
    if(id===curId){const k=document.createElement("span");k.className="efk";k.textContent="\u2713";b.appendChild(k)}
    b.onclick=()=>{
      effort=id;
      try{localStorage.setItem("asaplimo_effort",id)}catch(e){}
      loadModels();
    };
    p.appendChild(b);
  });
}
async function loadModels(){
  const r=await api("/api/models"),d=await r.json();
  models=d.models||[];cur=d.current;
  const m=models.find(x=>x.id===cur);
  $("mname").textContent=m?m.label+(cur==="quando-0.2"?" \u00b7 "+effortLabel():""):"Model";
  iconFor($("micon"),m&&m.maker);
  const panel=$("model-panel");
  panel.innerHTML="";
  models.forEach(x=>{
    const b=document.createElement("button");
    b.type="button";
    b.dataset.id=x.id;
    b.className="mrow"+(x.id===cur?" on":"");
    if(MICONS[x.maker]){
      const ic=document.createElement("img");
      ic.className="mi";
      ic.alt="";
      iconFor(ic,x.maker);
      b.appendChild(ic);
    }
    const n=document.createElement("span");
    n.textContent=x.label+(x.cost>1?" \u00b7 "+x.cost+"x usage":"");
    b.appendChild(n);
    if(x.premium&&!premium){
      const t=document.createElement("span");
      t.className="mtag";
      t.textContent="Premium";
      b.appendChild(t);
    }
    b.onclick=async()=>{
      panel.hidden=true;
      if(x.locked){goSub();return}
      const s=await api("/api/set-model",{method:"POST",headers:JSONH,body:JSON.stringify({model:x.id})});
      if(s.ok){
        await loadModels();
        if(x.id==="quando-0.2")panel.hidden=false;
      }
    };
    panel.appendChild(b);
  });
  {
    const er=document.createElement("button");
    er.type="button";
    er.className="mrow effrow";
    const a=document.createElement("span");
    a.textContent="Effort";
    const t=document.createElement("span");
    t.className="mtag";
    t.textContent=effortLabel()+" \u203a";
    er.appendChild(a);
    er.appendChild(t);
    er.onclick=e=>{
      e.stopPropagation();
      const ep=$("effort-panel");
      paintEffort();
      ep.hidden=!ep.hidden;
      const mob=matchMedia("(max-width:760px)").matches;
      const wr=panel.parentNode.getBoundingClientRect();
      const fits=wr.left+panel.offsetWidth+8+210<innerWidth-12;
      ep.style.left=mob?"":(fits?panel.offsetWidth+8:-218)+"px";
      if(!ep.hidden&&matchMedia("(max-width:760px)").matches)panel.hidden=true;
    };
    panel.appendChild(er);
  }
  $("effort-panel").hidden=true;
}
$("model-btn").onclick=()=>{$("model-panel").hidden=!$("model-panel").hidden;$("effort-panel").hidden=true};

const inp=$("in");
let think=false;
try{think=localStorage.getItem("asaplimo_think")==="1"}catch(e){}
function paintThink(){
  $("think").classList.toggle("on",think);
  $("think").setAttribute("aria-pressed",think?"true":"false");
}
$("think").onclick=()=>{
  think=!think;
  try{localStorage.setItem("asaplimo_think",think?"1":"0")}catch(e){}
  paintThink();
};
let pend=[];
function drawPend(){$("pchips").hidden=!pend.length}
function upd(){$("send").disabled=busy||ended||(!limited&&!inp.value.trim()&&!img&&!pend.length)}
function addPend(t){
  const el=pcardEl(t);
  pend.push({text:t,el});
  $("pchips").appendChild(el);
  drawPend();upd();
}
inp.addEventListener("paste",e=>{
  if(ended){e.preventDefault();return}
  if(limited){e.preventDefault();showLimit();return}
  const cd=e.clipboardData||window.clipboardData;
  let pic=Array.from(cd.files||[]).find(f=>f.type.startsWith("image/"));
  if(!pic){
    const it=Array.from(cd.items||[]).find(i=>i.kind==="file"&&i.type.startsWith("image/"));
    if(it)pic=it.getAsFile();
  }
  if(pic){
    e.preventDefault();
    takeImage(pic);
    return;
  }
  const t=cd.getData("text");
  if(t&&t.split("\n").length>LONG){
    e.preventDefault();
    addPend(t);
  }
});
function grow(){inp.style.height="auto";inp.style.height=Math.min(inp.scrollHeight,200)+"px"}
inp.oninput=()=>{grow();upd()};
inp.onkeydown=e=>{
  if(ended){
    if(e.key==="Enter")e.preventDefault();
    return;
  }
  if(limited){
    if(!e.ctrlKey&&!e.metaKey&&!e.altKey&&(e.key.length===1||e.key==="Enter")){e.preventDefault();showLimit()}
    return;
  }
  if(e.key==="Enter"&&!e.shiftKey&&!e.isComposing){e.preventDefault();send()}
};
$("form").addEventListener("mousedown",e=>{if(limited&&!ended){e.preventDefault();showLimit()}});
$("form").onsubmit=e=>{e.preventDefault();send()};
$("attach").onclick=e=>{
  e.stopPropagation();
  if(ended)return;
  if(limited){showLimit();return}
  $("plus-menu").hidden=!$("plus-menu").hidden;
};
$("m-img").onclick=()=>{$("plus-menu").hidden=true;$("file").click()};
$("m-txt").onclick=()=>{$("plus-menu").hidden=true;$("tfile").click()};

const TXT=/\.(txt|md|js|mjs|ts|jsx|tsx|json|html|css|py|java|c|cpp|h|cs|go|rs|rb|php|sh|yml|yaml|xml|sql|log|csv|kt|lua|swift|gradle|properties|toml)$/i;
function takeText(f){
  if(!f||f.size>2e6)return;
  const rd=new FileReader();
  rd.onload=()=>addPend(String(rd.result));
  rd.readAsText(f);
}
function takeImage(f){
  if(!f||f.size>8e6)return;
  const rd=new FileReader();
  rd.onload=()=>{img={mimeType:f.type,data:String(rd.result).split(",")[1]};$("chipn").textContent=f.name;$("chip").hidden=false;upd()};
  rd.readAsDataURL(f);
}
function takeFile(f){
  if(!f)return;
  if(f.type.startsWith("image/"))takeImage(f);
  else if(f.type.startsWith("text/")||TXT.test(f.name))takeText(f);
}
$("tfile").onchange=e=>{const f=e.target.files[0];e.target.value="";takeText(f)};
$("file").onchange=e=>{const f=e.target.files[0];e.target.value="";takeImage(f)};

let dragN=0;
const hasFiles=e=>e.dataTransfer&&Array.from(e.dataTransfer.types||[]).includes("Files");
window.addEventListener("dragenter",e=>{
  if(!hasFiles(e))return;
  e.preventDefault();
  dragN++;
  if(!ended&&!limited)$("drop").classList.add("on");
});
window.addEventListener("dragover",e=>{if(hasFiles(e))e.preventDefault()});
window.addEventListener("dragleave",e=>{
  if(!hasFiles(e))return;
  dragN=Math.max(0,dragN-1);
  if(!dragN)$("drop").classList.remove("on");
});
window.addEventListener("drop",e=>{
  if(!hasFiles(e))return;
  e.preventDefault();
  dragN=0;
  $("drop").classList.remove("on");
  if(ended)return;
  if(limited){showLimit();return}
  Array.from(e.dataTransfer.files).forEach(takeFile);
});

function clearImg(){img=null;$("chip").hidden=true}
$("chipx").onclick=()=>{clearImg();upd()};

function puterText(res){
  if(typeof res==="string")return res;
  const c=res&&res.message&&res.message.content;
  if(typeof c==="string")return c;
  if(Array.isArray(c))return c.map(p=>p&&p.text?p.text:"").join("");
  return res&&res.text?res.text:"";
}
function puterThink(res){const r=res&&res.message&&res.message.reasoning;return typeof r==="string"&&r.trim()?r:null}
async function puterChatEff(pm,lead){
  const o={model:pm};
  if(/^gpt-/.test(pm))o.reasoning_effort=effOf();
  try{return await puter.ai.chat.apply(puter.ai,lead.concat([o]))}
  catch(e){
    if(!o.reasoning_effort)throw e;
    delete o.reasoning_effort;
    return await puter.ai.chat.apply(puter.ai,lead.concat([o]));
  }
}
async function runPuter(text,sent){
  const prep=await api("/api/puter-prepare",{method:"POST",headers:JSONH,body:JSON.stringify({model:cur,conversationId:convId,language:mode==="code"?lang:"",effort:effOf()})});
  if(!prep.ok)return prep;
  const p=await prep.json();
  const pm=cur.slice(6);
  let res;
  if(sent){
    res=await puterChatEff(pm,[p.system+"\n\n"+text,"data:"+sent.mimeType+";base64,"+sent.data]);
  }else{
    const msgs=[{role:"system",content:p.system}].concat(p.messages,[{role:"user",content:text}]);
    res=await puterChatEff(pm,[msgs]);
  }
  const reply=puterText(res);
  return api("/api/puter-commit",{method:"POST",headers:JSONH,body:JSON.stringify({model:cur,message:text,reply:reply||"No response.",thinking:puterThink(res),hadImage:!!sent,conversationId:convId})});
}
const QPLANS={
  low:{direct:"puter:gpt-5.4-nano"},
  medium:{direct:"puter:gpt-6-luna"},
  high:{drafts:["puter:gpt-6-luna","puter:gemini-3.5-flash-lite","srv:gemini-3.5-flash-lite"],synth:"puter:claude-sonnet-4-6"},
  extra:{drafts:["puter:gpt-6-luna","puter:claude-sonnet-4-6","puter:gemini-3.5-flash-lite","srv:gemini-3.5-flash-lite","srv:openai/gpt-oss-120b"],synth:"puter:claude-opus-4-8"},
  max:{drafts:["puter:gpt-5.4-nano","puter:gpt-6-luna","puter:claude-sonnet-4-6","puter:gemini-3.5-flash-lite","srv:gemini-3.5-flash-lite","srv:openai/gpt-oss-120b"],synth:"puter:claude-opus-4-8",review:true}
};
function quandoMsgs(p,text){return [{role:"system",content:p.system}].concat(p.messages,[{role:"user",content:text}])}
function qname(id){
  const k=id.indexOf("srv:")===0?id.slice(4):id;
  const m=models.find(x=>x.id===k);
  return m?m.label:k;
}
async function quandoDraft(id,p,text){
  if(id.indexOf("srv:")===0){
    const r=await api("/api/quando-draft",{method:"POST",headers:JSONH,body:JSON.stringify({model:id.slice(4),conversationId:convId,message:text,language:mode==="code"?lang:""})});
    if(!r.ok)return "";
    const d=await r.json().catch(()=>({}));
    return d.reply||"";
  }
  return puterText(await puter.ai.chat(quandoMsgs(p,text),{model:id.slice(6)}));
}
async function runQuando(text,sent,live){
  const plan=sent?{direct:"puter:gemini-3.5-flash-lite"}:(QPLANS[effort]||QPLANS.medium);
  const fin=plan.direct||plan.synth;
  const s0=live.add("Effort "+effortLabel()+": "+(plan.direct?qname(fin)+" answers alone":plan.drafts.length+" models draft, then "+qname(fin)+" combines them"));
  s0.done();
  const prep=await api("/api/puter-prepare",{method:"POST",headers:JSONH,body:JSON.stringify({model:fin,persona:"quando-0.2",conversationId:convId,language:mode==="code"?lang:""})});
  if(!prep.ok){s0.fail("Could not start");live.finish();return prep}
  const p=await prep.json();
  const fm=fin.slice(6);
  let reply="";
  if(plan.direct){
    const s=live.add(qname(fin)+" is answering");
    try{
      if(sent)reply=puterText(await puter.ai.chat(p.system+"\n\n"+text,"data:"+sent.mimeType+";base64,"+sent.data,{model:fm}));
      else reply=puterText(await puter.ai.chat(quandoMsgs(p,text),{model:fm}));
      s.done(qname(fin)+" answered");
    }catch(e){s.fail(qname(fin)+" failed");throw e}
  }else{
    const got=await Promise.all(plan.drafts.map(async id=>{
      const s=live.add(qname(id)+" is drafting");
      try{
        const v=await quandoDraft(id,p,text);
        if(!v||!v.trim()){s.fail(qname(id)+" returned nothing");return ""}
        s.done(qname(id)+" finished a draft");
        return v.trim();
      }catch(e){
        s.fail(qname(id)+" failed");
        return "";
      }
    }));
    const drafts=got.filter(Boolean);
    if(!drafts.length){
      const s=live.add(qname(fin)+" is answering on its own");
      reply=puterText(await puter.ai.chat(quandoMsgs(p,text),{model:fm}));
      s.done(qname(fin)+" answered");
    }else{
      const s=live.add("Passing "+drafts.length+" draft"+(drafts.length===1?"":"s")+" to "+qname(fin));
      const joined=drafts.map((d,i)=>"[DRAFT "+(i+1)+"]\n"+d).join("\n\n");
      const ask=text+"\n\n---\nInternal drafts written by other assistants for the message above. Combine their best parts, fix any mistakes, and write one final answer in your own voice. Follow all formatting rules. Never mention drafts or other assistants.\n\n"+joined;
      try{
        reply=puterText(await puter.ai.chat(quandoMsgs(p,ask),{model:fm}));
        s.done(qname(fin)+" wrote the answer");
      }catch(e){s.fail(qname(fin)+" failed");throw e}
      if(plan.review&&reply){
        const c=live.add(qname(fin)+" is double-checking the answer");
        const chk=text+"\n\n---\nHere is a proposed final answer:\n\n"+reply+"\n\nCheck it carefully for errors, gaps and anything unclear. Output only the corrected final answer, with no mention of this check.";
        try{
          const fixed=puterText(await puter.ai.chat(quandoMsgs(p,chk),{model:fm}));
          if(fixed)reply=fixed;
          c.done("Answer checked");
        }catch(e){c.fail("Double-check failed")}
      }
    }
  }
  live.finish();
  return api("/api/puter-commit",{method:"POST",headers:JSONH,body:JSON.stringify({model:fin,message:text,reply:reply||"No response.",thinking:null,steps:live.log,hadImage:!!sent,conversationId:convId})});
}
async function send(over){
  if(ended)return;
  if(limited){showLimit();return}
  if(mode==="learn"&&!topic){$("lang-panel").hidden=false;return}
  const redo=typeof over==="string";
  let text=(redo?over:inp.value).trim();
  if((!text&&!img&&!pend.length)||busy)return;
  const useQuando=cur==="quando-0.2";
  const usePuter=useQuando||(typeof cur==="string"&&cur.indexOf("puter:")===0);
  if(usePuter){
    try{
      if(typeof puter==="undefined")throw new Error("puter_missing");
      if(!puter.auth.isSignedIn())await puter.auth.signIn();
    }catch(e){
      add("assistant","Puter sign-in is required to use this model.");
      return;
    }
  }
  if(!redo){
    if(text.split("\n").length>LONG)text="<pasted_text>\n"+text+"\n</pasted_text>";
    pend.forEach(p=>{text+=(text?"\n\n":"")+"<pasted_text>\n"+p.text+"\n</pasted_text>"});
  }
  busy=true;
  const um=add("user",text||"(image)",null,clock(new Date()));
  const sent=redo?null:img;
  if(!redo){
    if(vdoc&&vdoc.title==="Pasted text")closePanel();
    pend=[];$("pchips").innerHTML="";drawPend();
    inp.value="";grow();clearImg();
  }
  upd();
  const t=typing();
  const live=useQuando?liveSteps(t):null;
  try{
    if(!convId){
      const r=await api("/api/conversations",{method:"POST",headers:JSONH,body:JSON.stringify({mode,topic:mode==="learn"?topic:""})});
      if(r.status===402){t.remove();um.remove();goSub();return}
      convId=(await r.json()).id;
    }
    let r;
    if(useQuando){
      r=await runQuando(text||"Describe this image.",sent,live);
    }else if(usePuter){
      r=await runPuter(text||"Describe this image.",sent);
    }else{
      const body={message:text||"Describe this image.",conversationId:convId,language:mode==="code"?lang:"",think:think,effort:effOf()};
      if(sent)body.image=sent;
      r=await api("/api/chat",{method:"POST",headers:JSONH,body:JSON.stringify(body)});
    }
    t.remove();
    if(r.status===429){
      const d=await r.json().catch(()=>({}));
      um.remove();
      if(d.usage){me.usage=d.usage;applyUsage()}
      showLimit();
      return;
    }
    if(r.status===403){
      const d=await r.json().catch(()=>({}));
      um.remove();
      if(d.error==="conversation_ended")setEnded(true);
      else if(d.error==="age_required")showAge();
      else add("assistant","Something went wrong. Please try again.");
      return;
    }
    if(r.status===402){
      um.remove();
      add("assistant","That model is Premium. Pick a free model or get Premium on the subscription page.");
      return;
    }
    if(!r.ok){const ed=await r.json().catch(()=>({}));add("assistant","Something went wrong."+(ed.detail?"\n\n"+ed.detail:(ed.error?"\n\n"+ed.error:"")));return}
    const d=await r.json();
    if(d.usage){me.usage=d.usage;applyUsage()}
    const am=add("assistant",d.reply||"No response.",d.thinking,null,d.sources||d.citations,d.steps);
    if(d.ended)setEnded(true);
    const dcs=am.querySelectorAll(".dcard");
    if(dcs.length&&!matchMedia("(max-width:760px)").matches)openViewer(+dcs[dcs.length-1].dataset.doc);
    loadConvs();
  }catch(e){
    t.remove();
    add("assistant",usePuter?"limitations have exceeeded wait for a bit.":"Could not reach the server.");
  }
  finally{busy=false;upd();if(!limited&&!ended)inp.focus()}
}

async function init(){
  if(!tok()){location.href="./";return}
  try{
    await refreshMe();
    theme(document.documentElement.getAttribute("data-theme")||"light");
    buildTopicGrid();
    paintThink();
    paintMode();
    $("app").classList.add("on");
    loadConvs();loadModels();
    if(new URLSearchParams(location.search).get("tokens")==="success"){
      history.replaceState(null,"",location.pathname);
      openSettings("billing");
      pollTokens();
    }
    if(!limited&&me.age)inp.focus();
  }catch(e){if(e.message!=="auth")location.href="./"}
}
init();
