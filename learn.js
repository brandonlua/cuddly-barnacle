(function(){
  const KEY="asaplimo_learn";
  const UNITS=["Basics","Variables & Types","Conditions","Loops","Functions","Data Structures","Errors & Debugging","Mini Project"];
  const LEVELS=[
    {n:"I'm new",s:"Start from the very beginning",skip:0},
    {n:"I know a little",s:"I've written a few small programs",skip:2},
    {n:"I'm pretty good",s:"Skip the easy stuff",skip:4}
  ];
  const GOOD=["Correct!","Nice!","Perfect!","Nailed it!","Great job!"];
  const LOCK='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>';
  const SPARKS=[0,45,90,135,180,225,270,315].map(a=>'<path d="M0-9V-4" transform="rotate('+a+')"/>').join("");
  const MASCOT=
    '<svg viewBox="0 -10 120 140" width="100%" height="100%" aria-hidden="true">'+
    '<ellipse cx="60" cy="126" rx="30" ry="4.5" fill="rgba(0,0,0,.18)"/>'+
    '<ellipse cx="40" cy="114" rx="12" ry="6.5" fill="#b9553a"/>'+
    '<ellipse cx="80" cy="114" rx="12" ry="6.5" fill="#b9553a"/>'+
    '<g class="marm l"><ellipse cx="9" cy="80" rx="8" ry="13" fill="#c25d41"/></g>'+
    '<g class="marm r"><ellipse cx="111" cy="80" rx="8" ry="13" fill="#c25d41"/></g>'+
    '<circle cx="60" cy="64" r="50" fill="#d1684a"/>'+
    '<path d="M25 46a40 40 0 0 1 30-23" stroke="rgba(255,255,255,.4)" stroke-width="6" stroke-linecap="round" fill="none"/>'+
    '<g transform="translate(60 8)"><g class="mspark" stroke="#fff" stroke-width="3.2" stroke-linecap="round">'+SPARKS+'</g></g>'+
    '<ellipse cx="30" cy="80" rx="7" ry="5" fill="#f4906f" opacity=".7"/>'+
    '<ellipse cx="90" cy="80" rx="7" ry="5" fill="#f4906f" opacity=".7"/>'+
    '<g class="eyes">'+
    '<g class="eye"><ellipse cx="43" cy="60" rx="9" ry="11" fill="#fff"/><circle cx="45" cy="62" r="5.5" fill="#2a1a14"/><circle cx="47" cy="59" r="1.9" fill="#fff"/></g>'+
    '<g class="eye"><ellipse cx="77" cy="60" rx="9" ry="11" fill="#fff"/><circle cx="79" cy="62" r="5.5" fill="#2a1a14"/><circle cx="81" cy="59" r="1.9" fill="#fff"/></g>'+
    '</g>'+
    '<g class="happyeyes" stroke="#2a1a14" stroke-width="4" stroke-linecap="round" fill="none"><path d="M34 64q9-13 18 0"/><path d="M68 64q9-13 18 0"/></g>'+
    '<g class="sadbrow" stroke="#2a1a14" stroke-width="3.5" stroke-linecap="round" fill="none"><path d="M33 45l17 6"/><path d="M87 45l-17 6"/></g>'+
    '<path class="tear" d="M33 72q-5 9 0 12q5-3 0-12z" fill="#8fd3ff"/>'+
    '<path class="mo smile" d="M48 82q12 11 24 0" stroke="#2a1a14" stroke-width="3.6" stroke-linecap="round" fill="none"/>'+
    '<g class="mo open"><path d="M46 79q14 24 28 0z" fill="#6e2616"/><ellipse cx="60" cy="90" rx="6.5" ry="3.6" fill="#f4906f"/></g>'+
    '<path class="mo frown" d="M48 92q12-12 24 0" stroke="#2a1a14" stroke-width="3.6" stroke-linecap="round" fill="none"/>'+
    '<ellipse class="mo talk" cx="60" cy="86" rx="7" ry="6" fill="#6e2616"/>'+
    '</svg>';
  const CSS=
    "#learn{flex:1;min-height:0;position:relative;display:flex;flex-direction:column;overflow:hidden}"+
    ".lc{flex:1;overflow:auto;padding:20px 18px 40px}"+
    ".lw{flex:1;min-height:0;display:flex;flex-direction:column}"+
    ".lcol{width:100%;max-width:560px;margin:0 auto}"+
    ".lt{font:400 32px/1.2 'Source Serif 4',Georgia,serif;text-align:center;margin:18px 0 8px}"+
    ".ls{color:var(--dim);text-align:center;margin-bottom:24px}"+
    ".lopt{display:flex;align-items:center;gap:14px;width:100%;text-align:left;padding:14px 16px;border:2px solid var(--line);border-bottom-width:4px;border-radius:16px;background:var(--panel);margin-bottom:10px;font-size:15.5px}"+
    ".lopt:hover{background:var(--hover)}"+
    ".lopt b{display:block;font-weight:600}"+
    ".lopt small{color:var(--dim);font-size:13.5px}"+
    ".lopt.on{border-color:var(--accent);background:var(--hover)}"+
    ".lhead{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:18px}"+
    ".lmid{display:flex;align-items:center;gap:10px}"+
    ".lmid b{font:500 22px 'Source Serif 4',Georgia,serif}"+
    ".lback{color:var(--dim);padding:6px 10px;border-radius:10px}"+
    ".lback:hover{background:var(--hover);color:var(--text)}"+
    ".lxp{color:var(--dim);font-weight:500;font-size:14px}"+
    ".lpath{display:flex;flex-direction:column;align-items:center;gap:22px;padding:10px 0 26px}"+
    ".lcell{display:flex;flex-direction:column;align-items:center;gap:8px}"+
    ".lnode{width:76px;height:76px;border-radius:50%;display:grid;place-items:center;font-size:26px;font-weight:600;background:var(--accent);color:#fff;border-bottom:6px solid rgba(0,0,0,.28)}"+
    ".lnode:hover:not(:disabled){filter:brightness(1.08)}"+
    ".lnode.done{background:#2f9e44}"+
    ".lnode.lock{background:var(--hover);color:var(--faint);cursor:default}"+
    ".lname{font-size:13.5px;color:var(--dim);text-align:center}"+
    ".lreset{display:block;margin:6px auto 0;color:var(--faint);font-size:13px;padding:6px 10px}"+
    ".lreset:hover{color:var(--text)}"+
    ".lload{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;color:var(--dim)}"+
    ".lbar{display:flex;align-items:center;gap:14px;padding:14px 18px}"+
    ".lx{color:var(--faint);font-size:20px;padding:4px 8px;border-radius:8px}"+
    ".lx:hover{color:var(--text);background:var(--hover)}"+
    ".lprog{flex:1;height:14px;border-radius:99px;background:var(--hover);overflow:hidden}"+
    ".lprog i{display:block;height:100%;width:0;background:#58b947;border-radius:99px;transition:width .3s}"+
    ".lhp{color:#e5484d;font-weight:600;min-width:44px;text-align:right}"+
    ".lq{flex:1;min-height:0;overflow:auto;padding:10px 18px 24px}"+
    ".lprompt{font:500 22px/1.35 'Source Serif 4',Georgia,serif;margin-bottom:18px}"+
    ".lhint{color:var(--faint);font-size:13.5px;margin-bottom:12px}"+
    ".lcode{background:var(--code);border:1px solid var(--line);border-radius:14px;padding:12px 16px;font:13.5px/1.8 'JetBrains Mono',monospace;color:var(--codefg);white-space:pre;overflow-x:auto;margin-bottom:16px}"+
    ".lfoot{padding:14px 18px 18px;border-top:1px solid var(--line);display:flex;justify-content:space-between;gap:10px}"+
    ".lbtn{padding:13px 28px;border-radius:14px;font-weight:600;background:var(--text);color:var(--bg);min-width:120px}"+
    ".lbtn:disabled{opacity:.3;cursor:default}"+
    ".lbtn.ghost{background:var(--hover);color:var(--text)}"+
    ".lpanel{position:absolute;left:0;right:0;bottom:0;max-height:75%;overflow:auto;padding:18px 18px 22px;border-top:2px solid;animation:lup .22s ease-out;z-index:5}"+
    ".lpanel.ok{border-color:#2f9e44;background:linear-gradient(rgba(47,158,68,.18),rgba(47,158,68,.18)),var(--bg)}"+
    ".lpanel.bad{border-color:#e5484d;background:linear-gradient(rgba(229,72,77,.16),rgba(229,72,77,.16)),var(--bg)}"+
    ".lpanel .in{width:100%;max-width:560px;margin:0 auto}"+
    ".lpr{display:flex;align-items:center;gap:14px;margin-bottom:6px}"+
    ".lpr .tcol{flex:1;min-width:0}"+
    ".lres{font:500 24px 'Source Serif 4',Georgia,serif;margin-bottom:6px}"+
    ".lpanel.ok .lres{color:#2f9e44}"+
    ".lpanel.bad .lres{color:#e5484d}"+
    ".lans{font-size:13px;color:var(--dim)}"+
    ".lans2{white-space:pre-line;margin-bottom:10px;font-weight:500;overflow-wrap:anywhere}"+
    ".lexp{border:1px solid var(--line);border-radius:12px;background:var(--bg);padding:12px 14px;margin:10px 0;font-size:14.5px}"+
    ".lexp p{margin:0 0 .6em}.lexp p:last-child{margin:0}"+
    ".lexp code{background:var(--code);border:1px solid var(--line);color:var(--codefg);padding:1px 5px;border-radius:5px;font:13px 'JetBrains Mono',monospace}"+
    ".lrow{display:flex;justify-content:space-between;gap:10px;margin-top:12px}"+
    ".ltog{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:12px 16px;border:2px solid var(--line);border-radius:14px;margin-bottom:10px;background:var(--panel)}"+
    ".sw{width:48px;height:28px;border-radius:99px;background:var(--hover);border:1px solid var(--line);position:relative;flex-shrink:0;transition:background .15s}"+
    ".sw::after{content:'';position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:var(--faint);transition:transform .15s,background .15s}"+
    ".sw.on{background:var(--accent);border-color:var(--accent)}"+
    ".sw.on::after{transform:translateX(20px);background:#fff}"+
    ".lline{min-height:62px;display:flex;flex-wrap:wrap;gap:8px;padding:10px;border:2px dashed var(--line);border-radius:14px;margin-bottom:16px;align-items:center}"+
    ".lbank{display:flex;flex-wrap:wrap;gap:8px;min-height:50px;padding:4px;border-radius:12px}"+
    ".chip{padding:9px 14px;border:2px solid var(--line);border-bottom-width:4px;border-radius:12px;background:var(--panel);font:14px 'JetBrains Mono',monospace;cursor:grab;user-select:none}"+
    ".chip:hover{background:var(--hover)}"+
    ".blank{display:inline-flex;min-width:80px;min-height:36px;vertical-align:middle;margin:0 4px;padding:2px 4px;align-items:center;background:var(--hover);border-bottom:2px solid var(--faint);border-radius:8px}"+
    ".blank .chip{padding:4px 10px;border-bottom-width:2px;color:var(--text)}"+
    ".over{border-color:var(--accent)}"+
    ".lend{text-align:center;padding-top:30px}"+
    ".lstats{display:flex;justify-content:center;gap:12px;margin:22px 0 28px}"+
    ".lstat{min-width:110px;border:2px solid var(--line);border-radius:14px;background:var(--panel);padding:10px 14px}"+
    ".lstat small{display:block;color:var(--faint);font-size:12px;text-transform:uppercase;letter-spacing:.04em}"+
    ".lstat b{font-size:20px}"+
    ".lspeak{display:flex;flex-direction:column;align-items:center;gap:16px;margin-top:6px}"+
    ".lbub{position:relative;display:inline-block;max-width:340px;background:var(--panel);border:2px solid var(--line);border-radius:16px;padding:10px 16px;font-size:14.5px;text-align:center}"+
    ".lbub::after{content:'';position:absolute;left:50%;bottom:-9px;width:14px;height:14px;background:var(--panel);border-right:2px solid var(--line);border-bottom:2px solid var(--line);transform:translateX(-50%) rotate(45deg)}"+
    ".conf{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:4}"+
    ".conf i{position:absolute;top:-16px;width:8px;height:14px;border-radius:2px;animation:mfall linear forwards}"+
    "@keyframes lup{from{transform:translateY(100%)}to{transform:none}}"+
    "@media(prefers-reduced-motion:reduce){.lpanel{animation:none}.lprog i{transition:none}}";
  const MCSS=
    ".mas{display:inline-block;flex-shrink:0;animation:mfloat 3.2s ease-in-out infinite}"+
    ".mas svg{display:block;overflow:visible}"+
    ".mas .mo,.mas .happyeyes,.mas .sadbrow,.mas .tear{display:none}"+
    ".mas .smile{display:inline}"+
    ".mas .eye{transform-box:fill-box;transform-origin:center;animation:mblink 4.2s infinite}"+
    ".mas .mspark{transform-box:fill-box;transform-origin:center;animation:mspin 9s linear infinite}"+
    ".mas .marm{transform-box:fill-box;transform-origin:50% 12%}"+
    ".mas.happy{animation:mjump .55s ease-out 2,mfloat 3.2s ease-in-out 1.1s infinite}"+
    ".mas.happy .smile{display:none}.mas.happy .open{display:inline}"+
    ".mas.happy .eyes{display:none}.mas.happy .happyeyes{display:inline}"+
    ".mas.happy .marm.l{animation:marml .3s ease-in-out infinite alternate}"+
    ".mas.happy .marm.r{animation:marmr .3s ease-in-out infinite alternate}"+
    ".mas.sad{animation:mshake .45s ease-in-out 1,mfloat 5s ease-in-out .5s infinite}"+
    ".mas.sad .smile{display:none}.mas.sad .frown{display:inline}"+
    ".mas.sad .sadbrow{display:inline}.mas.sad .tear{display:inline;animation:mtear 1.6s ease-in infinite}"+
    ".mas.talk .smile{display:none}"+
    ".mas.talk .talk{display:inline;transform-box:fill-box;transform-origin:center;animation:mtalk .32s ease-in-out infinite alternate}"+
    ".mas.wave .marm.r{animation:mwave .45s ease-in-out infinite alternate}"+
    ".mas.dance{animation:mdance .5s ease-in-out infinite alternate}"+
    ".mas.dance .smile{display:none}.mas.dance .open{display:inline}"+
    ".mas.dance .eyes{display:none}.mas.dance .happyeyes{display:inline}"+
    ".mas.dance .marm.l{animation:marml .25s ease-in-out infinite alternate}"+
    ".mas.dance .marm.r{animation:marmr .25s ease-in-out infinite alternate}"+
    "@keyframes mfloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}"+
    "@keyframes mblink{0%,90%,100%{transform:scaleY(1)}94%{transform:scaleY(.08)}}"+
    "@keyframes mspin{to{transform:rotate(360deg)}}"+
    "@keyframes mjump{0%{transform:translateY(0) scale(1.06,.92)}45%{transform:translateY(-22px) scale(.95,1.06)}100%{transform:translateY(0) scale(1.06,.92)}}"+
    "@keyframes mshake{0%,100%{transform:translateX(0)}20%{transform:translateX(-6px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(4px)}}"+
    "@keyframes mtear{0%{transform:translateY(0);opacity:0}20%{opacity:1}100%{transform:translateY(16px);opacity:0}}"+
    "@keyframes mtalk{from{transform:scaleY(.4)}to{transform:scaleY(1.2)}}"+
    "@keyframes mwave{from{transform:rotate(10deg)}to{transform:rotate(-48deg)}}"+
    "@keyframes marml{from{transform:rotate(-10deg)}to{transform:rotate(42deg)}}"+
    "@keyframes marmr{from{transform:rotate(10deg)}to{transform:rotate(-42deg)}}"+
    "@keyframes mdance{from{transform:translateY(0) rotate(-7deg)}to{transform:translateY(-14px) rotate(7deg)}}"+
    "@keyframes mfall{to{transform:translateY(900px) rotate(540deg)}}"+
    "@media(prefers-reduced-motion:reduce){.mas,.mas *{animation:none !important}}";

  let root=null,tp="",view="",run=null,store={};
  try{store=JSON.parse(localStorage.getItem(KEY)||"{}")||{}}catch(e){store={}}

  function save(){try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){}}
  function st(t){
    if(!store[t])store[t]={level:null,done:[],xp:0};
    return store[t];
  }
  function el(tag,cls,text){
    const e=document.createElement(tag);
    if(cls)e.className=cls;
    if(text!==undefined)e.textContent=text;
    return e;
  }
  function shuffle(a){
    for(let i=a.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      const t=a[i];a[i]=a[j];a[j]=t;
    }
    return a;
  }
  function mascot(size,mood){
    const w=el("div","mas "+mood);
    w.style.width=size+"px";
    w.style.height=Math.round(size*1.17)+"px";
    w.innerHTML=MASCOT;
    if(mood==="idle"||mood==="wave"){
      w.style.cursor="pointer";
      w.onclick=()=>{
        w.className="mas happy";
        setTimeout(()=>{w.className="mas "+mood},1300);
      };
    }
    return w;
  }
  function confetti(){
    const cols=["#58b947","#4f5fe0","#e8613c","#f2c14e","#e5484d"];
    const box=el("div","conf");
    for(let i=0;i<30;i++){
      const s=el("i");
      s.style.left=Math.random()*100+"%";
      s.style.background=cols[i%cols.length];
      s.style.animationDelay=(Math.random()*.7)+"s";
      s.style.animationDuration=(1.8+Math.random()*1.6)+"s";
      box.appendChild(s);
    }
    root.appendChild(box);
  }
  function ready(b){if(run&&run.ui)run.ui.go.disabled=!b}
  function put(n){
    root.innerHTML="";
    root.appendChild(n);
  }
  function build(){
    const s=document.createElement("style");
    s.textContent=CSS+MCSS;
    document.head.appendChild(s);
    root=el("div");
    root.id="learn";
    root.hidden=true;
    document.getElementById("main").insertBefore(root,document.getElementById("msgs"));
  }

  function lock(){
    view="lock";
    const w=el("div","lc"),c=el("div","lcol");
    const sp=el("div","lspeak");
    sp.appendChild(el("div","lbub","Lessons are a Premium thing. Come join me!"));
    sp.appendChild(mascot(110,"idle"));
    c.appendChild(sp);
    c.appendChild(el("div","lt","Learn is Premium"));
    c.appendChild(el("div","ls","Lessons, quizzes and AI explanations are only for Premium accounts."));
    const b=el("button","lbtn","See options");
    b.type="button";
    b.style.display="block";
    b.style.margin="0 auto";
    b.onclick=()=>openSettings("billing");
    c.appendChild(b);
    w.appendChild(c);
    put(w);
  }

  function topics(){
    view="topics";
    const w=el("div","lc"),c=el("div","lcol");
    const sp=el("div","lspeak");
    sp.appendChild(el("div","lbub","Hi, I'm Limo! Ready to learn some code?"));
    sp.appendChild(mascot(120,"wave"));
    c.appendChild(sp);
    c.appendChild(el("div","lt","What do you want to learn?"));
    c.appendChild(el("div","ls","Pick a language to start a course."));
    TOPICS.forEach(t=>{
      const b=el("button","lopt");
      b.type="button";
      b.appendChild(langIcon(t,LBOOK));
      const d=el("div");
      d.appendChild(el("b","",t));
      const n=store[t]?store[t].done.filter(Boolean).length:0;
      d.appendChild(el("small","",n?n+" of "+UNITS.length+" units done":"Not started"));
      b.appendChild(d);
      b.onclick=()=>pick(t);
      c.appendChild(b);
    });
    w.appendChild(c);
    put(w);
  }

  function place(){
    view="place";
    const s=st(tp);
    const w=el("div","lc"),c=el("div","lcol");
    const sp=el("div","lspeak");
    sp.appendChild(el("div","lbub","Tell me where you're at and I'll set your starting point."));
    sp.appendChild(mascot(110,"talk"));
    c.appendChild(sp);
    c.appendChild(el("div","lt","New to "+tp+"?"));
    c.appendChild(el("div","ls","Pick the one that fits you best."));
    LEVELS.forEach((l,i)=>{
      const b=el("button","lopt");
      b.type="button";
      const d=el("div");
      d.appendChild(el("b","",l.n));
      d.appendChild(el("small","",l.s));
      b.appendChild(d);
      b.onclick=()=>{
        s.level=i;
        s.done=[];
        for(let k=0;k<l.skip;k++)s.done[k]=true;
        save();
        path();
      };
      c.appendChild(b);
    });
    w.appendChild(c);
    put(w);
  }

  function path(){
    view="path";
    run=null;
    const s=st(tp);
    const w=el("div","lc"),c=el("div","lcol");
    const head=el("div","lhead");
    const back=el("button","lback","\u2039 Courses");
    back.type="button";
    back.onclick=()=>{topic="";tp="";paintPicker();greet();topics()};
    const mid=el("div","lmid");
    mid.appendChild(mascot(40,"idle"));
    mid.appendChild(el("b","",tp));
    head.appendChild(back);
    head.appendChild(mid);
    head.appendChild(el("span","lxp","\u2605 "+s.xp+" XP"));
    c.appendChild(head);
    const p=el("div","lpath");
    const offs=[0,38,58,38,0,-38,-58,-38];
    UNITS.forEach((u,i)=>{
      const unlocked=i===0||!!s.done[i-1]||!!s.done[i];
      const cell=el("div","lcell");
      cell.style.transform="translateX("+offs[i%8]+"px)";
      const b=el("button","lnode"+(s.done[i]?" done":unlocked?"":" lock"));
      b.type="button";
      b.disabled=!unlocked;
      if(s.done[i])b.textContent="\u2713";
      else if(unlocked)b.textContent=String(i+1);
      else b.innerHTML=LOCK;
      b.setAttribute("aria-label",u);
      b.onclick=()=>startLesson(i);
      cell.appendChild(b);
      cell.appendChild(el("div","lname",u));
      p.appendChild(cell);
    });
    c.appendChild(p);
    const rs=el("button","lreset","Reset course");
    rs.type="button";
    rs.onclick=()=>{
      if(!confirm("Reset your progress in "+tp+"?"))return;
      delete store[tp];
      save();
      place();
    };
    c.appendChild(rs);
    w.appendChild(c);
    put(w);
  }

  function msg(text,retry){
    view="msg";
    const w=el("div","lc"),c=el("div","lcol lend");
    c.appendChild(mascot(100,"sad"));
    c.appendChild(el("div","lt",text));
    const row=el("div");
    row.style.display="flex";
    row.style.justifyContent="center";
    row.style.gap="10px";
    row.style.marginTop="20px";
    if(retry){
      const r=el("button","lbtn","Try again");
      r.type="button";
      r.onclick=retry;
      row.appendChild(r);
    }
    const b=el("button","lbtn ghost","Back");
    b.type="button";
    b.onclick=path;
    row.appendChild(b);
    c.appendChild(row);
    w.appendChild(c);
    put(w);
  }

  function clean(list){
    if(!Array.isArray(list))return [];
    const out=[];
    list.forEach(q=>{
      if(!q||typeof q.prompt!=="string")return;
      const code=typeof q.code==="string"?q.code:"";
      if(q.type==="choice"&&Array.isArray(q.options)&&q.options.length>=2&&Number.isInteger(q.answer)&&q.options[q.answer]!==undefined){
        out.push({type:"choice",prompt:q.prompt,code,options:q.options.map(String),answer:q.answer});
      }else if(q.type==="tf"&&typeof q.answer==="boolean"){
        out.push({type:"choice",prompt:q.prompt,code,options:["True","False"],answer:q.answer?0:1});
      }else if(q.type==="toggle"&&Array.isArray(q.items)&&q.items.length>=2&&q.items.every(x=>x&&typeof x.text==="string"&&typeof x.answer==="boolean")){
        out.push({type:"toggle",prompt:q.prompt,code,items:q.items.map(x=>({text:x.text,answer:x.answer}))});
      }else if(q.type==="order"&&Array.isArray(q.answer)&&q.answer.length>=3){
        out.push({type:"order",prompt:q.prompt,code,answer:q.answer.map(String),extra:Array.isArray(q.extra)?q.extra.map(String).slice(0,3):[]});
      }else if(q.type==="fill"&&typeof q.answer==="string"&&code.indexOf("___")>=0&&Array.isArray(q.options)&&q.options.indexOf(q.answer)>=0){
        out.push({type:"fill",prompt:q.prompt,code,options:q.options.map(String),answer:q.answer});
      }
    });
    return out;
  }

  async function startLesson(i){
    view="load";
    const ld=el("div","lload");
    ld.appendChild(mascot(100,"talk"));
    ld.appendChild(el("div","","Building your lesson..."));
    put(ld);
    let r;
    try{
      r=await api("/api/learn/lesson",{method:"POST",headers:JSONH,body:JSON.stringify({topic:tp,unit:UNITS[i],level:st(tp).level||0,index:i})});
    }catch(e){
      if(e.message!=="auth")msg("Could not reach the server.",()=>startLesson(i));
      return;
    }
    if(r.status===403){lock();return}
    const d=await r.json().catch(()=>({}));
    const qs=clean(d.questions);
    if(!r.ok||qs.length<4){msg("Couldn't build that lesson.",()=>startLesson(i));return}
    run={i,queue:qs,total:qs.length,pos:0,right:0,first:0,hearts:3,ui:null,q:null,check:null};
    frame();
    ask();
  }

  function frame(){
    view="lesson";
    const w=el("div","lw");
    const bar=el("div","lbar");
    const x=el("button","lx","\u2715");
    x.type="button";
    x.setAttribute("aria-label","Quit lesson");
    x.onclick=()=>{if(confirm("Quit this lesson? You'll lose your progress in it."))path()};
    const prog=el("div","lprog");
    const pi=el("i");
    prog.appendChild(pi);
    const hp=el("div","lhp");
    bar.append(x,prog,hp);
    const qb=el("div","lq");
    const foot=el("div","lfoot");
    const skip=el("button","lbtn ghost","Skip");
    const go=el("button","lbtn","Submit");
    skip.type="button";
    go.type="button";
    foot.append(skip,go);
    w.append(bar,qb,foot);
    run.ui={pi,hp,qb,skip,go};
    put(w);
  }

  const BUILD={
    choice(q){
      const w=el("div");
      let sel=-1;
      const btns=q.options.map((o,i)=>{
        const b=el("button","lopt",o);
        b.type="button";
        b.onclick=()=>{
          sel=i;
          btns.forEach((x,k)=>x.classList.toggle("on",k===i));
          ready(true);
        };
        w.appendChild(b);
        return b;
      });
      run.check=()=>({ok:sel===q.answer,right:q.options[q.answer],mine:sel>=0?q.options[sel]:""});
      return w;
    },
    toggle(q){
      const w=el("div");
      w.appendChild(el("div","lhint","Flip a switch ON if the statement is true. Leave it OFF if it's false."));
      const vals=q.items.map(()=>false);
      q.items.forEach((it,i)=>{
        const r=el("div","ltog");
        r.appendChild(el("span","",it.text));
        const s=el("button","sw");
        s.type="button";
        s.setAttribute("role","switch");
        s.setAttribute("aria-checked","false");
        s.onclick=()=>{
          vals[i]=!vals[i];
          s.classList.toggle("on",vals[i]);
          s.setAttribute("aria-checked",vals[i]?"true":"false");
        };
        r.appendChild(s);
        w.appendChild(r);
      });
      run.check=()=>({
        ok:q.items.every((it,i)=>it.answer===vals[i]),
        right:q.items.map(it=>it.text+" \u2192 "+(it.answer?"ON":"OFF")).join("\n"),
        mine:q.items.map((it,i)=>it.text+" \u2192 "+(vals[i]?"ON":"OFF")).join("\n")
      });
      ready(true);
      return w;
    },
    order(q){
      const w=el("div");
      w.appendChild(el("div","lhint","Tap or drag the pieces into the right order."));
      const line=el("div","lline"),bank=el("div","lbank");
      w.append(line,bank);
      let t=null;
      t=tray(q.answer.concat(q.extra),Infinity,line,bank,()=>ready(!!t&&t.line().length>0));
      run.check=()=>{
        const m=t.line();
        return {ok:m.length===q.answer.length&&m.every((x,i)=>x===q.answer[i]),right:q.answer.join(" "),mine:m.join(" ")};
      };
      return w;
    },
    fill(q){
      const w=el("div");
      w.appendChild(el("div","lhint","Drag a piece into the blank, or tap it."));
      const pre=el("div","lcode");
      const parts=q.code.split("___");
      const blank=el("span","blank");
      pre.appendChild(document.createTextNode(parts[0]));
      pre.appendChild(blank);
      pre.appendChild(document.createTextNode(parts.slice(1).join("___")));
      const bank=el("div","lbank");
      w.append(pre,bank);
      let t=null;
      t=tray(q.options,1,blank,bank,()=>ready(!!t&&t.line().length===1));
      run.check=()=>{
        const m=t.line()[0]||"";
        return {ok:m===q.answer,right:q.answer,mine:m};
      };
      return w;
    }
  };

  function tray(tokens,cap,lineEl,bankEl,onChange){
    let bank=shuffle(tokens.map((t,i)=>({id:i,t})));
    let line=[];
    function move(id,to,before){
      const c=bank.concat(line).find(x=>x.id===id);
      if(!c)return;
      bank=bank.filter(x=>x!==c);
      line=line.filter(x=>x!==c);
      if(to==="line"){
        if(cap===1&&line.length){bank.push(line[0]);line=[]}
        const at=before!==undefined?line.findIndex(x=>x.id===before):-1;
        if(at>=0)line.splice(at,0,c);else line.push(c);
      }else bank.push(c);
      draw();
    }
    function chip(c,where){
      const e=el("div","chip",c.t);
      e.draggable=true;
      e.tabIndex=0;
      e.ondragstart=ev=>{
        ev.dataTransfer.setData("text/plain",String(c.id));
        ev.dataTransfer.effectAllowed="move";
      };
      e.onclick=()=>move(c.id,where==="line"?"bank":"line");
      e.onkeydown=ev=>{
        if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();e.click()}
      };
      if(where==="line"){
        e.ondragover=ev=>ev.preventDefault();
        e.ondrop=ev=>{
          ev.preventDefault();
          ev.stopPropagation();
          lineEl.classList.remove("over");
          move(+ev.dataTransfer.getData("text/plain"),"line",c.id);
        };
      }
      return e;
    }
    function zone(z,to){
      z.ondragover=ev=>{ev.preventDefault();z.classList.add("over")};
      z.ondragleave=()=>z.classList.remove("over");
      z.ondrop=ev=>{
        ev.preventDefault();
        z.classList.remove("over");
        move(+ev.dataTransfer.getData("text/plain"),to);
      };
    }
    function draw(){
      lineEl.innerHTML="";
      bankEl.innerHTML="";
      line.forEach(c=>lineEl.appendChild(chip(c,"line")));
      bank.forEach(c=>bankEl.appendChild(chip(c,"bank")));
      onChange();
    }
    zone(lineEl,"line");
    zone(bankEl,"bank");
    draw();
    return {line:()=>line.map(c=>c.t)};
  }

  function ask(){
    const u=run.ui,q=run.queue[run.pos];
    run.q=q;
    run.check=null;
    u.pi.style.width=(run.pos/run.queue.length*100)+"%";
    u.hp.textContent="\u2665 "+run.hearts;
    u.qb.innerHTML="";
    u.qb.scrollTop=0;
    u.go.disabled=true;
    u.skip.disabled=false;
    const col=el("div","lcol");
    col.appendChild(el("div","lprompt",q.prompt));
    if(q.code&&q.type!=="fill")col.appendChild(el("div","lcode",q.code));
    col.appendChild(BUILD[q.type](q));
    u.qb.appendChild(col);
    u.go.onclick=()=>grade(true);
    u.skip.onclick=()=>grade(false);
  }

  function grade(sub){
    const q=run.q,u=run.ui;
    const r=run.check();
    if(!sub){r.ok=false;r.mine="(skipped)"}
    u.go.disabled=true;
    u.skip.disabled=true;
    if(r.ok){
      run.right++;
      if(!q.retry)run.first++;
    }else{
      if(sub)run.hearts--;
      if(!q.retry)run.queue.push(Object.assign({},q,{retry:true}));
    }
    u.hp.textContent="\u2665 "+Math.max(0,run.hearts);

    const p=el("div","lpanel "+(r.ok?"ok":"bad"));
    const inner=el("div","in");
    const top=el("div","lpr");
    top.appendChild(mascot(72,r.ok?"happy":"sad"));
    const tcol=el("div","tcol");
    tcol.appendChild(el("div","lres",r.ok?GOOD[Math.floor(Math.random()*GOOD.length)]:"Incorrect"));
    if(!r.ok){
      tcol.appendChild(el("div","lans","Correct answer:"));
      tcol.appendChild(el("div","lans2",r.right));
    }
    top.appendChild(tcol);
    inner.appendChild(top);
    const ex=el("div","lexp");
    ex.hidden=true;
    inner.appendChild(ex);
    const row=el("div","lrow");
    const eb=el("button","lbtn ghost","Explain how");
    const cb=el("button","lbtn","Continue");
    eb.type="button";
    cb.type="button";
    eb.onclick=async()=>{
      eb.disabled=true;
      ex.hidden=false;
      ex.textContent="Thinking...";
      try{
        const res=await api("/api/learn/explain",{method:"POST",headers:JSONH,body:JSON.stringify({
          topic:tp,unit:UNITS[run.i],prompt:q.prompt,code:q.code||"",right:r.right,mine:r.mine||"",ok:r.ok
        })});
        const d=await res.json().catch(()=>({}));
        if(res.ok&&d.text)ex.innerHTML=block(d.text);
        else{ex.textContent="Couldn't load the explanation.";eb.disabled=false}
      }catch(e){
        ex.textContent="Couldn't load the explanation.";
        eb.disabled=false;
      }
    };
    cb.onclick=()=>{
      p.remove();
      run.pos++;
      if(run.hearts<=0)broke();
      else if(run.pos>=run.queue.length)finish();
      else ask();
    };
    row.append(eb,cb);
    inner.appendChild(row);
    p.appendChild(inner);
    root.appendChild(p);
    cb.focus();
  }

  function broke(){
    const i=run.i;
    view="msg";
    const w=el("div","lc"),c=el("div","lcol lend");
    c.appendChild(mascot(120,"sad"));
    c.appendChild(el("div","lt","Out of hearts"));
    c.appendChild(el("div","ls","Don't worry, mistakes are how you learn. Give it another go."));
    const row=el("div");
    row.style.display="flex";
    row.style.justifyContent="center";
    row.style.gap="10px";
    const a=el("button","lbtn","Try again");
    const b=el("button","lbtn ghost","Back");
    a.type=b.type="button";
    a.onclick=()=>startLesson(i);
    b.onclick=path;
    row.append(a,b);
    c.appendChild(row);
    w.appendChild(c);
    put(w);
  }

  function finish(){
    const s=st(tp);
    const gain=run.right*10+10;
    s.done[run.i]=true;
    s.xp+=gain;
    save();
    const acc=Math.round(run.first/run.total*100);
    const hearts=run.hearts;
    view="done";
    const w=el("div","lc"),c=el("div","lcol lend");
    c.appendChild(mascot(150,"dance"));
    c.appendChild(el("div","lt","Lesson complete!"));
    c.appendChild(el("div","ls",UNITS[run.i]+" \u00b7 "+tp));
    const stats=el("div","lstats");
    [["XP","+"+gain],["Accuracy",acc+"%"],["Hearts","\u2665 "+hearts]].forEach(x=>{
      const d=el("div","lstat");
      d.appendChild(el("small","",x[0]));
      d.appendChild(el("b","",x[1]));
      stats.appendChild(d);
    });
    c.appendChild(stats);
    const b=el("button","lbtn","Continue");
    b.type="button";
    b.onclick=path;
    c.appendChild(b);
    w.appendChild(c);
    put(w);
    confetti();
    b.focus();
  }

  function open(t){
    tp=t;
    if(!premium){lock();return}
    if(st(t).level===null)place();
    else path();
  }

  function pick(t){
    topic=t;
    paintPicker();
    greet();
    open(t);
  }

  function sync(m){
    if(!root)build();
    const on=m==="learn";
    root.hidden=!on;
    document.getElementById("msgs").hidden=on;
    document.getElementById("inwrap").hidden=on;
    if(!on)return;
    if(!premium){
      if(view!=="lock")lock();
      return;
    }
    if(!topic){
      tp="";
      if(view!=="topics")topics();
      return;
    }
    if(topic!==tp||view==="lock"||view==="topics")open(topic);
  }

  window.Learn={sync,pick};
})();
