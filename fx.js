(function(){
var modes=document.getElementById("modes");
if(modes){
var pill=document.createElement("span");
pill.className="mpill";
modes.prepend(pill);
var place=function(){
var on=modes.querySelector("button.on");
if(!on)return;
pill.style.width=on.offsetWidth+"px";
pill.style.height=on.offsetHeight+"px";
pill.style.top=on.offsetTop+"px";
pill.style.transform="translateX("+on.offsetLeft+"px)";
};
place();
new MutationObserver(place).observe(modes,{attributes:true,subtree:true,attributeFilter:["class"]});
addEventListener("resize",place);
setTimeout(place,300);
}
var main=document.getElementById("main"),thread=document.getElementById("thread"),wrap=document.getElementById("inwrap"),foot=wrap&&wrap.querySelector(".foot"),inp=document.getElementById("in");
if(!main||!thread||!wrap||!foot)return;
var ico=function(d){return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>'};
var links=document.createElement("div");
links.id="sugg";
var pl=document.createElement("button");
pl.type="button";
pl.innerHTML=ico('<path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 01-10 0zM12 16v6"/>')+"Plugins";
pl.onclick=function(){var b=document.getElementById("new-plug");if(b)b.click()};
links.appendChild(pl);
wrap.insertBefore(links,foot);
var chips=document.createElement("div");
chips.id="chips";
[
["Fix a bug in my code",'<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>'],
["Explain a concept simply",'<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z"/>'],
["Plan my week",'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>'],
["Write an email",'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 8l9 6 9-6"/>']
].forEach(function(x){
var c=document.createElement("button");
c.type="button";
c.innerHTML=ico(x[1])+x[0];
c.onclick=function(){inp.value=x[0]+" ";inp.dispatchEvent(new Event("input",{bubbles:true}));inp.focus()};
chips.appendChild(c);
});
main.appendChild(chips);
var prevTop=null;
var isEmpty=function(){var l=document.getElementById("learn");return thread.children.length===0&&(!l||l.hidden)};
var sync=function(){
var e=isEmpty(),was=main.classList.contains("empty");
if(e===was){if(e)prevTop=wrap.getBoundingClientRect().top;return}
if(e){
main.classList.add("empty");
prevTop=null;
setTimeout(function(){if(main.classList.contains("empty"))prevTop=wrap.getBoundingClientRect().top},800);
return;
}
var from=prevTop;
main.classList.remove("empty");
if(from===null)return;
var d=from-wrap.getBoundingClientRect().top;
if(!d||Math.abs(d)>innerHeight)return;
wrap.style.transition="none";
wrap.style.transform="translateY("+d+"px)";
wrap.getBoundingClientRect();
wrap.style.transition="transform .45s cubic-bezier(.2,.8,.2,1)";
wrap.style.transform="";
setTimeout(function(){wrap.style.transition=""},520);
};
sync();
new MutationObserver(sync).observe(main,{childList:true,subtree:true,attributes:true,attributeFilter:["hidden"]});
addEventListener("resize",function(){if(main.classList.contains("empty"))prevTop=wrap.getBoundingClientRect().top});
})();
(function(){
var chip=document.getElementById("chip"),form=document.getElementById("form"),inp=document.getElementById("in"),fi=document.getElementById("file");
if(!chip||!form||!fi)return;
form.prepend(chip);
var img=document.createElement("img");
img.id="chipimg";
img.alt="";
chip.prepend(img);
var strip=function(){
if(inp&&/\s*\[image attached\]/.test(inp.value)){
inp.value=inp.value.replace(/\s*\[image attached\]/g,"").trim();
inp.dispatchEvent(new Event("input",{bubbles:true}));
}
};
var show=function(f){
if(!f||!/^image\//.test(f.type))return;
if(img.dataset.u)URL.revokeObjectURL(img.dataset.u);
var u=URL.createObjectURL(f);
img.dataset.u=u;
img.src=u;
setTimeout(strip,0);
setTimeout(strip,200);
};
fi.addEventListener("change",function(){show(fi.files&&fi.files[0])},true);
document.addEventListener("paste",function(e){show(e.clipboardData&&e.clipboardData.files&&e.clipboardData.files[0])},true);
document.addEventListener("drop",function(e){show(e.dataTransfer&&e.dataTransfer.files&&e.dataTransfer.files[0])},true);
new MutationObserver(function(){
if(chip.hidden)img.removeAttribute("src");
else strip();
}).observe(chip,{attributes:true,attributeFilter:["hidden"]});
})();
(function(){
var thread=document.getElementById("thread"),fi=document.getElementById("file"),x=document.getElementById("chipx");
if(!thread)return;
var last=null;
var read=function(f){
if(!f||!/^image\//.test(f.type))return;
var r=new FileReader();
r.onload=function(){last=r.result};
r.readAsDataURL(f);
};
if(fi)fi.addEventListener("change",function(){read(fi.files&&fi.files[0])},true);
document.addEventListener("paste",function(e){read(e.clipboardData&&e.clipboardData.files&&e.clipboardData.files[0])},true);
document.addEventListener("drop",function(e){read(e.dataTransfer&&e.dataTransfer.files&&e.dataTransfer.files[0])},true);
if(x)x.addEventListener("click",function(){last=null},true);
var fix=function(root){
if(!last||!root||root.nodeType!==1)return;
var els=[root].concat(Array.prototype.slice.call(root.querySelectorAll("*")));
for(var i=0;i<els.length;i++){
var el=els[i];
if(el.children.length||el.tagName==="IMG")continue;
var t=el.textContent;
if(t.trim()==="(image)"||/\[image attached\]/.test(t)){
var rest=t.replace("(image)","").replace(/\s*\[image attached\]/g,"").trim();
var im=document.createElement("img");
im.className="msgimg";
im.alt="";
im.src=last;
el.textContent=rest;
el.insertBefore(im,el.firstChild);
last=null;
return;
}
}
};
new MutationObserver(function(ms){
ms.forEach(function(m){m.addedNodes.forEach(fix)});
}).observe(thread,{childList:true,subtree:true});
})();
