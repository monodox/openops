# AGENTS.md

## Project Overview

OpenOps is an AI-native business operations service built with Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, shadcn/ui patterns, and Lucide React icons. The AI layer is powered by Google Gemini and data is stored in MongoDB Atlas.

The app replaces fragmented back-office functions — finance, compliance, people ops, and document intelligence — with a single intelligent service for startups and small businesses.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS with CSS variables for theming
- **UI Components:** Custom shadcn/ui-style components in `src/components/ui/`
- **Icons:** Lucide React
- **Font:** Google Sans
- **Database:** MongoDB Atlas
- **AI:** Google Gemini

## Project Structure

```
src/
├── app/                    # Next.js App Router pages and layouts
│   ├── auth/               # Authentication (login, signup, forgot, reset)
│   ├── dashboard/          # Main dashboard
│   ├── documents/          # Document management
│   ├── help/               # Help page
│   ├── inbox/              # Unified event inbox
│   ├── legal/              # Legal pages (terms, privacy, cookies)
│   ├── reports/            # Reports and analytics
│   ├── settings/           # Settings with 12 sub-pages
│   └── tasks/              # Task management (kanban/list)
├── components/
│   ├── app/                # Public-facing layout (header, footer, home sections)
│   ├── console/            # Authenticated console components
│   │   ├── dashboard/      # Dashboard widgets
│   │   ├── documents/      # Document view components
│   │   ├── inbox/          # Inbox view components
│   │   ├── reports/        # Reports view components
│   │   ├── settings/       # Settings page components (one folder per page)
│   │   └── tasks/          # Tasks view components
│   ├── shared/             # Shared components (theme toggle, cookie banner)
│   └── ui/                 # Primitive UI components (button, card, input, etc.)
└── lib/                    # Utilities (cn helper)
```

## Build and Test Commands

```bash
npm install          # Install dependencies
npm run dev          # Start development server (localhost:3000)
npm run build        # Production build
npm run start        # Start production server
npm run lint         # Run ESLint
```

## Code Style Guidelines

- Use TypeScript for all files — no plain `.js` or `.jsx`
- Use `"use client"` directive only when the component uses hooks, state, or browser APIs
- Use the `cn()` utility from `@/lib/utils` for conditional class merging
- Use path alias `@/` which maps to `src/`
- Components are named with PascalCase, files with kebab-case
- Exports are named exports (not default) for components; pages use default exports
- Tailwind classes follow the order: layout → sizing → spacing → typography → colors → effects
- No inline styles — use Tailwind utilities or CSS variables
- Use Lucide React for all icons

## Component Conventions

- **UI primitives** (`src/components/ui/`): Reusable, unstyled-ish components following shadcn/ui patterns. Use `forwardRef`, accept `className` prop, merge with `cn()`.
- **App components** (`src/components/app/`): Public marketing/landing page components.
- **Console components** (`src/components/console/`): Authenticated app components. Each page has its own folder.
- **Shared components** (`src/components/shared/`): Cross-cutting concerns (theme, cookies).

## Theming

- Colors are defined as HSL CSS variables in `src/app/globals.css`
- Light mode is the default; dark mode activates via `.dark` class on `<html>`
- Primary color is `#6D28D9` (purple, HSL 263 70% 50%)
- Always use semantic color tokens (`bg-background`, `text-foreground`, `text-muted-foreground`, etc.)

## Security Considerations

- Never commit `.env.local` — it's in `.gitignore`
- API keys and secrets go in environment variables only
- Use parameterized queries for all database operations
- Validate and sanitize all user input on the server
- Auth tokens should be short-lived and stored in httpOnly cookies
- All API routes must verify authentication before processing

## Commit Message Format

```
type: short description

type is one of: feat, fix, docs, refactor, style, test, chore
```

Examples:
```
feat: add invoice reconciliation module
fix: resolve date parsing in reports
docs: update API documentation
refactor: extract sidebar into shared component
```

## Pull Request Guidelines

- Branch from `main`, prefix branch with `feat/`, `fix/`, or `docs/`
- Keep PRs focused — one feature or fix per PR
- Include a clear description of what changed and why
- Ensure `npm run build` passes before opening
- Update relevant documentation if behavior changes

## Deployment

- Production builds via `npm run build`
- Deployed as a Node.js application
- Environment variables must be set in the deployment platform
- MongoDB Atlas connection string required at runtime
- Gemini API key required for AI features

## Important Notes

- The settings section has 12 sub-pages, each with its own component folder under `src/components/console/settings/`
- The console layout uses a collapsible sidebar — state is managed in `console-layout.tsx`
- The cookie banner uses localStorage for consent caching
- Font is loaded via CSS `@import` in `globals.css`
- No mock data in pages — components show empty states only
