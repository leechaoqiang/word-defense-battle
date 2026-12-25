'use strict';

const path = require('node:path');
const {app, BrowserWindow} = require('electron');

const windowOptions = {
  width: 1280,
  height: 900,
  minWidth: 960,
  minHeight: 640,
  backgroundColor: '#80dff9',
  webPreferences: {
    nodeIntegration: false,
    contextIsolation: true,
    sandbox: true
  }
};

function createWindow() {
  const window = new BrowserWindow(windowOptions);
  window.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
  return window;
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
