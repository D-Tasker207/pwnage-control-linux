# Pwnage Control for Linux

This is an unofficial electron wrapper around the Pwnage Drivers Hub.

## Development

Install Electron on Arch Linux:

```bash
sudo pacman -S electron
```

Launch the application:

```bash
electron .
```

Launch with developer tools:

```bash
electron . --dev
```

## Device permissions

Install the included udev rule:

```bash
sudo install -Dm644 packaging/70-pwnage.rules \
    /etc/udev/rules.d/70-pwnage.rules

sudo udevadm control --reload-rules
sudo udevadm trigger --subsystem-match=hidraw
```

Reconnect your peripheral if necessary.

## Disclaimer

This project is unofficial and is not affiliated with, endorsed by, or maintained by Pwnage.

The application loads the official Pwnage Drivers Hub. No proprietary Pwnage application code or firmware is distributed with this project.

Firmware update compatibility must be validated before relying on this utility for firmware updates.

## License

MIT. The license applies to the wrapper code only.
