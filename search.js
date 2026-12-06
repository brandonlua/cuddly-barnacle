(function () {
  var origAdd = window.add;
  if (typeof origAdd !== "function") return;

  var css =
    ".sgrow{display:flex;align-items:center;gap:12px;padding:10px 14px;border-bottom:1px solid var(--line);color:var(--text);text-decoration:none;font-size:13.5px}" +
    ".sgrow:last-child{border-bottom:0}" +
    ".sgrow img{width:18px;height:18px;border-radius:4px;background:#fff;flex-shrink:0}" +
    ".sgrt{min-width:0;display:flex;flex-direction:column;line-height:1.35}" +
    ".sgrt b{font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}" +
    ".sgrt small{color:var(--faint);font-size:12px}";
  var sty = document.createElement("style");
  sty.textContent = css;
  document.head.appendChild(sty);

  function row(s) {
    var a = document.createElement("a");
    a.className = "sgrow";
    a.href = s.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    if (typeof favEl === "function") a.appendChild(favEl(s.host));
    var t = document.createElement("span");
    t.className = "sgrt";
    var b = document.createElement("b");
    b.textContent = s.title;
    var h = document.createElement("small");
    h.textContent = s.host;
    t.appendChild(b);
    t.appendChild(h);
    a.appendChild(t);
    return a;
  }

  function group(list) {
    var g = document.createElement("details");
    g.className = "act agrp sgrp";
    var s = document.createElement("summary");
    var t = document.createElement("span");
    t.textContent = "Searched " + list.length + " site" + (list.length === 1 ? "" : "s");
    s.appendChild(t);
    s.insertAdjacentHTML("beforeend", typeof CHEV === "string" ? CHEV : "");
    g.appendChild(s);
    var box = document.createElement("div");
    box.className = "actb";
    list.forEach(function (x) { box.appendChild(row(x)); });
    g.appendChild(box);
    return g;
  }

  window.add = function (role, text, thinking, time, sources) {
    var el = origAdd.apply(this, arguments);
    if (role === "assistant" && el && el.querySelector && typeof srcList === "function") {
      var list = srcList(sources);
      var bub = el.querySelector(".bub");
      if (list.length && bub && !bub.querySelector(".sgrp")) bub.insertBefore(group(list), bub.firstChild);
    }
    return el;
  };
})();
