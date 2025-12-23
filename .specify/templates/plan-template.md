# Implementation Plan: [FEATURE]

**Branch**: `[###-feature-name]` | **Date**: [DATE] | **Spec**: [link]
**Input**: Feature specification from `/specs/[###-feature-name]/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

[Extract from feature spec: primary requirement + technical approach from research]

## Technical Context

**Language/Version**: TypeScript (strict mode) with Next.js 14+ (App Router)
**Primary Dependencies**:
- Frontend: Next.js 14+, React, shadcn/ui, Tailwind CSS v3+
- Backend: Supabase (PostgreSQL + Auth + Storage + Realtime)
- Payments: Stripe
- Bank Linking: Plaid (server-side only)
**Storage**: Supabase PostgreSQL with Row Level Security (RLS)
**Testing**: Jest (unit), React Testing Library (component), Playwright (E2E)
**Target Platform**: Web (Progressive Web App via Vercel deployment)
**Project Type**: Web application (Next.js full-stack)
**Performance Goals**:
- Lighthouse score >90 (all metrics)
- First Contentful Paint (FCP) <1.5s on 3G
- Time to Interactive (TTI) <3s on mid-range mobile
**Constraints**:
- Security: OWASP Top 10 compliance, Supabase RLS for all tables
- Accessibility: WCAG 2.1 AA required
- UI: shadcn/ui components only, Tailwind CSS only
- Auth: Supabase Auth exclusively (no custom auth)
**Scale/Scope**: MVP targeting individual users, designed for 10k+ users scalability

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Reference: `.specify/memory/constitution.md` (Bloom Finance Constitution v1.0.0)

**I. Simplicity & Joy First**
- [ ] Does this feature feel approachable and positive to beginners?
- [ ] Have we translated financial jargon to beginner-friendly language?
- [ ] Does the UI use soft colors, rounded corners, and playful language?
- [ ] Are there gamification opportunities (badges, streaks, progress)?

**II. Code Quality & Maintainability**
- [ ] TypeScript strict mode enabled and enforced?
- [ ] Test strategy defined (Jest unit + RTL component + Playwright E2E)?
- [ ] Test coverage targets met (>80% business logic, 100% financial calculations)?
- [ ] ESLint + Prettier configured in CI/CD?

**III. Security & Privacy First (Fintech Standard)** ⚠️ NON-NEGOTIABLE
- [ ] No secrets exposed client-side?
- [ ] Supabase RLS policies defined for all tables?
- [ ] Plaid integration uses server-side token exchange only?
- [ ] Authentication required for all financial data access?
- [ ] Manual entry option available (bank linking is optional)?
- [ ] OWASP Top 10 vulnerabilities considered?

**IV. Performance & Accessibility**
- [ ] Lighthouse score target >90 documented?
- [ ] WCAG 2.1 AA compliance verified (keyboard nav, screen readers)?
- [ ] Optimized images (WebP, lazy loading)?
- [ ] Code splitting strategy defined?
- [ ] Loading states for async operations?

**V. Consistency**
- [ ] Using shadcn/ui components exclusively (no custom UI libs)?
- [ ] Following Tailwind CSS for styling (no CSS-in-JS)?
- [ ] File structure matches: `/app`, `/components`, `/lib`, `/hooks`, `/types`, `/actions`?
- [ ] Naming conventions: PascalCase components, camelCase utils, UPPER_SNAKE_CASE constants?

**VI. Scalability & Monetization Ready**
- [ ] Feature flagging strategy for premium features?
- [ ] Stripe integration considered (if paid feature)?
- [ ] Database indexing for frequently queried columns?
- [ ] Pagination for list views?
- [ ] Graceful degradation for premium feature access?

**VII. Developer Experience**
- [ ] Clear error messages and user-friendly error UI?
- [ ] Fast CI/CD (tests <5 minutes)?
- [ ] Preview deployment strategy (Vercel)?
- [ ] Documentation plan (README, ADRs for major decisions)?

**Violations Requiring Justification:**
[Document any violations with rationale - escalate using priority order from constitution]

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
Bloom Finance - Next.js 14+ Full-Stack Structure

app/                          # Next.js App Router (pages & routing)
├── (auth)/                   # Auth route group (login, signup, etc.)
├── (dashboard)/              # Protected dashboard routes
├── api/                      # API routes (server-side endpoints)
├── layout.tsx                # Root layout
└── page.tsx                  # Home page

components/                   # Reusable UI components
├── ui/                       # shadcn/ui components (auto-generated)
│   ├── button.tsx
│   ├── card.tsx
│   ├── input.tsx
│   └── ...
└── [feature]/                # Feature-specific components
    ├── TransactionCard.tsx
    ├── BudgetProgress.tsx
    └── ...

lib/                          # Business logic & utilities
├── supabase/                 # Supabase client & helpers
│   ├── client.ts
│   ├── server.ts
│   └── middleware.ts
├── plaid/                    # Plaid integration (server-side only)
├── stripe/                   # Stripe integration
├── utils/                    # Utility functions
│   ├── formatCurrency.ts
│   ├── dateHelpers.ts
│   └── ...
└── constants.ts              # App-wide constants

hooks/                        # React custom hooks
├── useAuth.ts
├── useTransactions.ts
└── ...

types/                        # TypeScript type definitions
├── database.types.ts         # Supabase generated types
├── plaid.types.ts
└── [feature].types.ts

actions/                      # Next.js Server Actions
├── auth.actions.ts
├── transactions.actions.ts
└── ...

__tests__/                    # Test files
├── unit/                     # Jest unit tests
├── components/               # React Testing Library component tests
└── e2e/                      # Playwright E2E tests

public/                       # Static assets
├── images/
├── icons/
└── ...

supabase/                     # Supabase migrations & config
├── migrations/
└── config.toml

.specify/                     # Specify framework (feature specs & plans)
├── memory/
│   └── constitution.md
├── templates/
└── specs/
```

**Structure Decision**: Next.js 14+ App Router full-stack architecture with Supabase
backend. All components use shadcn/ui + Tailwind CSS. Server-side logic in `/actions`
and `/app/api`. Database schema managed via Supabase migrations.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
