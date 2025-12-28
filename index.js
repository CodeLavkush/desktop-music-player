import { app, BrowserWindow, ipcMain } from "electron";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function createWindow() {
  const win = new BrowserWindow({
    width: 360,
    height: 520,
    x: 1500,
    y: 100,
    resizable: false,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    }
  });

  win.loadFile(path.join(__dirname, "index.html"));
}

ipcMain.handle("get-songs", () => {
  const musicDir = path.join(__dirname, "music");
  return fs.readdirSync(musicDir)
    .filter(f => f.endsWith(".mp3"))
    .map(f => ({
      name: path.parse(f).name,
      fullPath: path.join(musicDir, f)
    }));
});


app.whenReady().then(createWindow);

app.on("window-all-closed", () => app.quit())
