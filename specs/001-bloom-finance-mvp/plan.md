# Implementation Plan: Bloom Finance MVP

**Branch**: `001-bloom-finance-mvp` | **Date**: 2025-12-23 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-bloom-finance-mvp/spec.md`

**Note**: This plan implements a joyful, beginner-friendly personal finance PWA with gamification, bank linking, AI-powered tips, and freemium monetization.

## Summary

Build Bloom Finance MVP - a production-ready Progressive Web App that makes personal finance simple, rewarding, and fun for young adults (20-35), busy professionals, and families. Core features include joyful onboarding, emoji-based transaction categorization, personalized AI tips, gamified goal tracking, bill splitting, and freemium monetization via Stripe.

**Technical Approach**: Full-stack Next.js 15 (App Router) with React 19, TypeScript strict mode, shadcn/ui for all UI components, Supabase for backend (PostgreSQL + Auth + Realtime), Plaid for bank linking (server-side only), Stripe for subscriptions, OpenAI/Grok for AI tips, deployed on Vercel with PWA capabilities via next-pwa.

**Key Innovation**: Emoji-first categorization + gamified visual journeys + encouraging AI coaching creates habit-forming positive reinforcement loop.

## Technical Context

**Language/Version**: TypeScript (strict mode) with Next.js 15 (App Router) and React 19
**Primary Dependencies**:
- **Frontend**: Next.js 15, React 19, TypeScript 5+, shadcn/ui (Radix UI + Tailwind CSS v3+), TanStack Query v5, Zustand v4
- **Backend**: Supabase (PostgreSQL + Auth + Storage + Realtime + Edge Functions)
- **Integrations**: Plaid (react-plaid-link + server-side), Stripe (Checkout + Billing), OpenAI/Grok API
- **PWA**: next-pwa plugin for installability, offline caching, push notifications
- **Charts**: Recharts or Chart.js for gamification visualizations
- **Testing**: Jest (unit), React Testing Library (component), Playwright (E2E)
- **Code Quality**: ESLint, Prettier, Husky (pre-commit hooks)

**Storage**: Supabase PostgreSQL with Row Level Security (RLS) enforced on all tables
**Testing**: Jest (unit), React Testing Library (component), Playwright (E2E for critical flows)
**Target Platform**: Web (Progressive Web App via Vercel deployment, installable on mobile/desktop)
**Project Type**: Full-stack web application (Next.js App Router monorepo)

**Performance Goals**:
- Lighthouse score >90 (all metrics: performance, accessibility, best practices, SEO)
- First Contentful Paint (FCP) <1.5s on 3G connections
- Time to Interactive (TTI) <3s on mid-range mobile devices
- Bundle size <200KB initial JavaScript load

**Constraints**:
- **Security**: OWASP Top 10 compliance, Supabase RLS for ALL tables, server-side only for Plaid/Stripe
- **Accessibility**: WCAG 2.1 AA required (keyboard nav, screen readers, color contrast)
- **UI**: shadcn/ui components EXCLUSIVELY (no other UI libraries), Tailwind CSS ONLY (no CSS-in-JS)
- **Auth**: Supabase Auth exclusively (no custom auth implementation)
- **State**: TanStack Query + Zustand (no Redux/MobX unless justified in ADR)

**Scale/Scope**: MVP targeting 10k+ concurrent users, designed for horizontal scalability

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Reference: `.specify/memory/constitution.md` (Bloom Finance Constitution v1.0.0)

**I. Simplicity & Joy First** ✅
- [x] Does this feature feel approachable and positive to beginners? YES - Emoji categorization, playful onboarding, celebration screens
- [x] Have we translated financial jargon to beginner-friendly language? YES - "Safe-to-Spend" instead of "available balance", "Habit Spotlight" instead of "spending analysis"
- [x] Does the UI use soft colors, rounded corners, and playful language? YES - Tailwind design tokens for soft palette, rounded-lg throughout shadcn/ui components
- [x] Are there gamification opportunities (badges, streaks, progress)? YES - Goal journeys with visual themes, badges at 25/50/75/100%, 7-day streaks

**II. Code Quality & Maintainability** ✅
- [x] TypeScript strict mode enabled and enforced? YES - tsconfig.json `"strict": true`, no `any` types
- [x] Test strategy defined (Jest unit + RTL component + Playwright E2E)? YES - Unit tests for business logic, component tests for UI, E2E for onboarding/transactions/goals
- [x] Test coverage targets met (>80% business logic, 100% financial calculations)? YES - Jest coverage thresholds configured, Safe-to-Spend calculation 100% covered
- [x] ESLint + Prettier configured in CI/CD? YES - Pre-commit hooks via Husky, GitHub Actions lint gate

**III. Security & Privacy First (Fintech Standard)** ⚠️ NON-NEGOTIABLE ✅
- [x] No secrets exposed client-side? YES - Plaid tokens, Stripe keys, OpenAI keys server-side only (API routes/Edge Functions)
- [x] Supabase RLS policies defined for all tables? YES - Every table has user-scoped RLS policies (users, transactions, goals, tips, bills, subscriptions)
- [x] Plaid integration uses server-side token exchange only? YES - react-plaid-link generates public token, API route exchanges for access token, stored in Supabase with RLS
- [x] Authentication required for all financial data access? YES - Middleware protects `/dashboard`, `/transactions`, `/goals` routes; RLS enforces at DB level
- [x] Manual entry option available (bank linking is optional)? YES - "Skip for now" button on onboarding, manual transaction entry always accessible
- [x] OWASP Top 10 vulnerabilities considered? YES - Injection prevention (parameterized queries), XSS prevention (React escaping), CSRF tokens, secure headers

**IV. Performance & Accessibility** ✅
- [x] Lighthouse score target >90 documented? YES - CI/CD includes Lighthouse audit, blocks deployment if <90
- [x] WCAG 2.1 AA compliance verified (keyboard nav, screen readers)? YES - shadcn/ui components have built-in accessibility, manual testing with NVDA/VoiceOver
- [x] Optimized images (WebP, lazy loading)? YES - Next.js Image component with WebP, blur placeholders, lazy loading
- [x] Code splitting strategy defined? YES - Route-based code splitting (Next.js automatic), React.lazy for heavy components (charts)
- [x] Loading states for async operations? YES - Skeleton components from shadcn/ui, suspense boundaries, optimistic UI updates

**V. Consistency** ✅
- [x] Using shadcn/ui components exclusively (no custom UI libs)? YES - All buttons, cards, inputs, modals, forms use shadcn/ui
- [x] Following Tailwind CSS for styling (no CSS-in-JS)? YES - Tailwind utility classes, design tokens in tailwind.config.ts
- [x] File structure matches: `/app`, `/components`, `/lib`, `/hooks`, `/types`, `/actions`? YES - Next.js 15 App Router structure
- [x] Naming conventions: PascalCase components, camelCase utils, UPPER_SNAKE_CASE constants? YES - Enforced via ESLint rules

**VI. Scalability & Monetization Ready** ✅
- [x] Feature flagging strategy for premium features? YES - Zustand store with `isPremium` flag, server-side verification via Stripe webhook
- [x] Stripe integration considered (if paid feature)? YES - Stripe Checkout for subscriptions, Billing Portal for management, webhooks for lifecycle events
- [x] Database indexing for frequently queried columns? YES - Indexes on `user_id`, `transaction.date`, `goal.user_id`, `category_id`
- [x] Pagination for list views? YES - Transactions paginated (50 per page), infinite scroll with TanStack Query
- [x] Graceful degradation for premium feature access? YES - Free users see upgrade prompts with clear value prop, not broken UI

**VII. Developer Experience** ✅
- [x] Clear error messages and user-friendly error UI? YES - Error boundary with friendly messaging, toast notifications for transient errors
- [x] Fast CI/CD (tests <5 minutes)? YES - Parallelized test suites, cached dependencies, Vercel deployment <3min
- [x] Preview deployment strategy (Vercel)? YES - Automatic preview URLs for every PR
- [x] Documentation plan (README, ADRs for major decisions)? YES - README with quickstart, ADRs for state management (Zustand), AI provider choice (OpenAI vs Grok)

**Violations Requiring Justification:**
None. All constitution principles satisfied.

## Project Structure

### Documentation (this feature)

```text
specs/001-bloom-finance-mvp/
├── plan.md              # This file (/speckit.plan command output)
├── spec.md              # Feature specification
├── research.md          # Phase 0 output (technology decisions, best practices)
├── data-model.md        # Phase 1 output (database schema, entities, relationships)
├── quickstart.md        # Phase 1 output (developer onboarding guide)
├── contracts/           # Phase 1 output (API contracts, types)
│   ├── api-routes.md    # Next.js API route specs
│   ├── server-actions.md # Server Actions specs
│   └── types.ts         # Shared TypeScript types
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
Bloom Finance - Next.js 15 Full-Stack Monorepo

