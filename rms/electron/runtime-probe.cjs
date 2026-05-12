const fs = require('node:fs');
const path = require('node:path');
const out = path.join(process.cwd(), 'electron-probe.txt');
try {
  const electron = require('electron');
  fs.writeFileSync(out, JSON.stringify({
    type: typeof electron,
    isString: typeof electron === 'string',
    keys: typeof electron === 'object' && electron ? Object.keys(electron).slice(0, 20) : [],
    ipcMainType: typeof (electron && electron.ipcMain),
    browserWindowType: typeof (electron && electron.BrowserWindow)
  }, null, 2));
} catch (error) {
  fs.writeFileSync(out, 'ERROR:' + error.stack);
}
setTimeout(() => process.exit(0), 100);
