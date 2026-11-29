import {
  app,
  BrowserWindow,
  Menu,
  shell,
  session
} from 'electron';

import path from 'node:path';

import {
  APP_NAME,
  APP_ID,
  HUB_URL,
  WINDOW_WIDTH,
  WINDOW_HEIGHT,
  SESSION_PARTITION
} from './config.js';

import { registerPermissions } from './permissions.js';
import { isTrustedOrigin } from './security.js';

const isDev = process.argv.includes('--dev');

/** @type {BrowserWindow | null} */
let mainWindow;

app.setName(APP_NAME);

if (process.platform === 'linux') {
  app.setDesktopName(`${APP_ID}.desktop`);
}

if (process.platform === 'win32') {
  app.setAppUserModelId('io.github.dtasker207.pwnagecontrol');
}

function createWindow() {
  const appSession = session.fromPartition(
    SESSION_PARTITION,
  );

  const window = new BrowserWindow({
    title: APP_NAME,

    width: WINDOW_WIDTH,
    height: WINDOW_HEIGHT,

    minWidth: 800,
    minHeight: 600,

    backgroundColor: '#181818',

    ...(process.platform === 'linux' && {
      icon: path.join(
        import.meta.dirname,
        '../assets/icon.svg'
      )
    }),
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

  mainWindow = window;

  registerPermissions(appSession, window);

  window.webContents.on(
    'will-navigate',
    event => {
      if (!isTrustedOrigin(event.url)) {
        event.preventDefault();
      }
    }
  );

  window.webContents.on(
    'will-redirect',
    event => {
      if (!isTrustedOrigin(event.url)) {
        event.preventDefault();
      }
    }
  );

  window.webContents.setWindowOpenHandler(
    ({ url }) => {
      if (isTrustedOrigin(url)) {
        shell.openExternal(url).catch(console.error);
      }

      return { action: 'deny' };
    }
  );

  window.webContents.on(
    'page-title-updated',
    (event) => {
      event.preventDefault();
    }
  );

  window.once('ready-to-show', () => {
    window.show();
  });

  window.on('closed', () => {
    mainWindow = null;
  });

  window.loadURL(HUB_URL).catch(console.error);

  if (isDev) {
    window.webContents.openDevTools({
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