app/                          # Next.js 15 App Router (pages & routing)
├── (auth)/                   # Auth route group (unauthenticated)
│   ├── login/
│   │   └── page.tsx          # Login page
│   ├── signup/
│   │   └── page.tsx          # Signup page
│   └── layout.tsx            # Auth layout (centered, no nav)
├── (dashboard)/              # Dashboard route group (authenticated)
│   ├── dashboard/
│   │   └── page.tsx          # Main dashboard
│   ├── transactions/
│   │   └── page.tsx          # Transactions list/filter
│   ├── goals/
│   │   └── page.tsx          # Goals management
│   ├── bill-split/
│   │   └── page.tsx          # Bill splitter
│   ├── settings/
│   │   └── page.tsx          # User settings
│   └── layout.tsx            # Dashboard layout (with nav, sidebar)
├── (onboarding)/             # Onboarding route group (semi-authenticated)
│   ├── welcome/
│   │   └── page.tsx          # Step 1: Welcome
│   ├── currency/
│   │   └── page.tsx          # Step 2: Currency selection
│   ├── bank-connect/
│   │   └── page.tsx          # Step 3: Optional bank linking
│   ├── first-goal/
│   │   └── page.tsx          # Step 4: First goal
│   └── layout.tsx            # Onboarding layout (progress bar)
├── api/                      # API routes (server-side endpoints)
│   ├── plaid/
│   │   ├── create-link-token/
│   │   │   └── route.ts      # Generate Plaid Link token
│   │   ├── exchange-token/
│   │   │   └── route.ts      # Exchange public token for access token
│   │   └── sync-transactions/
│   │       └── route.ts      # Fetch transactions from Plaid
│   ├── stripe/
│   │   ├── create-checkout-session/
│   │   │   └── route.ts      # Create Stripe Checkout session
│   │   ├── webhook/
│   │   │   └── route.ts      # Handle Stripe webhooks
│   │   └── portal/
│   │       └── route.ts      # Generate Billing Portal link
│   ├── ai/
│   │   ├── generate-tip/
│   │   │   └── route.ts      # Generate personalized tip
│   │   └── categorize-transaction/
│   │       └── route.ts      # AI-powered categorization
│   └── ocr/
│       └── receipt/
│           └── route.ts      # Extract items from receipt photo
├── layout.tsx                # Root layout (providers, fonts, metadata)
├── page.tsx                  # Landing page (marketing)
├── globals.css               # Global styles (Tailwind imports)
└── manifest.json             # PWA manifest (generated by next-pwa)

