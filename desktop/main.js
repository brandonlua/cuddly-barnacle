const { app, BrowserWindow, shell, Menu, Tray, dialog, ipcMain, nativeImage } = require("electron");
const path = require("path");
const fs = require("fs");
const os = require("os");
const { exec } = require("child_process");
const local = require("./local-model");

const HOME = "https://gbubemi.uk/";
const API = "https://frosty-moon-2b57.oakambe24fi.workers.dev";
const SCHEME = "asaplimo";
const ICON = path.join(__dirname, "build", "icon.png");

const ALLOWED = [
  "gbubemi.uk",
  "frosty-moon-2b57.oakambe24fi.workers.dev",
  "accounts.google.com",
  "google.com",
  "gstatic.com",
  "puter.com",
  "stripe.com",
];

function allowed(url) {
  try {
    const h = new URL(url).hostname;
    return ALLOWED.some((d) => h === d || h.endsWith("." + d));
  } catch (e) {
    return false;
  }
}

function isLogin(url) {
  return url.startsWith(API + "/auth/google");
}

if (!app.requestSingleInstanceLock()) app.quit();

if (process.defaultApp) {
  if (process.argv.length >= 2) {
    app.setAsDefaultProtocolClient(SCHEME, process.execPath, [path.resolve(process.argv[1])]);
  }
} else {
  app.setAsDefaultProtocolClient(SCHEME);
}

let win = null;
let tray = null;
let quitting = false;
let pendingToken = null;
const startHidden = process.argv.includes("--hidden");

function showWin() {
  if (!win) {
    create(false);
    return;
  }
  if (win.isMinimized()) win.restore();
  win.show();
  win.focus();
}

function handleDeepLink(link) {
  try {
    const u = new URL(link);
    if (u.protocol !== SCHEME + ":") return;
    const t = u.searchParams.get("token");
    if (!t || !/^[a-f0-9]{20,100}$/.test(t)) return;
    if (win) {
      win.loadURL(HOME + "?token=" + t);
      showWin();
    } else {
      pendingToken = t;
    }
  } catch (e) {}
}

function create(hidden) {
  win = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 420,
    minHeight: 500,
    show: !hidden,
    title: "asaplimo",
    icon: ICON,
    backgroundColor: "#161616",
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      preload: path.join(__dirname, "preload.js"),
    },
  });
  if (process.platform === "darwin") {
    Menu.setApplicationMenu(Menu.buildFromTemplate([{ role: "appMenu" }, { role: "editMenu" }, { role: "windowMenu" }]));
  } else {
    Menu.setApplicationMenu(null);
  }
  win.loadURL(pendingToken ? HOME + "?token=" + pendingToken : HOME);
  pendingToken = null;

  win.on("close", (e) => {
    if (!quitting) {
      e.preventDefault();
      win.hide();
    }
  });
  win.on("closed", () => {
    win = null;
  });

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (isLogin(url)) {
      shell.openExternal(API + "/auth/google?app=1");
      return { action: "deny" };
    }
    if (allowed(url)) return { action: "allow" };
    shell.openExternal(url);
    return { action: "deny" };
  });

  win.webContents.on("will-navigate", (e, url) => {
    if (isLogin(url)) {
      e.preventDefault();
      shell.openExternal(API + "/auth/google?app=1");
      return;
    }
    if (!allowed(url)) {
      e.preventDefault();
      shell.openExternal(url);
    }
  });
}

const AUTOSTART_FILE = path.join(os.homedir(), ".config", "autostart", "asaplimo.desktop");

function autostartOn() {
  if (process.platform === "linux") return fs.existsSync(AUTOSTART_FILE);
  return app.getLoginItemSettings().openAtLogin;
}

function setAutostart(on) {
  if (process.platform === "linux") {
    try {
      if (on) {
        const exe = process.env.APPIMAGE || process.execPath;
        fs.mkdirSync(path.dirname(AUTOSTART_FILE), { recursive: true });
        fs.writeFileSync(
          AUTOSTART_FILE,
          "[Desktop Entry]\nType=Application\nName=asaplimo\nExec=\"" + exe + "\" --hidden\nX-GNOME-Autostart-enabled=true\n"
        );
      } else if (fs.existsSync(AUTOSTART_FILE)) {
        fs.unlinkSync(AUTOSTART_FILE);
      }
    } catch (e) {}
  } else {
    app.setLoginItemSettings({ openAtLogin: on, args: ["--hidden"] });
  }
}

