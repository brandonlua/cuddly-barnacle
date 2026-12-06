(function () {
  "use strict";

  var KEY = "asaplimo_plugins";
  var DESKTOP = !!window.asaplimoDesktop;
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- icons ---------- */
  var IC = {
    terminal: '<path d="M4 17l6-6-6-6M12 19h8"/>',
    git: '<circle cx="6" cy="6" r="2.2"/><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="8" r="2.2"/><path d="M6 8.2v7.6M18 10.2c0 4-6 3-11 6.3"/>',
    folder: '<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    code: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',
    bug: '<rect x="8" y="8" width="8" height="11" rx="4"/><path d="M9 8a3 3 0 016 0M3 13h5M16 13h5M4 6l4 3M20 6l-4 3M4 20l4-3M20 20l-4-3"/>',
    book: '<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM4 19V5"/>',
    pen: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 8l9 6 9-6"/>',
    spark: '<path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
    up: '<circle cx="12" cy="12" r="9"/><path d="M12 16V8M8 12l4-4 4 4"/>',
    coin: '<circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5c0-1 1.1-1.7 2.5-1.7s2.5.7 2.5 1.7-1.1 1.5-2.5 1.9-2.5.9-2.5 1.9 1.1 1.7 2.5 1.7 2.5-.7 2.5-1.7"/>',
    plug: '<path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 01-12 0zM12 17v5"/>',
    moon: '<path d="M21 12.8A9 9 0 1111.2 3 7 7 0 0021 12.8z"/>',
    download: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
    logout: '<path d="M9 4H5a2 2 0 00-2 2v12a2 2 0 002 2h4M16 8l4 4-4 4M20 12H9"/>',
    chev: '<path d="M15 6l-6 6 6 6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>'
  };
  function ico(n, s) {
    s = s || 20;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + (IC[n] || IC.spark) + "</svg>";
  }

  /* ---------- catalog ---------- */
  var CATS = ["Productivity", "Builders", "Learning", "Writing", "Creative", "System", "Custom"];
  var CATDESC = {
    Productivity: "Plugins and skills that keep your stuff organized.",
    Builders: "For people who write code, run git and ship projects.",
    Learning: "Tutors and explainers that teach instead of just answering.",
    Writing: "Drafting, tone and clarity.",
    Creative: "Make images and video with AI.",
    System: "Work with your own computer (desktop app).",
    Custom: "Skills you created."
  };
  var CATALOG = [
    { id: "desktop-control", type: "plugin", cat: "System", name: "Desktop Control", desc: "Let the AI run commands on your computer. You approve every command in a popup.", icon: "terminal", needs: "desktop", instructions: "" },
    { id: "system-monitor", type: "plugin", cat: "System", name: "System Monitor", desc: "Check CPU, memory, disk and running programs in plain language.", icon: "chart", needs: "desktop", instructions: "Help the user check how their computer is doing (CPU, memory, disk space, running programs, uptime). Use simple read-only commands and explain the results in plain language." },
    { id: "git-github", type: "plugin", cat: "Builders", name: "Git & GitHub", desc: "Commit, push and check your repos with git and gh from the chat.", icon: "git", needs: "desktop", instructions: "The user works with git and GitHub. When they ask to commit, push, pull or check status, use git and gh commands. Run git status first, write short clear commit messages, and never force-push, hard reset or delete branches unless the user clearly asked for exactly that." },
    { id: "file-organizer", type: "plugin", cat: "Productivity", name: "File Organizer", desc: "Sort and tidy folders. The AI lists first and asks before moving anything.", icon: "folder", needs: "desktop", instructions: "Help the user tidy folders. List the folder first, propose a short plan, and only move or rename files after the user agrees. Never delete files; move them into a new folder instead." },
    { id: "code-review", type: "skill", cat: "Builders", name: "Code Reviewer", desc: "Reviews code like a careful senior engineer: bugs first, then risks, then style.", icon: "code", instructions: "When the user shares code, review it like a careful senior engineer. List real bugs first, then risks, then style. Point to specific lines and give corrected code for each problem." },
    { id: "debug-coach", type: "skill", cat: "Builders", name: "Debugging Coach", desc: "Finds the cause of an error and gives the smallest fix.", icon: "bug", instructions: "When debugging, ask for the exact error message if it is missing, explain the most likely cause in one or two sentences, then give the smallest fix and how to check that it worked." },
    { id: "study-tutor", type: "skill", cat: "Learning", name: "Study Tutor", desc: "Teaches step by step and checks you understood with a short question.", icon: "book", instructions: "Teach step by step with simple examples. After each small step, ask one short question to check understanding before moving on." },
    { id: "eli5", type: "skill", cat: "Learning", name: "Explain Simply", desc: "Starts with an everyday analogy, then adds detail.", icon: "spark", instructions: "Explain things in very simple words. Start with an everyday analogy, then add detail only if the user wants more." },
    { id: "concise", type: "skill", cat: "Writing", name: "Short & Direct", desc: "Keeps answers brief, no filler.", icon: "pen", instructions: "Keep answers short and direct. No filler or repeated points. Use bullets only when listing things." },
    { id: "email-drafter", type: "skill", cat: "Writing", name: "Email Drafter", desc: "Ready-to-send drafts with a subject line and a shorter alternative.", icon: "mail", instructions: "When asked to write a message or email, produce a ready-to-send draft with a subject line in a friendly professional tone, then offer one shorter alternative." },
    { id: "higgsfield", type: "skill", cat: "Creative", name: "Higgsfield Prompts", desc: "Writes strong prompts for Higgsfield image and video generation.", icon: "spark", instructions: "The user makes images and videos with Higgsfield. When they describe an idea, write a ready-to-paste Higgsfield prompt covering subject, setting, lighting, camera angle and movement, lens, style and mood. For video, add the motion and a duration. Keep each prompt under 120 words and offer two variations." }
  ];

  /* ---------- state ---------- */
  var st = { on: [], custom: [], seeded: false };
  try {
    var saved = JSON.parse(localStorage.getItem(KEY) || "null");
    if (saved && typeof saved === "object") {
      st.on = Array.isArray(saved.on) ? saved.on : [];
      st.custom = Array.isArray(saved.custom) ? saved.custom : [];
      st.seeded = !!saved.seeded;
    }
  } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  if (!st.seeded) {
    if (DESKTOP && st.on.indexOf("desktop-control") < 0) st.on.push("desktop-control");
    st.seeded = true;
    save();
  }
  function all() {
    return CATALOG.concat(st.custom.map(function (c) {
      return { id: c.id, type: "skill", cat: "Custom", name: c.name, desc: c.desc || "Custom skill", icon: "spark", instructions: c.instructions, custom: true };
    }));
  }
  function isOn(id) { return st.on.indexOf(id) >= 0; }
  function toggle(id) {
    var i = st.on.indexOf(id);
    if (i >= 0) st.on.splice(i, 1); else st.on.push(id);
    save();
  }
  function enabledSkills() {
    return all().filter(function (i) {
      return isOn(i.id) && i.instructions && !(i.needs === "desktop" && !DESKTOP);
    }).slice(0, 8).map(function (i) { return { name: i.name, instructions: i.instructions }; });
  }

  /* ---------- send enabled skills with every chat request ---------- */
  var prevApi = window.api;
  window.api = function (path, opt) {
    if ((path === "/api/chat" || path === "/api/puter-prepare") && opt && typeof opt.body === "string") {
      try {
        var b = JSON.parse(opt.body);
        if (b.desktop && !isOn("desktop-control")) b.desktop = false;
        var s = enabledSkills();
        if (s.length) b.skills = s;
        opt = Object.assign({}, opt, { body: JSON.stringify(b) });
      } catch (e) {}
    }
    return prevApi(path, opt);
  };

  /* ---------- styles ---------- */
  var css =
    "#plug{flex:1;min-width:0;overflow:auto;background:var(--bg)}" +
    "#plug[hidden]{display:none !important}" +
    ".pgw{max-width:1020px;margin:0 auto;padding:30px 28px 70px}" +
    ".pgtop{display:flex;align-items:center;gap:8px;margin-bottom:18px}" +
    ".pgback{display:inline-flex;align-items:center;gap:6px;padding:6px 12px 6px 8px;border-radius:999px;color:var(--dim);font-size:14px}" +
    ".pgback:hover{background:var(--hover);color:var(--text)}" +
    ".pgburger{display:none;padding:7px;border-radius:9px;color:var(--dim)}" +
    ".pgh{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;margin-bottom:22px}" +
    ".pgh h1{font:600 26px Inter,sans-serif;letter-spacing:-.02em}" +
    ".pgh p{color:var(--dim);margin-top:2px}" +
    ".pgadd{display:flex;align-items:center;gap:8px;padding:9px 16px;border:1px solid var(--line);border-radius:999px;background:var(--panel);font-weight:500;font-size:14px;white-space:nowrap}" +
    ".pgadd:hover{background:var(--hover)}" +
    "#pg-q{width:100%;padding:12px 16px;border:1px solid var(--line);border-radius:12px;background:var(--panel);outline:none;font-size:16px;margin-bottom:18px;color:var(--text)}" +
    "#pg-q:focus{border-color:var(--faint)}" +
    ".pgbar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px}" +
    ".pgseg{display:flex;border:1px solid var(--line);border-radius:999px;padding:3px;gap:2px}" +
    ".pgseg button{padding:6px 16px;border-radius:999px;color:var(--dim);font-size:14px;font-weight:500}" +
    ".pgseg button:hover{color:var(--text)}" +
    ".pgseg button.on{background:var(--hover);color:var(--text)}" +
    ".pgsel{margin-left:auto;padding:8px 14px;border:1px solid var(--line);border-radius:999px;background:var(--panel);color:var(--text);font-size:14px;outline:none}" +
    ".pgcat h2{font:500 17px Inter,sans-serif;margin:28px 0 2px}" +
    ".pgcat p{color:var(--faint);font-size:14px;margin-bottom:14px}" +
    ".pggrid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}" +
    ".pgc{position:relative;display:flex;gap:12px;padding:14px 16px;border:1px solid var(--line);border-radius:14px;background:var(--panel);min-height:96px}" +
    ".pgc:hover{background:var(--hover)}" +
    ".pgi{width:34px;height:34px;border-radius:9px;background:var(--bg);border:1px solid var(--line);display:grid;place-items:center;color:var(--dim);flex-shrink:0}" +
    ".pgc.on .pgi{color:var(--accent)}" +
    ".pgt{min-width:0;padding-right:30px}" +
    ".pgt b{font-weight:500;font-size:14.5px;display:block}" +
    ".pgt span{color:var(--dim);font-size:13.5px;line-height:1.45;display:block;margin-top:2px}" +
    ".pgt small{display:inline-block;margin-top:6px;color:var(--faint);font-size:12px}" +
    ".pgx{position:absolute;top:12px;right:12px;width:28px;height:28px;border-radius:8px;display:grid;place-items:center;color:var(--dim)}" +
    ".pgx:hover:not(:disabled){background:var(--line);color:var(--text)}" +
    ".pgx:disabled{opacity:.3;cursor:default}" +
    ".pgc.on .pgx{color:var(--accent)}" +
    ".pgdel{right:44px}" +
    ".pgempty{color:var(--faint);padding:40px 0;text-align:center}" +
    "@media(max-width:900px){.pggrid{grid-template-columns:repeat(2,1fr)}}" +
    "@media(max-width:760px){.pgburger{display:inline-grid}}" +
    "@media(max-width:600px){.pggrid{grid-template-columns:1fr}.pgw{padding:18px 16px 60px}.pgsel{margin-left:0}}" +
    ".sfoot{margin-top:auto;padding:6px 0 0;border-top:1px solid var(--line)}" +
    "#acct{display:flex;align-items:center;gap:8px;width:100%;padding:5px 6px;border-radius:10px;text-align:left}" +
    "#acct:hover{background:var(--hover)}" +
    "#acct .av{width:22px;height:22px;font-size:11px;line-height:22px}" +
    "#acct .nm{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px;font-weight:500}" +
    "#acct .up{padding:2px 9px;border:1px solid var(--line);border-radius:999px;font-size:11.5px;font-weight:500}" +
    ".amenu{position:fixed;z-index:95;width:260px;max-width:calc(100vw - 24px);background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:6px;box-shadow:0 8px 30px rgba(0,0,0,.35)}" +
    ".amh{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:10px 12px;border-radius:12px}" +
    ".amh:hover,.ami:hover{background:var(--hover)}" +
    ".amh .tx{min-width:0;flex:1}" +
    ".amh b{display:block;font-weight:600;font-size:14.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}" +
    ".amh small{display:block;color:var(--faint);font-size:12.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}" +
    ".ami{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:10px 12px;border-radius:10px;font-size:14.5px;color:var(--text)}" +
    ".ami svg{color:var(--dim)}" +
    ".ami .rt{margin-left:auto;color:var(--faint);font-size:13px}" +
    ".amsep{height:1px;background:var(--line);margin:5px 4px}";
  var sty = document.createElement("style");
  sty.textContent = css;
  document.head.appendChild(sty);

  /* ---------- plugins page ---------- */
  var tab = "plugin", filt = "discover", q = "", cat = "All categories";

  var plug = document.createElement("section");
  plug.id = "plug";
  plug.hidden = true;
  plug.innerHTML =
    '<div class="pgw">' +
      '<div class="pgtop"><button type="button" class="pgburger" id="pg-burger" aria-label="Menu">' + ico("menu", 18) + '</button>' +
      '<button type="button" class="pgback" id="pg-back">' + ico("chev", 16) + 'Back to chat</button></div>' +
      '<div class="pgh"><div><h1>Plugins</h1><p>Extend what asaplimo can do with plugins and skills</p></div>' +
      '<button type="button" class="pgadd" id="pg-add">' + ico("plus", 16) + 'Add custom</button></div>' +
      '<input id="pg-q" placeholder="Search plugins and skills" autocomplete="off">' +
      '<div class="pgbar">' +
        '<div class="pgseg" id="pg-tabs"><button type="button" data-v="plugin" class="on">Plugins</button><button type="button" data-v="skill">Skills</button></div>' +
        '<div class="pgseg" id="pg-filt"><button type="button" data-v="discover" class="on">Discover</button><button type="button" data-v="installed">Installed</button></div>' +
        '<select class="pgsel" id="pg-cat" aria-label="Category"></select>' +
      '</div>' +
      '<div id="pg-list"></div>' +
    '</div>';
  $("shell").insertBefore(plug, $("panel"));

  function segSync() {
    Array.prototype.forEach.call($("pg-tabs").children, function (b) { b.classList.toggle("on", b.dataset.v === tab); });
    Array.prototype.forEach.call($("pg-filt").children, function (b) { b.classList.toggle("on", b.dataset.v === filt); });
  }

  function card(i) {
    var on = isOn(i.id);
    var locked = i.needs === "desktop" && !DESKTOP;
    var c = document.createElement("div");
    c.className = "pgc" + (on ? " on" : "");
    var ic = document.createElement("span");
    ic.className = "pgi";
    ic.innerHTML = ico(i.icon, 18);
    var t = document.createElement("div");
    t.className = "pgt";
    var b = document.createElement("b");
    b.textContent = i.name;
    var d = document.createElement("span");
    d.textContent = i.desc;
    t.appendChild(b);
    t.appendChild(d);
    if (locked || (i.needs === "desktop" && i.id !== "desktop-control")) {
      var s = document.createElement("small");
      s.textContent = locked ? "Needs the desktop app" : "Uses Desktop Control";
      t.appendChild(s);
    }
    var x = document.createElement("button");
    x.type = "button";
    x.className = "pgx";
    x.innerHTML = ico(on ? "check" : "plus", 16);
    x.setAttribute("aria-label", (on ? "Remove " : "Add ") + i.name);
    x.disabled = locked && !on;
    x.onclick = function () { toggle(i.id); render(); };
    c.appendChild(ic);
    c.appendChild(t);
    c.appendChild(x);
    if (i.custom) {
      var del = document.createElement("button");
      del.type = "button";
      del.className = "pgx pgdel";
      del.innerHTML = ico("x", 16);
      del.setAttribute("aria-label", "Delete " + i.name);
      del.onclick = function () {
        st.custom = st.custom.filter(function (k) { return k.id !== i.id; });
        st.on = st.on.filter(function (k) { return k !== i.id; });
        save();
        render();
      };
      c.appendChild(del);
    }
    return c;
  }

  function render() {
    segSync();
    var sel = $("pg-cat");
    var cats = CATS.filter(function (c) { return all().some(function (i) { return i.type === tab && i.cat === c; }); });
    if (cats.indexOf(cat) < 0) cat = "All categories";
    sel.innerHTML = "";
    ["All categories"].concat(cats).forEach(function (c) {
      var o = document.createElement("option");
      o.value = c;
      o.textContent = c;
      if (c === cat) o.selected = true;
      sel.appendChild(o);
    });
    var list = $("pg-list");
    list.innerHTML = "";
    var items = all().filter(function (i) {
      return i.type === tab &&
        (filt === "discover" || isOn(i.id)) &&
        (cat === "All categories" || i.cat === cat) &&
        (!q || (i.name + " " + i.desc).toLowerCase().indexOf(q) >= 0);
    });
    if (!items.length) {
      var e = document.createElement("div");
      e.className = "pgempty";
      e.textContent = filt === "installed" ? "Nothing installed here yet. Press + on something in Discover." : "No matches.";
      list.appendChild(e);
      return;
    }
    CATS.forEach(function (c) {
      var group = items.filter(function (i) { return i.cat === c; });
      if (!group.length) return;
      var sec = document.createElement("div");
      sec.className = "pgcat";
      var h = document.createElement("h2");
      h.textContent = c;
      var p = document.createElement("p");
      p.textContent = CATDESC[c] || "";
      var g = document.createElement("div");
      g.className = "pggrid";
      group.forEach(function (i) { g.appendChild(card(i)); });
      sec.appendChild(h);
      sec.appendChild(p);
      sec.appendChild(g);
      list.appendChild(sec);
    });
  }

  function openPlugins() {
    closeMenu();
    $("main").style.display = "none";
    plug.hidden = false;
    $("side").classList.remove("open");
    $("scrim").classList.remove("on");
    render();
  }
  function closePlugins() {
    plug.hidden = true;
    $("main").style.display = "";
  }

  $("pg-back").onclick = closePlugins;
  $("pg-burger").onclick = function () { $("side").classList.add("open"); $("scrim").classList.add("on"); };
  $("pg-q").oninput = function (e) { q = e.target.value.trim().toLowerCase(); render(); };
  $("pg-cat").onchange = function (e) { cat = e.target.value; render(); };
  $("pg-tabs").onclick = function (e) { var b = e.target.closest("button"); if (b) { tab = b.dataset.v; render(); } };
  $("pg-filt").onclick = function (e) { var b = e.target.closest("button"); if (b) { filt = b.dataset.v; render(); } };

  // leaving the page when a chat or "New" is picked in the sidebar
  $("side").addEventListener("click", function (e) {
    if (!plug.hidden && e.target.closest(".conv, #new")) closePlugins();
  });

  /* ---------- add custom skill ---------- */
  $("pg-add").onclick = function () {
    var ov = document.createElement("div");
    ov.className = "overlay";
    ov.style.zIndex = 80;
    var box = document.createElement("div");
    box.className = "lmodal";
    box.style.textAlign = "left";
    var h = document.createElement("h3");
    h.textContent = "Add a custom skill";
    var p = document.createElement("p");
    p.textContent = "A skill is a set of instructions the AI follows in every chat while it is installed.";
    var n = document.createElement("input");
    n.className = "sin full";
    n.maxLength = 40;
    n.placeholder = "Name (for example: Pirate talk)";
    var d = document.createElement("input");
    d.className = "sin full";
    d.maxLength = 100;
    d.placeholder = "Short description (optional)";
    d.style.marginTop = "8px";
    var t = document.createElement("textarea");
    t.className = "sin full";
    t.rows = 6;
    t.maxLength = 1500;
    t.placeholder = "Instructions for the AI";
    t.style.cssText = "margin-top:8px;resize:vertical;font:inherit";
    var er = document.createElement("div");
    er.className = "err";
    er.style.marginTop = "8px";
    var ok = document.createElement("button");
    ok.type = "button";
    ok.className = "bp";
    ok.textContent = "Add skill";
    var no = document.createElement("button");
    no.type = "button";
    no.className = "lx";
    no.textContent = "Cancel";
    [h, p, n, d, t, er, ok, no].forEach(function (x) { box.appendChild(x); });
    ov.appendChild(box);
    document.body.appendChild(ov);
    n.focus();
    no.onclick = function () { ov.remove(); };
    ov.onmousedown = function (e) { if (e.target === ov) ov.remove(); };
    ok.onclick = function () {
      var name = n.value.trim(), ins = t.value.trim();
      if (!name || !ins) { er.textContent = "Add a name and instructions."; return; }
      var id = "c-" + Date.now().toString(36);
      st.custom.push({ id: id, name: name, desc: d.value.trim(), instructions: ins });
      st.on.push(id);
      save();
      tab = "skill";
      filt = "installed";
      cat = "All categories";
      ov.remove();
      render();
    };
  };

  /* ---------- sidebar: Plugins button + account menu ---------- */
  var np = document.createElement("button");
  np.type = "button";
  np.className = "newb";
  np.id = "new-plug";
  np.innerHTML = ico("plug", 16) + "Plugins";
  np.onclick = openPlugins;
  $("new").insertAdjacentElement("afterend", np);

  var foot = document.createElement("div");
  foot.className = "sfoot";
  foot.innerHTML =
    '<button type="button" id="acct" aria-haspopup="menu"><span class="av" id="acct-av"></span><span class="nm" id="acct-nm">Account</span><span class="up" id="acct-up">Upgrade</span></button>';
  $("side").appendChild(foot);

  // Random-looking (but stable per person) colour when there is no profile picture.
  var AVC = ["#e8590c", "#d6336c", "#ae3ec9", "#7048e8", "#4263eb", "#1c7ed6", "#0c8599", "#0ca678", "#37b24d", "#74b816", "#f08c00", "#e03131"];
  function colorAv(el) {
    if (!el || !me) return;
    var key = String(me.email || me.shown || me.displayName || "?");
    var h = 0;
    for (var i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
    var hasPic = el.querySelector("img") || /url\(/.test(el.style.backgroundImage || "");
    if (hasPic) return;
    el.style.background = AVC[h % AVC.length];
    el.style.color = "#fff";
    if (!el.textContent.trim()) el.textContent = (String(me.shown || me.displayName || key).trim().charAt(0) || "?").toUpperCase();
  }

  function paintFoot() {
    if (typeof me === "undefined" || !me) return;
    if (typeof paintAv === "function") paintAv($("acct-av"));
    colorAv($("acct-av"));
    $("acct-nm").textContent = me.shown || me.displayName || "Account";
    $("acct-up").hidden = !!(typeof premium !== "undefined" && premium);
  }
  paintFoot();
  setInterval(paintFoot, 2000);

  var menuEl = null;
  function closeMenu() { if (menuEl) { menuEl.remove(); menuEl = null; } }

  function item(icon, label, onclick, rt) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "ami";
    b.setAttribute("role", "menuitem");
    b.innerHTML = ico(icon, 18);
    var s = document.createElement("span");
    s.textContent = label;
    b.appendChild(s);
    if (rt) {
      var r = document.createElement("span");
      r.className = "rt";
      r.textContent = rt;
      b.appendChild(r);
    }
    b.onclick = function () { closeMenu(); onclick(); };
    return b;
  }
  function sep() { var s = document.createElement("div"); s.className = "amsep"; return s; }

  function openMenu() {
    closeMenu();
    var m = document.createElement("div");
    m.className = "amenu";
    m.setAttribute("role", "menu");

    var head = document.createElement("button");
    head.type = "button";
    head.className = "amh";
    var av = document.createElement("span");
    av.className = "av";
    var tx = document.createElement("span");
    tx.className = "tx";
    var nm = document.createElement("b");
    var em = document.createElement("small");
    nm.textContent = (me && (me.shown || me.displayName)) || "Account";
    em.textContent = (me && me.email) || "";
    tx.appendChild(nm);
    tx.appendChild(em);
    head.appendChild(av);
    head.appendChild(tx);
    if (typeof paintAv === "function" && me) paintAv(av);
    colorAv(av);
    head.onclick = function () { closeMenu(); openSettings("account"); };
    m.appendChild(head);
    m.appendChild(sep());

    m.appendChild(item("gear", "All settings", function () { openSettings("account"); }));
    var isPrem = typeof premium !== "undefined" && premium;
    m.appendChild(item("up", isPrem ? "Subscription" : "Upgrade plan", function () { goSub(); }));
    if (!isPrem) m.appendChild(item("coin", "Tokens", function () { openSettings("billing"); }));
    m.appendChild(sep());

    m.appendChild(item("plug", "Plugins", openPlugins));
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    m.appendChild(item("moon", "Appearance", function () { theme(dark ? "light" : "dark"); }, dark ? "Dark" : "Light"));
    if (!DESKTOP) m.appendChild(item("download", "Install apps", function () { window.open("download", "_blank", "noopener"); }));
    m.appendChild(sep());
    m.appendChild(item("logout", "Sign out", function () { logout(); }));

    document.body.appendChild(m);
    var r = $("acct").getBoundingClientRect();
    m.style.left = Math.max(8, Math.min(r.left, window.innerWidth - m.offsetWidth - 8)) + "px";
    m.style.bottom = (window.innerHeight - r.top + 8) + "px";
    menuEl = m;
  }

  $("acct").onclick = function (e) {
    e.stopPropagation();
    if (menuEl) closeMenu(); else openMenu();
  };
  document.addEventListener("click", function (e) {
    if (menuEl && !e.target.closest(".amenu") && !e.target.closest("#acct")) closeMenu();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
  });
})();
