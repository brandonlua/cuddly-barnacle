const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("asaplimoDesktop", {
  run: (command) => ipcRenderer.invoke("agent:run", String(command)),
  platform: process.platform,
  local: {
    status: () => ipcRenderer.invoke("local:status"),
    chat: (system, messages, user) => ipcRenderer.invoke("local:chat", String(system), messages, String(user)),
  },
});

window.addEventListener("DOMContentLoaded", () => {
  if (location.hostname !== "gbubemi.uk") return;
  document.documentElement.classList.add("is-desktop");
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = "https://gbubemi.uk/desktop.css?v=" + Date.now();
  document.head.appendChild(link);
});
