import {
  TRUSTED_ORIGIN,
  VENDOR_ID
} from './config.js';

/**
 * Hardware device information used by the permission policy.
 *
 * @typedef {Object} DeviceIdentity
 * @property {number | string} [vendorId]
 */

/**
 * Checks whether a URL belongs to the trusted Pwnage origin.
 *
 * @param {string | null | undefined} url
 * @returns {boolean}
 */
export function isTrustedOrigin(url) {
  if (!url) return false;

  try {
    return new URL(url).origin === TRUSTED_ORIGIN;
  } catch {
    return false;
  }
}

/**
 * Checks whether a device reports the Pwnage vendor ID.
 *
 * @param { DeviceIdentity | null | undefined} device
 * @returns {boolean}
 */
export function isPwnageDevice(device) {
  return device?.vendorId === VENDOR_ID;
}

/**
 * Determines whether an origin may request a permission.
 *
 * @param {string} permission
 * @param {string | null | undefined} origin
 * @returns {boolean}
 */
export function isPermissionAllowed(permission, origin) {
  return permission === 'hid' && isTrustedOrigin(origin);
}

/**
 * Determines whether an origin may access a specific device.
 *
 * @param {string} deviceType
 * @param {string | null | undefined} origin
 * @param { DeviceIdentity | null | undefined} device
 * @returns {boolean}
 */
export function isDeviceAllowed(deviceType, origin, device) {
  return (
    isPermissionAllowed(deviceType, origin) &&
    isPwnageDevice(device)
  );
}