function buildTrayMenu() {
  return Menu.buildFromTemplate([
    { label: "Open asaplimo", click: showWin },
    {
      label: "Start when I log in",
      type: "checkbox",
      checked: autostartOn(),
      click: (item) => {
        setAutostart(item.checked);
        tray.setContextMenu(buildTrayMenu());
      },
    },
    { label: "Check for updates", click: () => checkForUpdate(true) },
    { type: "separator" },
    {
      label: "Quit",
      click: () => {
        quitting = true;
        app.quit();
      },
    },
  ]);
}

function createTray() {
  try {
    const img = nativeImage.createFromPath(ICON).resize({ width: 22, height: 22 });
    tray = new Tray(img);
    tray.setToolTip("asaplimo");
    tray.setContextMenu(buildTrayMenu());
    tray.on("click", showWin);
  } catch (e) {}
}

const ALLOW_FILE = path.join(app.getPath("userData"), "agent-allow.json");
let allowList = new Set();
try {
  allowList = new Set(JSON.parse(fs.readFileSync(ALLOW_FILE, "utf8")));
} catch (e) {}
function saveAllow() {
  try {
    fs.writeFileSync(ALLOW_FILE, JSON.stringify(Array.from(allowList)));
  } catch (e) {}
}

const SAFE_PROGRAMS = new Set(["ls", "pwd", "whoami", "date", "uname", "uptime", "df", "free", "hostname", "id", "echo"]);

const NEVER_ALWAYS = new Set([
  "sh", "bash", "zsh", "fish", "dash", "ksh", "csh", "tcsh", "sudo", "su", "doas", "env", "eval", "exec",
  "xargs", "find", "nohup", "powershell", "pwsh", "cmd", "python", "python3", "node", "perl", "ruby", "php",
  "rm", "dd", "mkfs", "curl", "wget", "ssh", "scp", "nc", "ncat", "chmod", "chown", "pacman", "apt", "npm", "pip",
]);

function programOf(command) {
  const first = command.trim().split(/\s+/)[0] || "";
  return path.basename(first).toLowerCase().replace(/\.exe$/, "");
}

