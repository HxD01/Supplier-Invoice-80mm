const { app, BrowserWindow, dialog, ipcMain, shell } = require('electron');
const fs = require('fs');
const path = require('path');
const QRCode = require('qrcode');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1380,
    height: 920,
    minWidth: 980,
    minHeight: 700,
    backgroundColor: '#eef3f9',
    title: 'Invoice Desk — كشف مورد 80mm',
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  mainWindow.loadFile(path.join(__dirname, 'index.html'));
}

async function receiptBounds() {
  return mainWindow.webContents.executeJavaScript(`(() => {
    const rect = document.getElementById('receipt').getBoundingClientRect();
    return { x: rect.x, y: rect.y, width: rect.width, height: rect.height };
  })()`);
}

function defaultFilePath(name) {
  return path.join(app.getPath('documents'), name);
}

ipcMain.handle('print-invoice', async () => new Promise((resolve) => {
  mainWindow.webContents.print({
    silent: false,
    printBackground: true,
    margins: { marginType: 'none' },
  }, (success) => resolve(success));
}));

ipcMain.handle('open-whatsapp', async (_event, url) => {
  if (typeof url !== 'string' || !/^https:\/\/wa\.me\//.test(url)) return false;
  await shell.openExternal(url);
  return true;
});

ipcMain.handle('make-qr', async (_event, url) => {
  if (typeof url !== 'string' || !/^https:\/\/wa\.me\//.test(url)) return '';
  return QRCode.toDataURL(url, { width: 160, margin: 0 });
});

ipcMain.handle('save-pdf', async () => {
  const result = await dialog.showSaveDialog(mainWindow, {
    title: 'حفظ فاتورة PDF بعرض 80mm',
    defaultPath: defaultFilePath('invoice-80mm.pdf'),
    filters: [{ name: 'PDF', extensions: ['pdf'] }],
  });
  if (result.canceled || !result.filePath) return false;

  const bounds = await receiptBounds();
  const heightMicrons = Math.max(180000, Math.ceil(bounds.height * 25400 / 96) + 1000);
  const pdf = await mainWindow.webContents.printToPDF({
    printBackground: true,
    landscape: false,
    pageSize: { width: 80000, height: heightMicrons },
    margins: { marginType: 'none' },
    preferCSSPageSize: false,
  });
  fs.writeFileSync(result.filePath, pdf);
  shell.showItemInFolder(result.filePath);
  return true;
});

ipcMain.handle('save-image', async () => {
  const result = await dialog.showSaveDialog(mainWindow, {
    title: 'حفظ صورة الفاتورة',
    defaultPath: defaultFilePath('invoice-80mm.png'),
    filters: [{ name: 'PNG Image', extensions: ['png'] }],
  });
  if (result.canceled || !result.filePath) return false;

  const bounds = await receiptBounds();
  const image = await mainWindow.webContents.capturePage({
    x: Math.max(0, Math.floor(bounds.x)),
    y: Math.max(0, Math.floor(bounds.y)),
    width: Math.ceil(bounds.width),
    height: Math.ceil(bounds.height),
  });
  fs.writeFileSync(result.filePath, image.toPNG());
  shell.showItemInFolder(result.filePath);
  return true;
});

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

