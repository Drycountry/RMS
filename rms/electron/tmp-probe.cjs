const m = require('electron/main'); console.log(typeof m, Object.keys(m).slice(0,10), typeof m.ipcMain); setTimeout(() => process.exit(0), 100);
