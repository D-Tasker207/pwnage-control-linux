# Security Policy

## Supported Versions

Only the latest released version is actively maintained.

## Security Model

Pwnage Control loads the official Pwnage Drivers Hub
inside a sandboxed Electron window.

The application restricts HID device permissions to
the trusted Pwnage origin and supported vendor ID.

Node.js integration is disabled in the renderer.

The application does not require root privileges
during normal operation.

## Reporting a Vulnerability

Please report security vulnerabilities using GitHub's
private vulnerability reporting feature.

Do not publicly disclose unresolved vulnerabilities
through ordinary GitHub issues.

## Third-Party Software

Security issues in the official Pwnage Drivers Hub
should be reported directly to Pwnage.

Electron vulnerabilities should be reported to the
Electron project.