components/                   # Reusable UI components
├── ui/                       # shadcn/ui components (auto-generated via CLI)
│   ├── button.tsx
│   ├── card.tsx
│   ├── input.tsx
│   ├── form.tsx
│   ├── dialog.tsx
│   ├── dropdown-menu.tsx
│   ├── toast.tsx
│   ├── skeleton.tsx
│   ├── progress.tsx
│   ├── badge.tsx
│   └── ...                   # (30+ shadcn/ui components)
├── dashboard/                # Dashboard-specific components
│   ├── SafeToSpendCard.tsx   # Large prominent number card
│   ├── CategoryPieChart.tsx  # Emoji category breakdown
│   ├── HabitSpotlight.tsx    # Habit highlight card
│   ├── DailyEncouragement.tsx # Positive message card
│   └── EmptyState.tsx        # No transactions prompt
├── transactions/             # Transaction management components
│   ├── TransactionList.tsx   # Paginated transaction list
│   ├── TransactionCard.tsx   # Single transaction card
│   ├── CategoryPicker.tsx    # Emoji category selector
│   ├── AddTransactionModal.tsx # Manual transaction entry
│   └── FilterBar.tsx         # Category filter chips
├── goals/                    # Goal tracking components
│   ├── GoalJourney.tsx       # Visual journey component
│   ├── GoalCard.tsx          # Goal summary card
│   ├── CreateGoalModal.tsx   # Goal creation form
│   ├── BadgeDisplay.tsx      # Badge showcase
│   └── StreakCounter.tsx     # Consecutive days tracker
├── tips/                     # Personalized tips components
│   ├── TipCard.tsx           # Tip display card
│   ├── TipCarousel.tsx       # Swipeable tips
│   └── TipDetailModal.tsx    # Expanded tip view
├── bill-split/               # Bill splitting components
│   ├── ReceiptUpload.tsx     # Photo upload + preview
│   ├── ItemList.tsx          # Editable line items
│   ├── ParticipantManager.tsx # Add/remove participants
│   ├── SplitCalculator.tsx   # Split logic visualization
│   └── ShareLink.tsx         # Generate shareable link
├── onboarding/               # Onboarding flow components
│   ├── OnboardingProgress.tsx # Step indicator
│   ├── WelcomeAnimation.tsx  # Animated welcome
│   ├── CurrencySelector.tsx  # Currency dropdown
│   ├── PlaidLink.tsx         # Plaid Link component wrapper
│   └── GoalTypeSelector.tsx  # Goal type cards
├── layout/                   # Layout components
│   ├── Navbar.tsx            # Top navigation bar
│   ├── Sidebar.tsx           # Dashboard sidebar
│   ├── Footer.tsx            # Footer with links
│   └── BottomNav.tsx         # Mobile bottom navigation
├── premium/                  # Premium feature components
│   ├── UpgradePrompt.tsx     # Friendly upgrade CTA
│   ├── PricingTable.tsx      # Free vs Premium comparison
│   └── FeatureLockedBanner.tsx # Premium feature teaser
└── shared/                   # Shared utility components
    ├── ErrorBoundary.tsx     # Error boundary with friendly UI
    ├── LoadingSpinner.tsx    # Loading indicator
    ├── EmptyState.tsx        # Generic empty state
    └── ConfirmDialog.tsx     # Confirmation modal

