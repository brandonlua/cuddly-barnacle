(function () {
  // Only active inside the desktop app (preload.js exposes this bridge)
  var D = window.asaplimoDesktop;
  if (!D) return;

  var MAXSTEPS = 10;
  var steps = 0;
  var live = false;
  var RUN_ONE = /<run>([\s\S]*?)<\/run>/i;
  var RUN_ALL = /<run>([\s\S]*?)<\/run>/gi;
  var origApi = window.api;
  var origAdd = window.add;
  var origSend = window.send;
  var sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };

  // tell the worker this request comes from the desktop app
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

  function limitLines(s, n) {
    var l = s.split("\n");
    return l.length > n ? l.slice(0, n).join("\n") + "\n...[truncated]" : s;
  }

  function decorate(el, text) {
    var act = el.querySelector(".uact");
    if (act) act.style.display = "none";
    var m = text.match(/^<command_result([^>]*)>\n?([\s\S]*?)\n?<\/command_result>\s*$/);
    if (!m) return;
    var status = (m[1].match(/status="([^"]*)"/) || [])[1] || "ok";
    var code = (m[1].match(/exit="([^"]*)"/) || [])[1];
    var pc = el.querySelector(".pcards");
    if (pc) pc.remove();
    var ub = el.querySelector(".ub");
    if (!ub) {
      ub = document.createElement("div");
      ub.className = "ub";
      el.insertBefore(ub, el.firstChild);
    }
    ub.textContent = "";
    var d = document.createElement("details");
    d.className = "act";
    var s = document.createElement("summary");
    var t = document.createElement("span");
    t.textContent =
      status === "denied" ? "Command denied" :
      status === "ok" ? "Command finished" + (code !== undefined && code !== "" ? " \u00b7 exit " + code : "") :
      "Command " + status;
    s.appendChild(t);
    s.insertAdjacentHTML("beforeend", typeof CHEV === "string" ? CHEV : "");
    d.appendChild(s);
    var pre = document.createElement("pre");
    pre.style.cssText = "white-space:pre-wrap;font:12.5px/1.6 'JetBrains Mono',monospace;margin:6px 0 0;overflow-wrap:anywhere";
    pre.textContent = m[2];
    d.appendChild(pre);
    ub.appendChild(d);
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
      var cmd = text.match(RUN_ONE)[1].trim();
      var args = Array.prototype.slice.call(arguments);
      // show the command as a code block instead of raw tags
      args[1] = text.replace(RUN_ALL, function (x, c) {
        return "\n```bash\n" + c.trim() + "\n```\n";
      });
      var el = origAdd.apply(this, args);
      // only run for live replies, never when an old chat is reopened
      if (live && cmd) setTimeout(function () { runAndContinue(cmd); }, 0);
      return el;
    }
    var el2 = origAdd.apply(this, arguments);
    if (role === "user" && typeof text === "string" && text.indexOf("<command_result") === 0) decorate(el2, text);
    return el2;
  };
})();
