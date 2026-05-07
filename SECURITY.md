# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 0.x.x   | :white_check_mark: |

## Reporting a Vulnerability

If you discover a security vulnerability in OpenOps, please report it responsibly.

**Do not open a public issue.**

Instead, email us at: **security@monodox.com**

Please include:

- Description of the vulnerability
- Steps to reproduce
- Potential impact
- Suggested fix (if any)

We will acknowledge your report within 48 hours and aim to provide a fix within 7 days for critical issues.

## Security Practices

- All secrets are stored in environment variables, never committed to source
- Authentication tokens are short-lived and rotated
- Database connections use TLS encryption
- Input validation on all API endpoints
- Regular dependency audits via `npm audit`
