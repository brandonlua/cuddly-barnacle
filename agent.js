(function () {
  var D = window.asaplimoDesktop;
  if (!D) return;

  var MAXSTEPS = 10;
  var steps = 0;
  var live = false;
  var RUN_ONE = /<run(?:\s+title\s*=\s*"([^"]*)")?\s*>([\s\S]*?)<\/run>/i;
  var RUN_ALL = /<run(?:\s+title\s*=\s*"[^"]*")?\s*>[\s\S]*?<\/run>/gi;
  var RESULT = /^<command_result([^>]*)>\n?([\s\S]*?)\n?<\/command_result>\s*$/;
  var origApi = window.api;
  var origAdd = window.add;
  var origSend = window.send;
  var sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };

  window.api = function (path, opt) {
    if ((path === "/api/chat" || path === "/api/puter-prepare") && opt && typeof opt.body === "string") {
      try {
        var b = JSON.parse(opt.body);
        b.desktop = true;
        opt = Object.assign({}, opt, { body: JSON.stringify(b) });
      } catch (e) {}
    }
    return origApi(path, opt);
  };

  window.send = async function (over) {
    var isResult = typeof over === "string" && over.indexOf("<command_result") === 0;
    if (!isResult) steps = 0;
    live = true;
    try {
      return await origSend(over);
    } finally {
      live = false;
    }
  };

  function chev() { return typeof CHEV === "string" ? CHEV : ""; }

  function stepEl(cmd, title) {
    var d = document.createElement("details");
    d.className = "stp pending";
    d.open = true;
    d.dataset.cmd = cmd;
    d.dataset.title = title || "";
    var s = document.createElement("summary");
    var ic = document.createElement("span");
    ic.className = "ai";
    ic.innerHTML = typeof IC_TERM === "string" ? IC_TERM : "";
    var t = document.createElement("span");
    t.className = "at";
    t.textContent = title || "Running a command";
    s.appendChild(ic);
    s.appendChild(t);
    s.insertAdjacentHTML("beforeend", chev());
    d.appendChild(s);
    var b = document.createElement("div");
    b.className = "stpb";
    var l1 = document.createElement("div");
    l1.className = "stpl";
    l1.textContent = "Request";
    var p1 = document.createElement("pre");
    p1.className = "stpc";
    p1.textContent = cmd;
    b.appendChild(l1);
    b.appendChild(p1);
    d.appendChild(b);
    return d;
  }

  function fmtTime(sec) {
    return sec < 60 ? sec + "s" : Math.floor(sec / 60) + "m " + (sec % 60) + "s";
  }

  function groupEl(step, running) {
    var g = document.createElement("details");
    g.className = "act agrp";
    var s = document.createElement("summary");
    var t = document.createElement("span");
    t.textContent = "Running a command…";
    if (running) {
      var started = Date.now();
      g._iv = setInterval(function () {
        if (g.dataset.done || !g.isConnected) {
          clearInterval(g._iv);
          return;
        }
        var sec = Math.floor((Date.now() - started) / 1000);
        if (sec >= 20) t.textContent = "Running a command · " + fmtTime(sec);
      }, 1000);
    }
    s.appendChild(t);
    s.insertAdjacentHTML("beforeend", chev());
    g.appendChild(s);
    var box = document.createElement("div");
    box.className = "actb";
    box.appendChild(step);
    g.appendChild(box);
    return g;
  }

  function fillResult(step, status, code, output) {
    var ok = status === "ok" && (code === "" || code === "0");
    step.classList.remove("pending");
    step.classList.toggle("bad", !ok);
    step.dataset.done = "1";
    var title = step.dataset.title;
    var label =
      status === "denied" ? "Denied" :
      status === "timeout" ? "Timed out" :
      status !== "ok" ? "Failed" :
      ok ? "" : "Exited with code " + code;
    var t = step.querySelector("summary .at");
    var base = title || "Ran a command";
    t.textContent = label ? base + " · " + label : base;
    if (status !== "denied") {
      var b = step.querySelector(".stpb");
      var l = document.createElement("div");
      l.className = "stpl";
      l.textContent = "Response";
      var pre = document.createElement("pre");
      pre.className = "stpc";
      pre.textContent = output || "(no output)";
      b.appendChild(l);
      b.appendChild(pre);
    }
    var g = step.closest(".agrp");
    if (g) {
      g.dataset.done = "1";
      clearInterval(g._iv);
      var gt = g.querySelector("summary > span");
      gt.textContent = status === "denied" ? "Command denied" : ok ? "Ran a command" : "Command failed";
    }
  }

  function limitLines(s, n) {
    var l = s.split("\n");
    return l.length > n ? l.slice(0, n).join("\n") + "\n...[truncated]" : s;
  }

  async function runAndContinue(cmd) {
    while (typeof busy !== "undefined" && busy) await sleep(100);
    if ((typeof ended !== "undefined" && ended) || (typeof limited !== "undefined" && limited)) return;
    if (steps >= MAXSTEPS) return;
    steps++;
    var r;
    try {
      r = await D.run(cmd);
    } catch (e) {
      r = { status: "error", exitCode: "", output: String((e && e.message) || e) };
    }
    var out = limitLines(r.output || "(no output)", 200);
    var body =
      '<command_result status="' + r.status + '" exit="' + (r.exitCode === undefined ? "" : r.exitCode) + '">\n' +
      out + "\n</command_result>";
    await window.send(body);
  }

  window.add = function (role, text) {
    if (role === "assistant" && typeof text === "string" && RUN_ONE.test(text)) {
      var m = text.match(RUN_ONE);
      var title = (m[1] || "").trim();
      var cmd = m[2].trim();
      var args = Array.prototype.slice.call(arguments);
      args[1] = text.replace(RUN_ALL, "").trim() || "\u200b";
      var el = origAdd.apply(this, args);
      var bub = el && el.querySelector ? el.querySelector(".bub") : null;
      if (bub) bub.insertBefore(groupEl(stepEl(cmd, title), live && !!cmd), bub.firstChild);
      if (live && cmd) setTimeout(function () { runAndContinue(cmd); }, 0);
      return el;
    }

    if (role === "user" && typeof text === "string" && text.indexOf("<command_result") === 0) {
      var mm = text.match(RESULT);
      if (mm) {
        var status = (mm[1].match(/status="([^"]*)"/) || [])[1] || "ok";
        var code = (mm[1].match(/exit="([^"]*)"/) || [])[1];
        var pend = document.querySelectorAll("#thread details.stp:not([data-done])");
        var target = pend.length ? pend[pend.length - 1] : null;
        if (target) fillResult(target, status, code === undefined ? "" : code, mm[2]);
      }
      return document.createElement("div");
    }

    return origAdd.apply(this, arguments);
  };
})();