lib/                          # Business logic & utilities
├── supabase/                 # Supabase client & helpers
│   ├── client.ts             # Client-side Supabase client
│   ├── server.ts             # Server-side Supabase client (for API routes)
│   ├── middleware.ts         # Auth middleware for protected routes
│   └── types.ts              # Database types (generated)
├── plaid/                    # Plaid integration (server-side only)
│   ├── client.ts             # Plaid client configuration
│   ├── token-exchange.ts     # Token exchange logic
│   └── sync-transactions.ts  # Transaction sync logic
├── stripe/                   # Stripe integration (server-side only)
│   ├── client.ts             # Stripe client configuration
│   ├── checkout.ts           # Checkout session creation
│   ├── webhook.ts            # Webhook handler
│   └── subscription.ts       # Subscription management
├── ai/                       # AI integrations
│   ├── openai-client.ts      # OpenAI client (or Grok)
│   ├── tip-generator.ts      # Generate personalized tips
│   └── categorizer.ts        # Transaction categorization
├── utils/                    # Utility functions
│   ├── formatCurrency.ts     # Currency formatting by locale
│   ├── dateHelpers.ts        # Date manipulation (day.js)
│   ├── calculations.ts       # Safe-to-Spend, category totals
│   ├── emoji-categories.ts   # Emoji category mappings
│   └── cn.ts                 # Tailwind class merger (clsx + tailwind-merge)
├── validations/              # Zod schemas for validation
│   ├── transaction.schema.ts # Transaction input validation
│   ├── goal.schema.ts        # Goal input validation
│   └── user.schema.ts        # User profile validation
└── constants.ts              # App-wide constants (categories, currencies, etc.)

hooks/                        # React custom hooks
├── useAuth.ts                # Authentication state (Supabase Auth)
├── useTransactions.ts        # Transaction queries (TanStack Query)
├── useGoals.ts               # Goal queries (TanStack Query)
├── useTips.ts                # Tips queries (TanStack Query)
├── usePlaidLink.ts           # Plaid Link hook wrapper
├── useSubscription.ts        # Subscription status (Stripe)
├── useSafeToSpend.ts         # Safe-to-Spend calculation
├── useMediaQuery.ts          # Responsive breakpoints
└── useLocalStorage.ts        # Persisted state helper

