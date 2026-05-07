# Changelog

All notable changes to OpenOps will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Console page components — dashboard (stats, activity feed, ops health, bottom cards), inbox (filter pills, priority sort), tasks (kanban/list toggle), documents (folder tree, grid), reports (type cards, saved table)
- Full settings UI for all 12 sub-pages — general, profile, preference, workspace, team, billing, integrations, notifications, security, API, audit, data
- AGENTS.md for coding agent guidance

### Changed

- Updated all email references to @monodox.com domain
- Updated repo URL to https://github.com/monodox/openops

## [0.2.0]

### Added

- Console layout with collapsible sidebar (icon-only when collapsed with tooltips)
- Sidebar profile bar with popup menu (profile, settings, help, logout)
- Settings section with 12 sub-pages and dedicated settings sidebar
- Auth pages with password visibility toggle, remember me, and terms acceptance
- Cookie consent banner with localStorage caching
- Dark/light theme support with primary color #6D28D9
- Google Sans font via CSS @import
- App logo with dark/light mode variants
- Help page

## [0.1.0]

### Added

- Initial project scaffolding with Next.js 14, Tailwind CSS, and shadcn/ui
- App layout with header and footer
- Authentication pages (login, signup, forgot password, reset password)
- Legal pages (terms, privacy, cookies)
- Dashboard, inbox, tasks, documents, reports pages
- Home page with hero, features, FAQs (accordion), and CTA sections
- UI component library (button, card, input, badge, textarea, dialog, alert, label, tabs, dropdown menu, avatar, separator, tooltip, skeleton, accordion, checkbox, password-input)
