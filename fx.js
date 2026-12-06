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
var s=document.createElement("div");
s.id="sugg";
var links=document.createElement("div");
links.className="slinks";
var pl=document.createElement("button");
pl.type="button";
pl.textContent="Plugins";
pl.onclick=function(){var b=document.getElementById("new-plug");if(b)b.click()};
links.appendChild(pl);
var row=document.createElement("div");
row.className="schips";
["Fix a bug in my code","Explain a concept simply","Plan my week","Write an email"].forEach(function(t){
var c=document.createElement("button");
c.type="button";
c.textContent=t;
c.onclick=function(){inp.value=t+" ";inp.dispatchEvent(new Event("input",{bubbles:true}));inp.focus()};
row.appendChild(c);
});
s.append(links,row);
wrap.insertBefore(s,foot);
var sync=function(){main.classList.toggle("empty",thread.children.length===0)};
sync();
new MutationObserver(sync).observe(thread,{childList:true});
})();