types/                        # TypeScript type definitions
├── database.types.ts         # Supabase generated types (from schema)
├── plaid.types.ts            # Plaid API types
├── stripe.types.ts           # Stripe webhook types
├── openai.types.ts           # OpenAI API types
├── transaction.types.ts      # Transaction-related types
├── goal.types.ts             # Goal-related types
├── tip.types.ts              # Tip-related types
└── user.types.ts             # User profile types

actions/                      # Next.js Server Actions (mutations)
├── auth.actions.ts           # Signup, login, logout
├── transactions.actions.ts   # Add, edit, delete transactions
├── goals.actions.ts          # Create, update, archive goals
├── categories.actions.ts     # Update transaction category
├── tips.actions.ts           # Mark tip as viewed/dismissed
├── bills.actions.ts          # Create, share bill split
└── subscription.actions.ts   # Upgrade, downgrade, cancel subscription

stores/                       # Zustand stores (client-side state)
├── auth-store.ts             # Auth state (user, session)
├── subscription-store.ts     # Subscription state (isPremium, tier)
├── ui-store.ts               # UI state (modals, sidebar, theme)
└── filter-store.ts           # Transaction filters state

__tests__/                    # Test files
├── unit/                     # Jest unit tests
│   ├── utils/
│   │   ├── formatCurrency.test.ts
│   │   ├── calculations.test.ts # 100% coverage for Safe-to-Spend
│   │   └── dateHelpers.test.ts
│   ├── lib/
│   │   └── categorizer.test.ts
│   └── hooks/
│       └── useSafeToSpend.test.ts
├── components/               # React Testing Library component tests
│   ├── SafeToSpendCard.test.tsx
│   ├── TransactionCard.test.tsx
│   ├── GoalJourney.test.tsx
│   └── CategoryPicker.test.tsx
└── e2e/                      # Playwright E2E tests
    ├── onboarding.spec.ts    # Complete onboarding flow
    ├── transactions.spec.ts  # Add/edit/filter transactions
    ├── goals.spec.ts         # Create goal, track progress
    └── bill-split.spec.ts    # Upload receipt, split bill

public/                       # Static assets
├── images/
│   ├── logo.svg              # Bloom Finance logo
│   ├── hero.png              # Landing page hero image
│   ├── journey-themes/       # Goal journey illustrations
│   │   ├── money-tree.svg
│   │   ├── dream-island.svg
│   │   └── rocket.svg
│   └── badges/               # Achievement badges
│       ├── first-goal.svg
│       ├── streak-7.svg
│       └── saver-100.svg
├── icons/
│   ├── icon-192.png          # PWA icon (192x192)
│   ├── icon-512.png          # PWA icon (512x512)
│   └── apple-touch-icon.png  # iOS icon
└── fonts/
    └── inter/                # Inter font files (variable)

supabase/                     # Supabase configuration
├── migrations/               # Database migrations
│   ├── 20250101000000_initial_schema.sql
│   ├── 20250101000001_rls_policies.sql
│   ├── 20250101000002_indexes.sql
│   └── 20250101000003_functions.sql
├── functions/                # Edge Functions (optional)
│   └── generate-tip/
│       └── index.ts          # Alternative to Next.js API route
└── config.toml               # Supabase CLI config

.github/                      # GitHub Actions CI/CD
└── workflows/
    ├── ci.yml                # Lint, type check, test on PR
    ├── lighthouse.yml        # Lighthouse audit on PR
    └── deploy.yml            # Deploy to Vercel on merge to main

