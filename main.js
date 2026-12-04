const { app, BrowserWindow, globalShortcut } = require("electron");
const path = require("path");
function createWindow() {
  const win = new BrowserWindow({
    width: 1280, height: 720, backgroundColor: "#000000",
    autoHideMenuBar: true, title: "Block Strike Lite",
    webPreferences: { contextIsolation: true }
  });
  win.setMenuBarVisibility(false);
  win.loadFile(path.join(__dirname, "www", "index.html"));
  win.webContents.on("before-input-event", (e, input) => {
    if (input.type === "keyDown" && input.key === "F11") win.setFullScreen(!win.isFullScreen());
  });
}
app.whenReady().then(createWindow);
app.on("window-all-closed", () => app.quit());