function allowKey(command) {
  const prog = programOf(command);
  if (NEVER_ALWAYS.has(prog)) return null;
  const complex = /[;&|`$<>(){}\n\\]/.test(command);
  if (!complex && SAFE_PROGRAMS.has(prog)) return "prog:" + prog;
  return "cmd:" + command;
}

function trusted(event) {
  try {
    if (event.senderFrame && event.senderFrame !== event.sender.mainFrame) return false;
    const u = new URL(event.sender.getURL());
    return u.protocol === "https:" && u.hostname === "gbubemi.uk";
  } catch (e) {
    return false;
  }
}

function runCmd(command) {
  return new Promise((resolve) => {
    exec(
      command,
      { cwd: os.homedir(), timeout: 60000, maxBuffer: 1024 * 1024, windowsHide: true },
      (err, stdout, stderr) => {
        let out = (stdout || "") + (stderr ? "\n[stderr]\n" + stderr : "");
        out = out.trim();
        if (out.length > 8000) out = out.slice(0, 8000) + "\n...[truncated]";
        const timedOut = !!(err && err.killed);
        const code = err ? (typeof err.code === "number" ? err.code : 1) : 0;
        resolve({ status: timedOut ? "timeout" : "ok", exitCode: code, output: out });
      }
    );
  });
}

let chain = Promise.resolve();

async function handleRun(command) {
  command = String(command || "").trim().slice(0, 4000);
  if (!command) return { status: "error", exitCode: "", output: "Empty command." };
  if (/^\s*(sudo|su|doas)\b/.test(command)) {
    return { status: "error", exitCode: "", output: "sudo/su are not supported. Commands run without admin rights." };
  }

  const key = allowKey(command);
  if (!(key && allowList.has(key))) {
    showWin();
    const canAlways = !!key;
    const buttons = canAlways ? ["Deny", "Allow once", "Always allow"] : ["Deny", "Allow once"];
    let detail = command;
    if (canAlways) {
      detail += key.startsWith("prog:")
        ? "\n\n\"Always allow\" will auto-approve simple `" + key.slice(5) + "` commands."
        : "\n\n\"Always allow\" will auto-approve only this exact command.";
    }
    const r = await dialog.showMessageBox(win, {
      type: "warning",
      title: "asaplimo wants to run a command",
      message: "The AI wants to run this command on your computer:",
      detail,
      buttons: buttons,
      defaultId: 0,
      cancelId: 0,
      noLink: true,
    });
    if (r.response === 0) return { status: "denied", exitCode: "", output: "The user denied this command." };
    if (r.response === 2) {
      allowList.add(key);
      saveAllow();
    }
  }
  return runCmd(command);
}

ipcMain.handle("agent:run", (event, command) => {
  if (!trusted(event)) return { status: "error", exitCode: "", output: "Not allowed from this page." };

  const job = chain.then(() => handleRun(command));
  chain = job.catch(() => {});
  return job;
});

let downloading = null;

async function ensureLocal(id) {
  if (local.installed(id)) return true;
  if (downloading) return downloading;
  showWin();
  const r = await dialog.showMessageBox(win, {
    type: "question",
    title: "asaplimo",
    message: "Download the local model?",
    detail: "It runs fully on your computer's GPU and needs a one-time download (" + local.MODELS[id].sizeLabel + ").",
    buttons: ["Cancel", "Download"],
    defaultId: 1,
    cancelId: 0,
    noLink: true,
  });
  if (r.response !== 1) return false;
  downloading = local
    .download(id, (f) => { if (win) win.setProgressBar(f); })
    .then(() => true)
    .finally(() => {
      downloading = null;
      if (win) win.setProgressBar(-1);
    });
  return downloading;
}

ipcMain.handle("local:status", (event) => {
  if (!trusted(event)) return { installed: false };
  return { installed: local.installed(local.DEFAULT_ID), downloading: !!downloading };
});

ipcMain.handle("local:chat", async (event, system, messages, user) => {
  if (!trusted(event)) return { status: "error", message: "Not allowed from this page." };
  try {
    const id = local.DEFAULT_ID;
    if (!(await ensureLocal(id))) return { status: "cancelled", message: "Model download was cancelled." };
    const text = await local.chat(id, system, Array.isArray(messages) ? messages : [], user);
    return { status: "ok", text };
  } catch (e) {
    return { status: "error", message: String((e && e.message) || e).slice(0, 500) };
  }
});

const REPO = "brandonlua/cuddly-barnacle";
let updateOpen = false;
let lastOffered = "";

function isNewer(a, b) {
  const pa = String(a).replace(/^v/i, "").split(".").map((n) => parseInt(n, 10) || 0);
  const pb = String(b).replace(/^v/i, "").split(".").map((n) => parseInt(n, 10) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const x = pa[i] || 0, y = pb[i] || 0;
    if (x !== y) return x > y;
  }
  return false;
}

async function latestVersion() {
  try {
    const r = await fetch("https://api.github.com/repos/" + REPO + "/releases/latest", {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "asaplimo-desktop" },
    });
    if (r.ok) {
      const j = await r.json();
      if (j && typeof j.tag_name === "string" && /^v?\d+(\.\d+)*$/.test(j.tag_name)) return j.tag_name.replace(/^v/i, "");
    }
  } catch (e) {}
  try {
    const r = await fetch(HOME + "version.json?t=" + Date.now());
    if (r.ok) {
      const j = await r.json();
      if (j && typeof j.version === "string" && /^\d+(\.\d+)*$/.test(j.version)) return j.version;
    }
  } catch (e) {}
  return null;
}

async function checkForUpdate(manual) {
  if (updateOpen) return;
  const latest = await latestVersion();
  const have = app.getVersion();
  if (!latest || !isNewer(latest, have)) {
    if (manual) {
      showWin();
      await dialog.showMessageBox(win, {
        type: "info",
        title: "asaplimo",
        message: latest ? "You're up to date." : "Couldn't check for updates.",
        detail: latest ? "asaplimo " + have + " is the newest version." : "Check your internet connection and try again.",
        buttons: ["OK"],
        noLink: true,
      });
    }
    return;
  }

  if (!manual && lastOffered === latest) return;
  lastOffered = latest;
  updateOpen = true;
  try {
    showWin();
    const r = await dialog.showMessageBox(win, {
      type: "question",
      title: "asaplimo update",
      message: "asaplimo just received an update.",
      detail: "Version " + latest + " is available (you have " + have + ").\n\nWould you like to update?",
      buttons: ["Update", "Not now"],
      defaultId: 0,
      cancelId: 1,
      noLink: true,
    });
    if (r.response === 0) shell.openExternal(HOME + "download");
  } finally {
    updateOpen = false;
  }
}

app.on("second-instance", (e, argv) => {
  const link = argv.find((a) => a.startsWith(SCHEME + "://"));
  if (link) handleDeepLink(link);
  showWin();
});
app.on("open-url", (e, link) => {
  e.preventDefault();
  handleDeepLink(link);
});
app.on("before-quit", () => {
  quitting = true;
});

app.on("window-all-closed", () => {});
app.on("activate", showWin);

app.whenReady().then(() => {
  const first = process.argv.find((a) => a.startsWith(SCHEME + "://"));
  if (first) handleDeepLink(first);
  createTray();
  create(startHidden && !first);

  setTimeout(() => checkForUpdate(false), 8000);
  setInterval(() => checkForUpdate(false), 6 * 60 * 60 * 1000);
});