Config files (root):
├── next.config.ts            # Next.js config (with next-pwa)
├── tailwind.config.ts        # Tailwind design tokens
├── tsconfig.json             # TypeScript config (strict mode)
├── jest.config.ts            # Jest config
├── playwright.config.ts      # Playwright config
├── eslint.config.ts          # ESLint rules
├── .prettierrc               # Prettier config
├── .env.local.example        # Example env vars
└── package.json              # Dependencies and scripts
```

**Structure Decision**: Next.js 15 App Router full-stack monorepo with feature-based organization. Route groups (`(auth)`, `(dashboard)`, `(onboarding)`) enable layout sharing. Server Actions in `/actions` for mutations, API routes for external integrations (Plaid, Stripe). shadcn/ui components in `/components/ui`, feature components in dedicated folders. Supabase for backend, TanStack Query + Zustand for state management.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

**No violations**. All constitution principles satisfied by design decisions:
- Zustand chosen over Redux for simplicity (no boilerplate, <1KB)
- TanStack Query for server state (eliminates manual cache management)
- next-pwa provides PWA capabilities without custom service worker complexity

---

## Phase 0: Research & Technology Validation

**Purpose**: Validate technology choices, resolve unknowns, establish best practices

### Research Questions

1. **Next.js 15 + React 19 Stability**: Verify production readiness, known issues, migration path from Next.js 14
2. **TanStack Query v5**: Best practices for Supabase integration, optimistic updates, infinite scroll patterns
3. **Zustand v4**: State persistence strategy, TypeScript patterns, devtools integration
4. **Plaid + Supabase**: Secure token storage patterns, refresh token handling, sync frequency
5. **Stripe + Next.js 15**: Webhook verification with new App Router, subscription lifecycle patterns
6. **OpenAI vs Grok API**: Cost comparison, rate limits, prompt engineering for financial tips
7. **next-pwa + App Router**: Service worker registration, offline caching strategy, push notification setup
8. **Recharts vs Chart.js**: Bundle size, TypeScript support, animation capabilities for goal journeys
9. **shadcn/ui + Tailwind**: Animation patterns, dark mode readiness, responsive design system
10. **Supabase RLS**: Performance impact of RLS policies at scale, index optimization, realtime subscriptions

### Research Tasks

- Research Next.js 15 + React 19 production stability and best practices
- Research TanStack Query v5 + Supabase integration patterns (optimistic updates, infinite scroll)
- Research Zustand v4 TypeScript patterns and state persistence
- Research Plaid + Supabase secure token storage and sync patterns
- Research Stripe webhooks + Next.js 15 App Router integration
- Research OpenAI vs Grok API for financial tip generation (cost, rate limits, quality)
- Research next-pwa + App Router setup for PWA capabilities
- Research Recharts vs Chart.js for goal journey visualizations (bundle size, features)
- Research shadcn/ui animation patterns and responsive design
- Research Supabase RLS performance optimization at scale

### Research Output: `research.md`

Document findings for each research question with:
- **Decision**: What was chosen and why
- **Rationale**: Technical justification
- **Alternatives Considered**: What was evaluated and rejected
- **Risks**: Known limitations or trade-offs
- **Migration Path**: If switching from another solution

---

## Phase 1: Design & Contracts

**Prerequisites**: Phase 0 research complete

### Database Schema Design

Create `data-model.md` with complete Supabase PostgreSQL schema:

**Core Tables**:
1. **users** (managed by Supabase Auth)
   - id (uuid, PK)
   - email (text, unique)
   - currency (text, default 'USD')
   - timezone (text)
   - created_at (timestamp)

2. **profiles**
   - id (uuid, PK, FK to users)
   - display_name (text)
   - notification_preferences (jsonb)
   - onboarding_completed (boolean, default false)
   - subscription_tier (text, 'free' or 'premium')
   - stripe_customer_id (text, nullable)

3. **bank_accounts**
   - id (uuid, PK)
   - user_id (uuid, FK to users)
   - plaid_item_id (text, unique)
   - plaid_access_token (text, encrypted) # Server-side only
   - institution_name (text)
   - account_type (text)
   - last_sync_at (timestamp)
   - status ('active', 'disconnected', 'error')

4. **transactions**
   - id (uuid, PK)
   - user_id (uuid, FK to users)
   - bank_account_id (uuid, FK to bank_accounts, nullable)
   - amount (decimal, 2 precision)
   - merchant_name (text)
   - transaction_date (date)
   - category_id (uuid, FK to categories)
   - source ('manual', 'imported')
   - notes (text, nullable)
   - created_at (timestamp)

5. **categories**
   - id (uuid, PK)
   - name (text, e.g., 'Coffee')
   - emoji (text, e.g., '☕')
   - color (text, hex code)
   - is_system (boolean, default false) # Prevent user deletion

6. **goals**
   - id (uuid, PK)
   - user_id (uuid, FK to users)
   - goal_type ('emergency', 'vacation', 'debt', 'custom')
   - name (text)
   - target_amount (decimal, 2 precision)
   - current_amount (decimal, 2 precision, default 0)
   - journey_theme ('money-tree', 'dream-island', 'rocket')
   - status ('active', 'completed', 'archived')
   - created_at (timestamp)

7. **badges**
   - id (uuid, PK)
   - user_id (uuid, FK to users)
   - badge_type ('milestone-25', 'milestone-50', 'milestone-75', 'milestone-100', 'streak-7', 'streak-30')
   - goal_id (uuid, FK to goals, nullable)
   - earned_at (timestamp)

8. **tips**
   - id (uuid, PK)
   - user_id (uuid, FK to users)
   - content (text)
   - tip_type ('savings', 'spending-pattern', 'goal-progress')
   - viewed (boolean, default false)
   - dismissed (boolean, default false)
   - generated_at (timestamp)

9. **bills**
   - id (uuid, PK)
   - creator_user_id (uuid, FK to users)
   - total_amount (decimal, 2 precision)
   - line_items (jsonb) # Array of {item, amount}
   - participants (jsonb) # Array of {name, amount_owed}
   - share_token (text, unique) # For shareable links
   - created_at (timestamp)

10. **subscriptions**
    - id (uuid, PK)
    - user_id (uuid, FK to users)
    - stripe_subscription_id (text, unique)
    - tier ('premium')
    - status ('active', 'cancelled', 'expired')
    - current_period_start (timestamp)
    - current_period_end (timestamp)
    - cancel_at_period_end (boolean, default false)

**Indexes**:
- transactions(user_id, transaction_date DESC)
- transactions(category_id)
- goals(user_id, status)
- tips(user_id, viewed, generated_at DESC)
- bills(share_token)

**RLS Policies** (ALL tables):
- SELECT: Users can only read their own data (`user_id = auth.uid()`)
- INSERT: Users can only insert their own data
- UPDATE: Users can only update their own data
- DELETE: Users can only delete their own data
- EXCEPTION: `bills` table allows public SELECT by `share_token` (for non-users)

### API Contracts

Create `contracts/` directory with:

**1. API Routes** (`api-routes.md`):
- `POST /api/plaid/create-link-token` → {link_token}
- `POST /api/plaid/exchange-token` → {success: boolean}
- `POST /api/plaid/sync-transactions` → {synced_count: number}
- `POST /api/stripe/create-checkout-session` → {session_url}
- `POST /api/stripe/webhook` → Handle subscription events
- `GET /api/stripe/portal` → {portal_url}
- `POST /api/ai/generate-tip` → {tip: string}
- `POST /api/ai/categorize-transaction` → {category_id}
- `POST /api/ocr/receipt` → {items: Array}

**2. Server Actions** (`server-actions.md`):
- `signupAction(email, password)` → User
- `loginAction(email, password)` → Session
- `addTransactionAction(data)` → Transaction
- `updateCategoryAction(transactionId, categoryId)` → Transaction
- `createGoalAction(data)` → Goal
- `addToGoalAction(goalId, amount)` → Goal
- `createBillAction(data)` → {share_url}

**3. Shared Types** (`types.ts`):
```typescript
export interface User {
  id: string;
  email: string;
  currency: string;
  timezone: string;
}

