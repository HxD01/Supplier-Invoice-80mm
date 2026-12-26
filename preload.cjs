const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  print: () => ipcRenderer.invoke('print-invoice'),
  savePdf: () => ipcRenderer.invoke('save-pdf'),
  saveImage: () => ipcRenderer.invoke('save-image'),
});

