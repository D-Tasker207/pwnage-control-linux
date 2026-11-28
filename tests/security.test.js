import { describe, test } from 'node:test';
import assert from 'node:assert/strict';

import {
  isTrustedOrigin,
  isPwnageDevice,
  isPermissionAllowed,
  isDeviceAllowed
} from '../src/security.js';

const TRUSTED = 'https://pwnage.com';
const UNTRUSTED = 'https://example.com';

const MOUSE = {
  vendorId: 0x3662,
  productId: 0x2004
};

const DFU = {
  vendorId: 0x3662,
  productId: 0xb003
};

const OTHER_DEVICE = {
  vendorId: 0x3297,
  productId: 0x1969
};

describe('isTrustedOrigin', () => {
  test('accepts the official origin', () => {
    assert.equal(isTrustedOrigin(TRUSTED), true);
  });

  test('accepts the official drivers hub', () => {
    assert.equal(
      isTrustedOrigin(`${TRUSTED}/pages/drivers-hub`),
      true
    );
  });

  test('rejects unrelated origins', () => {
    assert.equal(isTrustedOrigin(UNTRUSTED), false);
  });

  test('rejects insecure HTTP', () => {
    assert.equal(
      isTrustedOrigin('http://pwnage.com'),
      false
    );
  });

  test('rejects deceptive domains', () => {
    assert.equal(
      isTrustedOrigin('https://pwnage.com.example.org'),
      false
    );

    assert.equal(
      isTrustedOrigin('https://pwnage.com@example.org'),
      false
    );
  });

  test('rejects untrusted subdomains', () => {
    assert.equal(
      isTrustedOrigin('https://other.pwnage.com'),
      false
    );
  });

  test('rejects non-default ports', () => {
    assert.equal(
      isTrustedOrigin('https://pwnage.com:8443'),
      false
    );
  });

  test('rejects invalid and missing URLs', () => {
    for (const url of ['', 'invalid', null, undefined]) {
      assert.equal(isTrustedOrigin(url), false);
    }
  });

  test('rejects local files', () => {
    assert.equal(
      isTrustedOrigin('file:///tmp/index.html'),
      false
    );
  });
});

describe('isPwnageDevice', () => {
  test('accepts a Pwnage mouse', () => {
    assert.equal(isPwnageDevice(MOUSE), true);
  });

  test('accepts a Pwnage DFU device', () => {
    assert.equal(isPwnageDevice(DFU), true);
  });

  test('rejects another manufacturer', () => {
    assert.equal(
      isPwnageDevice(OTHER_DEVICE),
      false
    );
  });

  test('rejects missing devices', () => {
    assert.equal(isPwnageDevice(null), false);
    assert.equal(isPwnageDevice(undefined), false);
    assert.equal(isPwnageDevice({}), false);
  });

  test('rejects string vendor IDs', () => {
    assert.equal(
      isPwnageDevice({ vendorId: '3662' }),
      false
    );

    assert.equal(
      isPwnageDevice({ vendorId: String(0x3662) }),
      false
    );
  });
});

describe('isPermissionAllowed', () => {
  test('allows HID from the trusted origin', () => {
    assert.equal(
      isPermissionAllowed('hid', TRUSTED),
      true
    );
  });

  test('rejects HID from untrusted origins', () => {
    assert.equal(
      isPermissionAllowed('hid', UNTRUSTED),
      false
    );
  });

  test('rejects unrelated permissions', () => {
    for (const permission of [
      'usb',
      'serial',
      'media',
      'geolocation',
      'notifications',
      'clipboard-read'
    ]) {
      assert.equal(
        isPermissionAllowed(permission, TRUSTED),
        false
      );
    }
  });
});

describe('isDeviceAllowed', () => {
  test('allows a Pwnage mouse from the trusted origin', () => {
    assert.equal(
      isDeviceAllowed('hid', TRUSTED, MOUSE),
      true
    );
  });

  test('allows Pwnage DFU devices', () => {
    assert.equal(
      isDeviceAllowed('hid', TRUSTED, DFU),
      true
    );
  });

  test('rejects untrusted origins', () => {
    assert.equal(
      isDeviceAllowed('hid', UNTRUSTED, MOUSE),
      false
    );
  });

  test('rejects unrelated hardware', () => {
    assert.equal(
      isDeviceAllowed('hid', TRUSTED, OTHER_DEVICE),
      false
    );
  });

  test('rejects unsupported device types', () => {
    assert.equal(
      isDeviceAllowed('usb', TRUSTED, MOUSE),
      false
    );
  });

  test('rejects missing devices', () => {
    assert.equal(
      isDeviceAllowed('hid', TRUSTED, undefined),
      false
    );
  });

  test('rejects serial devices with matching vendor IDs', () => {
    assert.equal(
      isDeviceAllowed('serial', TRUSTED, {
        vendorId: '3662'
      }),
      false
    );
  });
});