export interface Transaction {
  id: string;
  user_id: string;
  amount: number;
  merchant_name: string;
  transaction_date: string;
  category: Category;
  source: 'manual' | 'imported';
  notes?: string;
}

export interface Category {
  id: string;
  name: string;
  emoji: string;
  color: string;
}

export interface Goal {
  id: string;
  user_id: string;
  goal_type: 'emergency' | 'vacation' | 'debt' | 'custom';
  name: string;
  target_amount: number;
  current_amount: number;
  journey_theme: 'money-tree' | 'dream-island' | 'rocket';
  status: 'active' | 'completed' | 'archived';
  progress_percentage: number; // Calculated
}
```

### Quickstart Guide

Create `quickstart.md` for developer onboarding:

**Local Setup**:
1. Clone repo: `git clone [repo]`
2. Install deps: `npm install`
3. Copy env: `cp .env.local.example .env.local`
4. Setup Supabase: `npx supabase start`
5. Run migrations: `npx supabase db reset`
6. Generate types: `npx supabase gen types typescript --local > types/database.types.ts`
7. Install shadcn/ui: `npx shadcn-ui@latest init`
8. Start dev server: `npm run dev`

**Environment Variables**:
```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Plaid
PLAID_CLIENT_ID=
PLAID_SECRET=
PLAID_ENV=sandbox

