const { contextBridge, ipcRenderer, webUtils } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  openFolderDialog: () => ipcRenderer.invoke('open-folder-dialog'),
  openGif: (gifUrl) => ipcRenderer.invoke('open-gif', gifUrl),
  getPathForFile: (file) => webUtils.getPathForFile(file),
  // saveToLocal: (fullPath) => ipcRenderer.invoke('function-c', fullPath)
});