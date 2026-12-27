const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  print: () => ipcRenderer.invoke('print-invoice'),
  openWhatsApp: (url) => ipcRenderer.invoke('open-whatsapp', url),
  makeQr: (url) => ipcRenderer.invoke('make-qr', url),
  savePdf: () => ipcRenderer.invoke('save-pdf'),
  saveImage: () => ipcRenderer.invoke('save-image'),
});

