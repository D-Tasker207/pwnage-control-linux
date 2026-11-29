# Changelog

## [0.1.2] - 2026-11-28

### Added

- Experimental Windows and macOS support.
- DEB, RPM, AppImage, portable Windows and macOS DMG packages.
- Automated cross-platform release builds.

### Changed

- Development commands now use the locally installed Electron runtime.
- Separate CI and release workflows.

## [0.1.1] - 2026-11-28

### Changed

- Migrated application code from CommonJS to ES modules.
- Separated hardware permission policy from Electron-specific implementation.
- Added JSDoc documentation and strict JavaScript type checking.

### Fixed

- Corrected permission request property capitalization.
- Improved device selection error handling.

### Development

- Added automated unit tests for origin validation and hardware permissions.
- Pinned GitHub Actions to immutable commit SHAs.
- Added dependency lockfile enforcement.
- Added package contents and metadata validation.
- Added release checksum verification.
- Improved workflow concurrency and privilege separation.
- Configured automated GitHub Actions and npm dependency updates.

## [0.1.0]

### Added

- Initial Linux desktop wrapper for Pwnage Drivers Hub.
- WebHID device selection and permission management.
- Automatic access to supported Pwnage devices.
- Linux udev rules for configuration and DFU devices.
- Persistent Electron session.
- Single-instance application enforcement.
- Desktop application launcher and icon.
- Native Arch Linux packaging.
- GitHub Actions build and release automation.

### Known limitations

- Requires an internet connection.
- Depends on the official Pwnage web application.
- Firmware update compatibility is not fully validated.
- Other Linux distributions are not officially packaged.
