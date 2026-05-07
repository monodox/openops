# Contributing to OpenOps

Thank you for your interest in contributing to OpenOps! This guide will help you get started.

## Getting Started

1. Fork the repository
2. Clone your fork locally
3. Create a new branch for your feature or fix
4. Make your changes
5. Submit a pull request

## Development Setup

```bash
git clone https://github.com/monodox/openops.git
cd openops
npm install
cp .env.example .env.local
npm run dev
```

## Branch Naming

- `feat/description` — New features
- `fix/description` — Bug fixes
- `docs/description` — Documentation changes
- `refactor/description` — Code refactoring

## Commit Messages

Use clear, descriptive commit messages:

```
feat: add invoice reconciliation module
fix: resolve date parsing in reports
docs: update API documentation
```

## Pull Request Guidelines

- Keep PRs focused and small
- Include a clear description of what changed and why
- Ensure all existing tests pass
- Add tests for new functionality
- Update documentation if needed

## Code Style

- Use TypeScript for all new code
- Follow existing patterns and conventions
- Use Tailwind CSS for styling
- Components go in `src/components/ui/` (primitives) or `src/components/app/` (app-specific)

## Reporting Issues

- Use GitHub Issues for bug reports and feature requests
- Include steps to reproduce for bugs
- Provide context and expected behavior

## Code of Conduct

Please read and follow our [Code of Conduct](CODE_OF_CONDUCT.md).
