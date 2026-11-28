import { dialog } from 'electron';

import {
  isTrustedOrigin,
  isPwnageDevice,
  isPermissionAllowed,
  isDeviceAllowed
} from './security.js';

/**
 * Registers WebHID permission and device selection handlers.
 *
 * @param {import('electron').Session} session
 * @param {import('electron').BrowserWindow} window
 * @returns {void}
 */
export function registerPermissions(session, window) {
  session.setPermissionCheckHandler(
    (_webContents, permission, requestingOrigin) => {
      return isPermissionAllowed(
        permission,
        requestingOrigin
      );
    }
  );

  session.setPermissionRequestHandler(
    (_webContents, permission, callback, details) => {
      callback(
        isPermissionAllowed(
          permission,
          details.requestingUrl
        )
      );
    }
  );

  session.setDevicePermissionHandler((details) => {
    return isDeviceAllowed(
      details.deviceType,
      details.origin,
      details.device
    );
  });

  session.on(
    'select-hid-device',
    async (event, details, callback) => {
      event.preventDefault();

      if (!isTrustedOrigin(details.frame?.url)) {
        callback('');
        return;
      }

      const devices = details.deviceList.filter(
        isPwnageDevice
      );

      if (devices.length === 0) {
        callback('');
        return;
      }

      if (devices.length === 1) {
        callback(devices[0].deviceId);
        return;
      }

      try {
        const result = await dialog.showMessageBox(
          window,
          {
            type: 'question',
            title: 'Pwnage Control',
            message: 'Select your Pwnage device',
            buttons: [
              ...devices.map(device => {
                const pid = device.productId
                  .toString(16)
                  .padStart(4, '0');

                return `${device.name ||
                  'Pwnage Device'} (${pid})`;
              }),
              'Cancel'
            ],
            cancelId: devices.length,
            noLink: true
          }
        );

        callback(
          devices[result.response]?.deviceId ?? ''
        );
      } catch (error) {
        console.error('Device selection failed:', error);
        callback('');
      }
    }
  );
}