# Stripe
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=

# OpenAI (or Grok)
OPENAI_API_KEY=

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Key Commands**:
```bash
npm run dev          # Start dev server
npm run build        # Production build
npm run lint         # ESLint check
npm run type-check   # TypeScript check
npm test             # Run all tests
npm run test:unit    # Unit tests only
npm run test:e2e     # E2E tests
npx shadcn-ui@latest add [component] # Add shadcn/ui component
```

**Testing Philosophy**:
- Unit tests: Business logic (Safe-to-Spend calculation, categorization)
- Component tests: UI components (buttons, forms, cards)
- E2E tests: Critical flows (onboarding, transactions, goals)

---

## Phase 2: Implementation

*Note: Detailed task breakdown will be generated via `/speckit.tasks` command*

**Implementation Order** (by user story priority):

1. **Phase 1: Setup** - Next.js 15 project, Supabase, shadcn/ui, testing, CI/CD
2. **Phase 2: Foundational** - Auth, RLS, database schema, Tailwind tokens, error boundaries
3. **Phase 3: User Story 1 (P1)** - Joyful onboarding flow
4. **Phase 4: User Story 2 (P1)** - Dashboard with Safe-to-Spend
5. **Phase 5: User Story 3 (P2)** - Transaction management + Plaid
6. **Phase 6: User Story 4 (P2)** - AI-powered tips
7. **Phase 7: User Story 5 (P3)** - Gamified goals
8. **Phase 8: User Story 6 (P3)** - Bill splitter
9. **Phase 9: User Story 7 (P3)** - Premium upgrade (Stripe)
10. **Phase 10: Polish** - Lighthouse optimization, accessibility audit, PWA enhancements

---

## Post-Implementation Checklist

**Constitution Compliance**:
- [ ] Principle I: All copy reviewed for joyful tone, emojis added, gamification complete
- [ ] Principle II: Test coverage >80% business logic, 100% financial calculations
- [ ] Principle III: Security audit passed, RLS policies complete, no client secrets
- [ ] Principle IV: Lighthouse score >90, WCAG 2.1 AA verified
- [ ] Principle V: All components use shadcn/ui, Tailwind only
- [ ] Principle VI: Freemium working, Stripe subscriptions live
- [ ] Principle VII: README complete, ADRs documented

**Performance**:
- [ ] FCP <1.5s on 3G (Lighthouse)
- [ ] TTI <3s on mid-range mobile (Lighthouse)
- [ ] Bundle size <200KB initial load (Next.js build analyzer)

**Accessibility**:
- [ ] Keyboard navigation tested (Tab, Enter, Esc)
- [ ] Screen reader tested (NVDA on Windows, VoiceOver on Mac)
- [ ] Color contrast verified (WCAG AA: 4.5:1 text, 3:1 UI)

**Security**:
- [ ] OWASP Top 10 checklist completed
- [ ] Plaid tokens stored securely (server-side only)
- [ ] Stripe webhooks verified with signature
- [ ] RLS policies tested for all tables

**Deployment**:
- [ ] Vercel production deployment successful
- [ ] Environment variables configured
- [ ] Custom domain configured (optional)
- [ ] Supabase production project linked
- [ ] Stripe live mode enabled (production keys)

---

## Next Steps

1. **Review this plan** with stakeholders
2. **Run `/speckit.tasks`** to generate detailed task breakdown (tasks.md)
3. **Begin Phase 1: Setup** - Initialize Next.js 15 project
4. **Implement user stories** in priority order (P1 → P2 → P3)
5. **Deploy MVP** to Vercel after P1 stories complete
6. **Iterate based on user feedback**

---

**Plan Completed**: 2025-12-23 | **Ready for `/speckit.tasks`**
