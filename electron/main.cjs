const { app, BrowserWindow, shell } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 780,
    height: 900,
    minWidth: 400,
    minHeight: 600,
    title: 'WorshipFlow',
    backgroundColor: '#0d0d14',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      webSecurity: false, // permite file:// y Web Audio API sin restricciones
    },
    // Icono de la app
    icon: path.join(__dirname, '../public/icon.png'),
    // Sin barra de menú en producción
    autoHideMenuBar: true,
  });

  // Cargar la app desde los archivos compilados
  win.loadFile(path.join(__dirname, '../dist-electron/index.html'));

  // Abrir links externos en el browser del sistema
  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });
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
