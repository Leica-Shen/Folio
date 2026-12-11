/* ============================================================
   课桌 The Desk · Electron 外壳（Windows / macOS 通用）
   ------------------------------------------------------------
   不想要「零安装」的 VBS 方案、想要一个真正的 .exe 时用这个。
   把网页放进 web/ 目录，启动即加载；菜单里有「检查更新」，
   与 macOS 原生壳同一套 version.json 逻辑。
   ============================================================ */
'use strict';
const { app, BrowserWindow, Menu, dialog, shell, net } = require('electron');
const path = require('path');
const fs = require('fs');

const REPO = 'Leica-Shen/accounting-studio';
const RAW_VER = `https://raw.githubusercontent.com/${REPO}/main/version.json`;

function currentVersion() {
  try {
    const p = path.join(__dirname, 'web', 'version.json');
    return JSON.parse(fs.readFileSync(p, 'utf8')).version || '0.0.0';
  } catch (e) { return '0.0.0'; }
}

function isNewer(a, b) {
  const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number);
  for (let i = 0; i < 3; i++) {
    const l = x[i] || 0, r = y[i] || 0;
    if (l !== r) return l > r;
  }
  return false;
}

async function checkUpdate(win, silent) {
  try {
    const res = await net.fetch(`${RAW_VER}?t=${Date.now()}`);
    const j = await res.json();
    const here = currentVersion();
    if (!isNewer(j.version, here)) {
      if (!silent) dialog.showMessageBox(win, { message: '已是最新版本', detail: `当前 v${here}` });
      return;
    }
    const notes = (j.notes || []).slice(0, 3).map(n => '• ' + n).join('\n');
    const r = await dialog.showMessageBox(win, {
      type: 'info',
      message: `发现新版本 v${j.version}`,
      detail: `当前 v${here}。这次更新：\n${notes}\n\n现在去下载？`,
      buttons: ['下载', '稍后'], defaultId: 0, cancelId: 1
    });
    if (r.response === 0) shell.openExternal(`https://github.com/${REPO}/releases/latest`);
  } catch (e) {
    if (!silent) dialog.showMessageBox(win, { message: '检查更新失败', detail: String(e && e.message || e) });
  }
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280, height: 880, minWidth: 900, minHeight: 620,
    title: '课桌 · The Desk',
    backgroundColor: '#FBF7EF',
    icon: path.join(__dirname, '..', 'desk.ico'),
    webPreferences: { contextIsolation: true, nodeIntegration: false }
  });
  win.loadFile(path.join(__dirname, 'web', 'index.html'));

  const menu = Menu.buildFromTemplate([
    {
      label: '课桌',
      submenu: [
        { label: '检查更新…', accelerator: 'CmdOrCtrl+U', click: () => checkUpdate(win, false) },
        { type: 'separator' },
        { role: 'quit', label: '退出' }
      ]
    },
    { role: 'editMenu', label: '编辑' },
    { role: 'viewMenu', label: '显示' }
  ]);
  Menu.setApplicationMenu(menu);

  /* 启动 4 秒后自动查一次，与 macOS 壳一致 */
  win.webContents.once('did-finish-load', () => setTimeout(() => checkUpdate(win, true), 4000));
  return win;
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
