const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("asaplimoDesktop", {
  run: (command) => ipcRenderer.invoke("agent:run", String(command)),
});
