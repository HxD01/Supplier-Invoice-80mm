const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  print: () => ipcRenderer.invoke('print-invoice'),
  connectWhatsApp: () => ipcRenderer.invoke('connect-whatsapp'),
  openWhatsAppChat: (url) => ipcRenderer.invoke('open-whatsapp-chat', url),
  savePdf: () => ipcRenderer.invoke('save-pdf'),
  saveImage: () => ipcRenderer.invoke('save-image'),
});

