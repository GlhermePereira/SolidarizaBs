const { app, BrowserWindow } = require('electron')
const path = require('path')
let mainWindow
function createWindow() {
  mainWindow = new BrowserWindow({ width: 1280, height: 800, minWidth: 1024, minHeight: 700, title: 'SolidarizaBS — Administração', webPreferences: { nodeIntegration: false, contextIsolation: true } })
  if (!app.isPackaged) { mainWindow.loadURL('http://localhost:5174'); mainWindow.webContents.openDevTools() }
  else { const indexPath = path.join(
    app.getAppPath(),
    'dist/index.html'
  )

  console.log(indexPath)
  
  mainWindow.loadFile(indexPath)
  mainWindow.on('closed', () => { mainWindow = null }) }
  
}
app.whenReady().then(createWindow)
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit() })
app.on('activate', () => { if (!mainWindow) createWindow() })
