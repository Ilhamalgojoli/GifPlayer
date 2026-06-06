const { app, BrowserWindow, ipcMain } = require('electron');
const fs = require('fs/promises');
const path = require('path');
const { pathToFileURL } = require('url');
// const { spawn } = require('child_process');

function createWindow() {
  const window = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      webSecurity: false,
    },
  });

  window.webContents.on('before-input-event', (event, input) => {
    if (
      input.key === 'F12' ||
      (input.control && input.shift && input.key.toLowerCase() === 'i') ||
      (input.control && input.shift && input.key.toLowerCase() === 'j') ||
      (input.control && input.key.toLowerCase() === 'u')
    ) {
      event.preventDefault()
    }
  })

  if (app.isPackaged) {
    window.loadFile(path.join(__dirname, 'dist', 'index.html'))
  } else {
    window.loadURL('http://localhost:5173')
    window.webContents.openDevTools({ mode: 'detach' })
  }
}

// ipcMain.handle('function-c', async (event, fullPath) => {
//   return new Promise((resolve, reject) => {
//     console.log('FULL PATH:', fullPath)

//     const command = path.join(__dirname, 'exportVideo')
//     const args = [fullPath]

//     const child = spawn(command, args)

//     const stdoutChunks = []
//     const stderrChunks = []

//     child.stdout.on('data', chunk => {
//       stdoutChunks.push(chunk)
//     })

//     child.stderr.on('data', chunk => {
//       stderrChunks.push(chunk)
//       console.error(chunk.toString())
//     })

//     child.on('error', err => {
//       reject(err)
//     })

//     child.on('close', code => {
//       const stdout = Buffer.concat(stdoutChunks).toString().trim()
//       const stderr = Buffer.concat(stderrChunks).toString().trim()

//       console.log('EXIT CODE:', code)
//       console.log('STDOUT:', stdout)
//       console.log('STDERR:', stderr)

//       if (code !== 0) {
//         reject(new Error(stderr || `Process failed with code ${code}`))
//         return
//       }

//       resolve(stdout)
//     })
//   })
// });

ipcMain.handle('open-folder-dialog', async () => {
  const folderPath = path.join(app.getPath('videos'), 'GifApp');

  // Folder otomatis dibuat ketika app dijalankan
  await fs.mkdir(folderPath, { recursive: true });

  // baca folder local berdasarkan path yang sudah ditentukan
  const result = await fs.readdir(folderPath, {
    withFileTypes: true,
  });

  // mapping path per video yang udh diambil dari local
  const files = result
    .filter((item) => item.isFile())
    .filter((item) => /\.(mp4|gif|webm)$/i.test(item.name))
    .map((item) => {
      const fullPath = path.join(folderPath, item.name);

      return {
        name: item.name,
        path: fullPath,
        url: pathToFileURL(fullPath).href
      }
    });

  return { files };
});

function gifWindow(encodeURL) {
  const gifWindow = new BrowserWindow({
    width: 400,
    height: 400,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    resizable: true,
    hasShadow: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      webSecurity: false
    },
  });

  window.webContents.on('before-input-event', (event, input) => {
    if (
      input.key === 'F12' ||
      (input.control && input.shift && input.key.toLowerCase() === 'i') ||
      (input.control && input.shift && input.key.toLowerCase() === 'j') ||
      (input.control && input.key.toLowerCase() === 'u')
    ) {
      event.preventDefault()
    }
  })

  if (app.isPackaged) {
    gifWindow.loadFile(path.join(__dirname, 'dist', 'indexl.html'), {
      query: {
        route: 'gif',
        src: encodeURL
      },
    })
  } else {
    gifWindow.loadURL(`http://localhost:5173/gif?src=${encodeURL}`);
    gifWindow.webContents.openDevTools({ mode: 'detach' })
  }
}

// Buat buka window gif nya, jan lupa event itu default params dari callback nya
ipcMain.handle('open-gif', async (event, gifUrl) => {
  const encodeURL = encodeURIComponent(gifUrl);
  gifWindow(encodeURL);
});

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
});