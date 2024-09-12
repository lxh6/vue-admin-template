const { app, BrowserWindow, protocol } = require('electron')
const path = require('path')
const { createProtocol } = require('vue-cli-plugin-electron-builder/lib')

const isLocal = true // 是否本地运行

let mainWindow

protocol.registerSchemesAsPrivileged([
  { scheme: 'app', privileges: { secure: true, standard: true } }
])

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 800,
    webPreferences: {
      webSecurity: false, // 关闭安全策略
      nodeIntegration: true,
      contextIsolation: false
    }
  })

  if (!isLocal) {
    createProtocol('app')
    mainWindow.loadURL('app://./index.html')
  } else {
    mainWindow.loadURL('http://localhost:9528')
  }

  // Optional: 打开开发者工具
  mainWindow.webContents.openDevTools()
}

app.whenReady().then(createWindow)

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow()
  }
})
