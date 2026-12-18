const { app, BrowserWindow, session } = require('electron')
const path = require('path')

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    title: '就活マネージャー',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      partition: 'persist:shukatsu',
    }
  })

  win.loadURL('https://akimugi0912-coder.github.io/shukatsu-manager/')
  win.setMenuBarVisibility(false)
}

app.whenReady().then(() => {
  createWindow()
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})