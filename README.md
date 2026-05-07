# OpenOps

AI-native business operations service that replaces the fragmented back-office.

## Overview

OpenOps is an AI-native business operations service that replaces the fragmented back-office — no accounting firms, no compliance consultants, no HR administrators. Powered by Gemini and built on MongoDB Atlas, OpenOps ingests every business event, reasons across your operations, takes action, and keeps you in control.

From finance reconciliation to compliance monitoring, people management to document intelligence, OpenOps runs the work that used to require a room full of specialists — delivering it as a single, always-on intelligent service for startups and small businesses that need to move fast without breaking things.

## Features

- **Finance & Reconciliation** — Automated bookkeeping, invoice matching, and cash flow tracking
- **Compliance Monitoring** — Real-time regulatory checks and audit trail generation
- **People Operations** — Onboarding, leave management, and payroll coordination
- **Document Intelligence** — Extract, classify, and act on business documents
- **Unified Inbox** — All business events in one place with AI-powered triage
- **Reports & Analytics** — Operational dashboards with actionable insights

## Tech Stack

- **Frontend:** Next.js 14, React 18, Tailwind CSS, shadcn/ui, Lucide Icons
- **AI:** Google Gemini
- **Database:** MongoDB Atlas
- **Language:** TypeScript
- **Font:** Google Sans

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- MongoDB Atlas account
- Google Gemini API key

### Installation

```bash
git clone https://github.com/monodox/openops.git
cd openops
npm install
```

### Environment Setup

```bash
cp .env.example .env.local
```

Fill in your environment variables in `.env.local`.

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
openops/
├── public/
│   └── icons/
│       ├── favicon.png
│       ├── icon-dark.png
│       └── icon-light.png
├── src/
│   ├── app/
│   │   ├── auth/
│   │   │   ├── forgot/page.tsx
│   │   │   ├── login/page.tsx
│   │   │   ├── reset/page.tsx
│   │   │   ├── signup/page.tsx
│   │   │   └── layout.tsx
│   │   ├── dashboard/page.tsx
│   │   ├── documents/page.tsx
│   │   ├── help/page.tsx
│   │   ├── inbox/page.tsx
│   │   ├── legal/
│   │   │   ├── cookies/page.tsx
│   │   │   ├── privacy/page.tsx
│   │   │   ├── terms/page.tsx
│   │   │   └── layout.tsx
│   │   ├── reports/page.tsx
│   │   ├── settings/
│   │   │   ├── api/page.tsx
│   │   │   ├── audit/page.tsx
│   │   │   ├── billing/page.tsx
│   │   │   ├── data/page.tsx
│   │   │   ├── general/page.tsx
│   │   │   ├── integrations/page.tsx
│   │   │   ├── notifications/page.tsx
│   │   │   ├── preference/page.tsx
│   │   │   ├── profile/page.tsx
│   │   │   ├── security/page.tsx
│   │   │   ├── team/page.tsx
│   │   │   ├── workspace/page.tsx
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── tasks/page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── app/
│   │   │   ├── home/
│   │   │   │   ├── cta.tsx
│   │   │   │   ├── faqs.tsx
│   │   │   │   ├── features.tsx
│   │   │   │   └── hero.tsx
│   │   │   ├── app-footer.tsx
│   │   │   ├── app-header.tsx
│   │   │   └── app-layout.tsx
│   │   ├── console/
│   │   │   ├── dashboard/
│   │   │   │   ├── activity-feed.tsx
│   │   │   │   ├── dashboard-bottom.tsx
│   │   │   │   ├── dashboard-stats.tsx
│   │   │   │   └── ops-health.tsx
│   │   │   ├── documents/
│   │   │   │   └── documents-view.tsx
│   │   │   ├── inbox/
│   │   │   │   └── inbox-view.tsx
│   │   │   ├── reports/
│   │   │   │   └── reports-view.tsx
│   │   │   ├── settings/
│   │   │   │   ├── api/api-settings.tsx
│   │   │   │   ├── audit/audit-settings.tsx
│   │   │   │   ├── billing/billing-settings.tsx
│   │   │   │   ├── data/data-settings.tsx
│   │   │   │   ├── general/general-settings.tsx
│   │   │   │   ├── integrations/integrations-settings.tsx
│   │   │   │   ├── notifications/notifications-settings.tsx
│   │   │   │   ├── preference/preference-settings.tsx
│   │   │   │   ├── profile/profile-settings.tsx
│   │   │   │   ├── security/security-settings.tsx
│   │   │   │   ├── team/team-settings.tsx
│   │   │   │   ├── workspace/workspace-settings.tsx
│   │   │   │   └── settings-sidebar.tsx
│   │   │   ├── tasks/
│   │   │   │   └── tasks-view.tsx
│   │   │   ├── console-header.tsx
│   │   │   ├── console-layout.tsx
│   │   │   ├── console-sidebar.tsx
│   │   │   └── sidebar-profile.tsx
│   │   ├── shared/
│   │   │   ├── cookie-banner.tsx
│   │   │   └── theme-toggle.tsx
│   │   └── ui/
│   │       ├── accordion.tsx
│   │       ├── alert.tsx
│   │       ├── avatar.tsx
│   │       ├── badge.tsx
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── checkbox.tsx
│   │       ├── dialog.tsx
│   │       ├── dropdown-menu.tsx
│   │       ├── input.tsx
│   │       ├── label.tsx
│   │       ├── password-input.tsx
│   │       ├── separator.tsx
│   │       ├── skeleton.tsx
│   │       ├── tabs.tsx
│   │       ├── textarea.tsx
│   │       └── tooltip.tsx
│   └── lib/
│       └── utils.ts
├── .env.example
├── .env.local
├── .gitignore
├── AGENTS.md
├── CHANGELOG.md
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── LICENSE
├── next.config.js
├── package.json
├── postcss.config.js
├── README.md
├── ROADMAP.md
├── SECURITY.md
├── tailwind.config.ts
└── tsconfig.json
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.

## Security

See [SECURITY.md](SECURITY.md) for reporting vulnerabilities.
