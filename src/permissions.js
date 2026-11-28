const { dialog } = require('electron');

const {
  TRUSTED_ORIGIN,
  VENDOR_ID,
} = require('./config');

function isTrustedOrigin(url) {
  try {
    return new URL(url).origin === TRUSTED_ORIGIN;
  } catch {
    return false;
  }
}

function isPwnageDevice(device) {
  return device?.vendorId === VENDOR_ID;
}

function registerPermissions(session, window) {
  session.setPermissionCheckHandler(
    (webContents, permission, requestingOrigin) => {
      return (
        permission === 'hid' &&
        isTrustedOrigin(requestingOrigin)
      );
    }
  );

  session.setPermissionRequestHandler(
    (webContents, permission, callback, details) => {
      callback(
        permission === 'hid' &&
        isTrustedOrigin(details.requestingURL)
      );
    }
  );

  session.setDevicePermissionHandler((details) => {
    return (
      details.deviceType === 'hid' &&
      isTrustedOrigin(details.origin) &&
      isPwnageDevice(details.device)
    );
  });

  session.on(
    'select-hid-device',
    async (event, details, callback) => {
      event.preventDefault();

      const frameUrl = details.frame?.url;

      if (!isTrustedOrigin(frameUrl)) {
        callback();
        return;
      }

      const devices = details.deviceList.filter(
        isPwnageDevice
      );

      if (devices.length === 0) {
        callback();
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

                return `${device.name || device.productName || 'Pwnage Device'} (${pid})`;
              }),
              'Cancel'
            ],
            cancelId: devices.length,
            noLink: true,
          }
        );

        callback(
          devices[result.response]?.deviceId
        );
      } catch {
        callback();
      }
    }
  );
}

module.exports = {
  registerPermissions,
  isTrustedOrigin,
}
