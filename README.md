# Pwnage Control for Linux

![Build](https://github.com/D-Tasker207/pwnage-control-linux/actions/workflows/build.yml/badge.svg)
![Release](https://img.shields.io/github/v/release/D-Tasker207/pwnage-control-linux)
![License](https://img.shields.io/github/license/D-Tasker207/pwnage-control-linux)
![Platform](https://img.shields.io/badge/platform-Linux-blue)

This is an unofficial electron wrapper around the Pwnage Drivers Hub.

## Installation

Download the appropriate package from [Releases](https://github.com/D-Tasker207/pwnage-control-linux/releases)

|Platform|Package|
|---|---|
|Debian / Ubuntu|.deb|
|Fedora / RPM-based Linux|.rpm|
|Arch Linux|.pkg.tar.zst|
|Other Linux distributions|.AppImage|
|Windows (x64)|.exe|
|macOS (Intel)|.dmg (x64)|
|macOS (Apple Silicon)|.dmg (arm64)|

Windows and macOS support is currently experimental.

### Linux device permissions

The DEB, RPM and Arch Linux packages automatically install the required udev rules.

If your device is not detected immediately after installation, disconnect and reconnect it.

#### AppImage

AppImage users must install the udev rules manually.

Download 70-pwnage.rules from the release assets and run:

```bash
sudo install -Dm644 70-pwnage.rules \
    /etc/udev/rules.d/70-pwnage.rules

sudo udevadm control --reload-rules
sudo udevadm trigger --subsystem-match=hidraw
```

### Windows

Download and run the portable executable. No installation is required.

The executable is not signed with a trusted publisher certificate and may trigger a Windows security warning.

### macOS

Download the appropriate disk image and drag Pwnage Control into Applications.

The application is not notarized by Apple. macOS may require additional approval before launching it.

## Development

Requires Node.js 24 or newer.

Install dependencies:

```bash
npm ci
```

Launch the application:

```bash
npm start
```

Launch with developer tools:

```bash
npm run dev
```

Run type checking and tests:

```bash
npm run check
```

## Disclaimer

This project is unofficial and is not affiliated with, endorsed by, or maintained by Pwnage.

The application loads the official Pwnage Drivers Hub. No proprietary Pwnage application code or firmware is distributed with this project.

Firmware update compatibility must be validated before relying on this utility for firmware updates.

## License

MIT. The license applies to the wrapper code only.
