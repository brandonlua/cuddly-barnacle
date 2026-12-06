/* Adds a "Get the asaplimo app" pill to the page. Add to index.html (the login page):
   <script src="getapp.js" defer></script>
   It does nothing inside the desktop app itself. */
(function () {
  if (window.asaplimoDesktop) return;
  var a = document.createElement("a");
  a.href = "download.html";
  a.id = "getapp";
  a.innerHTML =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>Get the asaplimo app';
  var s = document.createElement("style");
  s.textContent =
    "#getapp{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:50;display:inline-flex;align-items:center;gap:8px;" +
    "padding:10px 18px;border-radius:999px;font:500 14px Inter,system-ui,sans-serif;text-decoration:none;white-space:nowrap;" +
    "background:var(--panel,#1d1d1d);color:var(--text,#ececec);border:1px solid var(--line,#2e2e2e);box-shadow:0 6px 24px rgba(0,0,0,.3)}" +
    "#getapp:hover{background:var(--hover,#262626)}";
  document.head.appendChild(s);
  document.body.appendChild(a);
})();
