const {
  app,
  BrowserWindow,
  Menu,
  shell,
  session
} = require('electron');

const path = require('node:path');

const {
  APP_NAME,
  APP_ID,
  HUB_URL,
  WINDOW_WIDTH,
  WINDOW_HEIGHT,
  SESSION_PARTITION
} = require('./config');

const { 
  registerPermissions,
  isTrustedOrigin
} = require('./permissions');

const isDev = process.argv.includes('--dev');

let mainWindow;

app.setName(APP_NAME);
app.setDesktopName(`${APP_ID}.desktop`);

function createWindow() {
  const appSession = session.fromPartition(
    SESSION_PARTITION,
  );

  mainWindow = new BrowserWindow({
    title: APP_NAME,

    width: WINDOW_WIDTH,
    height: WINDOW_HEIGHT,

    minWidth: 800,
    minHeight: 600,

    backgroundColor: '#181818',

    icon: path.join(
      __dirname,
      '../assets/icon.svg'
    ),
    autoHideMenuBar: true,
    show: false,

    webPreferences: {
      session: appSession,

      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      webSecurity: true,

      devTools: isDev
    }
  });

  registerPermissions(appSession, mainWindow);

  mainWindow.webContents.on(
    'will-navigate',
    (event, url) => {
      if (!isTrustedOrigin(url)) {
        event.preventDefault();
      }
    }
  );

  mainWindow.webContents.on(
    'will-redirect',
    (event, url) => {
      if (!isTrustedOrigin(url)) {
        event.preventDefault();
      }
    }
  );

  mainWindow.webContents.setWindowOpenHandler(
    ({ url }) => {
      if (isTrustedOrigin(url)) {
        shell.openExternal(url).catch(console.error);
      }

      return { action: 'deny' };
    }
  );

  mainWindow.webContents.on(
    'page-title-updated',
    (event) => {
      event.preventDefault();
    }
  );

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  mainWindow.loadURL(HUB_URL).catch(console.error);

  if (isDev) {
    mainWindow.webContents.openDevTools({
      mode: 'detach'
    });
  }
}

const gotLock = app.requestSingleInstanceLock();

if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) {
        mainWindow.restore();
      }

      mainWindow.focus();
    }
  });

  app.whenReady().then(() => {
    Menu.setApplicationMenu(null);
    createWindow();
  });

  app.on('window-all-closed', () => {
    app.quit();
  })
}
