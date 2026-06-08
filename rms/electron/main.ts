import { app, BrowserWindow, ipcMain, nativeImage } from 'electron'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'
const __dirname = path.dirname(fileURLToPath(import.meta.url))

// The built directory structure
//
// ├─┬─┬ dist
// │ │ └── index.html
// │ │
// │ ├─┬ dist-electron
// │ │ ├── main.js
// │ │ └── preload.mjs
// │
process.env.APP_ROOT = path.join(__dirname, '..')

// 🚧 Use ['ENV_NAME'] avoid vite:define plugin - Vite@2.x
export const VITE_DEV_SERVER_URL = process.env['VITE_DEV_SERVER_URL']
export const MAIN_DIST = path.join(process.env.APP_ROOT, 'dist-electron')
export const RENDERER_DIST = path.join(process.env.APP_ROOT, 'dist')
const IS_DEV = Boolean(VITE_DEV_SERVER_URL)

process.env.VITE_PUBLIC = VITE_DEV_SERVER_URL ? path.join(process.env.APP_ROOT, 'public') : RENDERER_DIST

if (IS_DEV) {
  const devProfileRoot = path.join(process.env.APP_ROOT, '.electron-dev')
  const devUserData = path.join(devProfileRoot, 'userData')
  const devSessionData = path.join(devProfileRoot, 'sessionData')

  fs.mkdirSync(devUserData, { recursive: true })
  fs.mkdirSync(devSessionData, { recursive: true })

  app.setPath('userData', devUserData)
  app.setPath('sessionData', devSessionData)
}

const USER_DATA_DIR = path.join(__dirname, '..', 'user_data')
const DATA_FILE = path.join(USER_DATA_DIR, 'rms-data.json')
const DEBUG_FILE = path.join(USER_DATA_DIR, 'runtime-debug.json')

if (!fs.existsSync(USER_DATA_DIR)) {
  fs.mkdirSync(USER_DATA_DIR, { recursive: true })
}

function stripBom(text: string): string {
  return text.replace(/^\uFEFF/, '')
}

function loadData(): string | null {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = stripBom(fs.readFileSync(DATA_FILE, 'utf-8'))
      try {
        const parsed = JSON.parse(raw)
        fs.writeFileSync(
          DEBUG_FILE,
          JSON.stringify(
            {
              stage: 'main-load',
              timestamp: new Date().toISOString(),
              dataFile: DATA_FILE,
              softwareCount: parsed?.softwareList?.length ?? null,
              currentSoftwareId: parsed?.currentSoftwareId ?? null,
            },
            null,
            2
          ),
          'utf-8'
        )
      } catch (e) {
        fs.writeFileSync(
          DEBUG_FILE,
          JSON.stringify(
            {
              stage: 'main-load-parse-failed',
              timestamp: new Date().toISOString(),
              dataFile: DATA_FILE,
              error: e instanceof Error ? e.message : String(e),
            },
            null,
            2
          ),
          'utf-8'
        )
      }
      return raw
    }
  } catch (e) {
    console.error('Failed to load data:', e)
  }
  return null
}

function saveData(data: string): void {
  try {
    fs.writeFileSync(DATA_FILE, stripBom(data), 'utf-8')
  } catch (e) {
    console.error('Failed to save data:', e)
  }
}

ipcMain.handle('load-data', () => {
  return loadData()
})

ipcMain.handle('save-data', (_, data: string) => {
  saveData(data)
})

ipcMain.handle('debug-log', (_, payload: string) => {
  try {
    fs.writeFileSync(DEBUG_FILE, payload, 'utf-8')
  } catch (e) {
    console.error('Failed to write debug log:', e)
  }
})

let win: BrowserWindow | null = null

function createWindow() {
  const iconPath = path.join(process.env.VITE_PUBLIC, 'favicon.ico')
  win = new BrowserWindow({
    icon: nativeImage.createFromPath(iconPath),
    frame: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.mjs'),
    },
  })

  win.maximize()

  // Window control IPC handlers
  ipcMain.handle('window-minimize', () => {
    win?.minimize()
  })

  ipcMain.handle('window-maximize', () => {
    if (win?.isMaximized()) {
      win.unmaximize()
    } else {
      win?.maximize()
    }
  })

  ipcMain.handle('window-is-maximized', () => {
    return win?.isMaximized() ?? false
  })

  ipcMain.handle('window-close', () => {
    win?.close()
  })

  win.on('maximize', () => {
    win?.webContents.send('window-maximize-change', true)
  })

  win.on('unmaximize', () => {
    win?.webContents.send('window-maximize-change', false)
  })

  win.webContents.on('did-finish-load', () => {
    win?.webContents.send('main-process-message', (new Date).toLocaleString())
  })

  if (VITE_DEV_SERVER_URL) {
    win.loadURL(VITE_DEV_SERVER_URL)
  } else {
    win.loadFile(path.join(RENDERER_DIST, 'index.html'))
  }
}

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
    win = null
  }
})

app.on('activate', () => {
  // On OS X it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow()
  }
})

app.whenReady().then(createWindow)
