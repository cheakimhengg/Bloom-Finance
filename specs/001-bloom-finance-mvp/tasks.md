# Implementation Tasks: Bloom Finance MVP

**Feature**: [spec.md](spec.md)
**Plan**: [plan.md](plan.md)
**Created**: 2025-12-23
**Branch**: `001-bloom-finance-mvp`

---

## Task Organization

Tasks are organized by **implementation phase** and **user story priority**:

- **Phase 1: Setup** - Project initialization (blocking all phases)
- **Phase 2: Foundational** - Core infrastructure (blocking all user stories)
- **Phase 3-9: User Stories** - Feature implementation in priority order (P1 → P2 → P3)
- **Phase 10: Polish** - Constitution compliance, testing, optimization

### User Story Priority Order

**P1 (Core Value - Ship First):**
- User Story 1: Joyful Onboarding Experience
- User Story 2: Clear Financial Overview Dashboard

**P2 (Enhanced Experience):**
- User Story 3: Effortless Transaction Management
- User Story 4: Personalized Encouraging Tips

**P3 (Premium Features):**
- User Story 5: Motivating Goal Journeys
- User Story 6: Fair Bill Splitting
- User Story 7: Seamless Premium Upgrade

---

## Phase 1: Setup (Shared Infrastructure)

**Blocks**: All other phases
**Estimated Tasks**: 6

- [x] T001 Create Next.js 15 project with TypeScript strict mode and App Router at `/`
- [x] T002 [P] Install and configure shadcn/ui + Tailwind CSS v3+ with design tokens
- [x] T003 [P] Configure ESLint + Prettier with Bloom Finance rules (strict TypeScript, React hooks)
- [x] T004 Setup Supabase project (create organization, enable Auth + Database + Storage + Realtime)
- [x] T005 Install testing infrastructure (Jest, React Testing Library, Playwright) with config files
- [x] T006 [P] Configure PWA with next-pwa plugin (`next.config.ts`, manifest.json, service worker)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Blocks**: All user story phases
**Estimated Tasks**: 21

### Security & Auth (Principle III - NON-NEGOTIABLE)

- [x] T007 Setup Supabase Auth with email/password provider and email verification
- [x] T008 Create server-side Supabase client at `lib/supabase/server.ts` (cookies-based)
- [x] T009 Create client-side Supabase client at `lib/supabase/client.ts` (browser-based)
- [x] T010 Implement auth middleware at `middleware.ts` (protect dashboard routes)

### Database & Schema

- [x] T011 Create Supabase migration for `profiles` table with RLS policies (`user_id = auth.uid()`)
- [x] T012 Create Supabase migration for `categories` table with default emoji categories (☕ Coffee, 🛍️ Shopping, etc.)
- [x] T013 Create Supabase migration for `bank_accounts` table with encrypted Plaid tokens + RLS
- [x] T014 Create Supabase migration for `transactions` table with indexes on user_id + date + RLS
- [x] T015 Create Supabase migration for `goals` table with journey_theme + RLS
- [x] T016 Create Supabase migration for `badges` table with badge_type + RLS
- [x] T017 Create Supabase migration for `tips` table with tip_type + RLS
- [x] T018 Create Supabase migration for `bills` table with share_token + special RLS (public by token)
- [x] T019 Create Supabase migration for `subscriptions` table with Stripe fields + RLS
- [x] T020 Generate TypeScript types from Supabase schema (`types/database.types.ts`)

### UI Foundation (Principles I + V)

- [x] T021 [P] Configure Tailwind design tokens (joyful colors, rounded corners, smooth animations) in `tailwind.config.ts`
- [x] T022 [P] Install core shadcn/ui components (Button, Card, Input, Label, Toast, Dialog, Tabs, Progress, Avatar, Badge, Separator)
- [x] T023 Create global error boundary component at `components/error-boundary.tsx` with playful error messages
- [x] T024 Create loading skeleton components at `components/ui/skeleton.tsx` (shimmer effect)

### Developer Experience (Principle VII)

- [x] T025 Setup environment variables (`.env.local.example` with Supabase, Plaid sandbox, Stripe test keys)
- [x] T026 Create GitHub Actions workflow for CI/CD (`.github/workflows/ci.yml` - lint, typecheck, test)
- [ ] T027 Configure Vercel project with preview deployments and environment variables

---

## Phase 3: User Story 1 - Joyful Onboarding (P1)

**Depends on**: Phase 2 (Foundational)
**Blocks**: User Story 2 (Dashboard needs onboarding data)
**Estimated Tasks**: 12

### US1: Account Creation

- [ ] T028 [P1] [US1] Create auth route group layout at `app/(auth)/layout.tsx` (centered card layout)
- [ ] T029 [P1] [US1] Build signup page at `app/(auth)/signup/page.tsx` with email/password form (shadcn/ui Input + Button)
- [ ] T030 [P1] [US1] Build login page at `app/(auth)/login/page.tsx` with email/password + "Forgot password?" link
- [ ] T031 [P1] [US1] Create server action at `actions/auth.actions.ts` (signUp, signIn, signOut, resetPassword)
- [ ] T032 [P1] [US1] Implement form validation with Zod schemas (email format, password strength 8+ chars)
- [ ] T033 [P1] [US1] Add email verification flow (Supabase sends magic link, user clicks, redirect to /onboarding)

### US1: Onboarding Flow

- [ ] T034 [P1] [US1] Create onboarding route group layout at `app/(onboarding)/layout.tsx` (progress stepper UI)
- [ ] T035 [P1] [US1] Build welcome page at `app/(onboarding)/welcome/page.tsx` (playful hero with "Let's start your journey!")
- [ ] T036 [P1] [US1] Build currency selection page at `app/(onboarding)/currency/page.tsx` (dropdown with flags, store in profiles)
- [ ] T037 [P1] [US1] Build bank connection page at `app/(onboarding)/bank-connect/page.tsx` (Plaid Link button + "Skip for now")
- [ ] T038 [P1] [US1] Build first goal setup page at `app/(onboarding)/first-goal/page.tsx` (quick goal form with visual journey preview)
- [ ] T039 [P1] [US1] Create server action at `actions/onboarding.actions.ts` (updateCurrency, saveFirstGoal, completeOnboarding)

---

## Phase 4: User Story 2 - Dashboard (P1)

**Depends on**: Phase 3 (US1 creates user profile + goal)
**Blocks**: None (other stories can run in parallel)
**Estimated Tasks**: 15

### US2: Dashboard Layout

- [ ] T040 [P1] [US2] Create dashboard route group layout at `app/(dashboard)/layout.tsx` (sidebar nav + mobile bottom tabs)
- [ ] T041 [P1] [US2] Build sidebar navigation component at `components/dashboard/sidebar.tsx` (Dashboard, Transactions, Goals, Bill Split, Settings)
- [ ] T042 [P1] [US2] Create mobile bottom tabs component at `components/dashboard/mobile-tabs.tsx` (5 icons with active state)
- [ ] T043 [P1] [US2] Build user menu component at `components/dashboard/user-menu.tsx` (Avatar, display name, Sign Out)

### US2: Safe-to-Spend Card

- [ ] T044 [P1] [US2] Create Safe-to-Spend calculation utility at `lib/utils/safe-to-spend.ts` (balance - bills - goals)
- [ ] T045 [P1] [US2] Build SafeToSpendCard component at `components/dashboard/safe-to-spend-card.tsx` (large number, playful copy, tooltip)
- [ ] T046 [P1] [US2] Add TanStack Query hook at `hooks/use-safe-to-spend.ts` (fetch transactions, goals, bills - refresh every 5min)

### US2: Spending Breakdown

- [ ] T047 [P1] [US2] Create category spending aggregation utility at `lib/utils/category-spending.ts` (group by category, sum amounts)
- [ ] T048 [P1] [US2] Build CategoryPieChart component at `components/dashboard/category-pie-chart.tsx` (recharts donut with emojis)
- [ ] T049 [P1] [US2] Build SpendingBreakdownCard component at `components/dashboard/spending-breakdown-card.tsx` (pie chart + legend)

### US2: Habit Spotlight

- [ ] T050 [P1] [US2] Create habit detection utility at `lib/utils/habit-detector.ts` (find recurring merchants, frequency patterns)
- [ ] T051 [P1] [US2] Build HabitSpotlightCard component at `components/dashboard/habit-spotlight-card.tsx` (merchant name, frequency, badge)

### US2: Quick Actions

- [ ] T052 [P1] [US2] Build QuickActionsCard component at `components/dashboard/quick-actions-card.tsx` (3 buttons: Add Transaction, Set Goal, Link Bank)
- [ ] T053 [P1] [US2] Build dashboard page at `app/(dashboard)/dashboard/page.tsx` (compose all cards with grid layout)
- [ ] T054 [P1] [US2] Add dashboard loading state at `app/(dashboard)/dashboard/loading.tsx` (skeleton cards)

---

## Phase 5: User Story 3 - Transaction Management (P2)

**Depends on**: Phase 2 (Database schema)
**Blocks**: User Story 4 (Tips need transaction data)
**Estimated Tasks**: 18

### US3: Manual Transaction Entry

- [ ] T055 [P2] [US3] Build AddTransactionModal component at `components/transactions/add-transaction-modal.tsx` (Dialog with form)
- [ ] T056 [P2] [US3] Create CategoryPicker component at `components/transactions/category-picker.tsx` (emoji grid, custom category option)
- [ ] T057 [P2] [US3] Create MerchantInput component at `components/transactions/merchant-input.tsx` (autocomplete from past merchants)
- [ ] T058 [P2] [US3] Create server action at `actions/transactions.actions.ts` (createTransaction, updateTransaction, deleteTransaction)
- [ ] T059 [P2] [US3] Add form validation with Zod (amount > 0, merchant name, category required, optional note)

### US3: Transaction List & Filters

- [ ] T060 [P2] [US3] Build TransactionList component at `components/transactions/transaction-list.tsx` (infinite scroll with TanStack Query)
- [ ] T061 [P2] [US3] Create TransactionCard component at `components/transactions/transaction-card.tsx` (emoji, merchant, amount, date, edit/delete)
- [ ] T062 [P2] [US3] Build FilterBar component at `components/transactions/filter-bar.tsx` (date range, category multiselect, search)
- [ ] T063 [P2] [US3] Create transactions page at `app/(dashboard)/transactions/page.tsx` (FilterBar + TransactionList + Add button)
- [ ] T064 [P2] [US3] Add optimistic updates for create/edit/delete (TanStack Query mutations)

### US3: Plaid Bank Integration (Server-Side Only)

- [ ] T065 [P2] [US3] Create Plaid Link token API route at `app/api/plaid/create-link-token/route.ts` (server-side Plaid client)
- [ ] T066 [P2] [US3] Create Plaid token exchange API route at `app/api/plaid/exchange-public-token/route.ts` (store encrypted access_token)
- [ ] T067 [P2] [US3] Create Plaid sync transactions API route at `app/api/plaid/sync-transactions/route.ts` (fetch + deduplicate + store)
- [ ] T068 [P2] [US3] Build PlaidLinkButton component at `components/transactions/plaid-link-button.tsx` (react-plaid-link + success callback)
- [ ] T069 [P2] [US3] Create bank accounts page at `app/(dashboard)/settings/bank-accounts/page.tsx` (list connected banks, unlink button)

### US3: Auto-Categorization with AI

- [ ] T070 [P2] [US3] Create AI categorization utility at `lib/ai/categorizer.ts` (OpenAI/Grok API, merchant name → category)
- [ ] T071 [P2] [US3] Add AI categorization to Plaid sync (auto-assign category on import, user can override)
- [ ] T072 [P2] [US3] Add manual "Recategorize with AI" button in TransactionCard (re-run AI suggestion)

---

## Phase 6: User Story 4 - Personalized Tips (P2)

**Depends on**: Phase 5 (US3 provides transaction data)
**Blocks**: None
**Estimated Tasks**: 10

### US4: AI Tip Generation

- [ ] T073 [P2] [US4] Create tip generation utility at `lib/ai/tip-generator.ts` (OpenAI/Grok API, analyze spending patterns)
- [ ] T074 [P2] [US4] Create tip generation cron job at `app/api/cron/generate-tips/route.ts` (Vercel Cron daily at 9am)
- [ ] T075 [P2] [US4] Add tip prompts in `lib/ai/prompts.ts` (spending_insight, savings_idea, goal_encouragement)
- [ ] T076 [P2] [US4] Create server action at `actions/tips.actions.ts` (generateTip, markTipAsViewed, dismissTip)

### US4: Tip Display

- [ ] T077 [P2] [US4] Build TipCard component at `components/dashboard/tip-card.tsx` (playful card with emoji, content, CTA)
- [ ] T078 [P2] [US4] Add tip carousel to dashboard at `components/dashboard/tips-carousel.tsx` (swipeable, auto-advance)
- [ ] T079 [P2] [US4] Create tips page at `app/(dashboard)/tips/page.tsx` (full tip history with filters: All, Viewed, Saved)
- [ ] T080 [P2] [US4] Add TanStack Query hook at `hooks/use-tips.ts` (fetch unviewed tips, mark as viewed on render)

### US4: Tip Personalization

- [ ] T081 [P2] [US4] Create tip relevance scoring at `lib/ai/tip-scorer.ts` (priority: high spending, approaching goal, bill reminder)
- [ ] T082 [P2] [US4] Add user feedback for tips (👍 helpful / 👎 not helpful) to improve AI prompts

---

## Phase 7: User Story 5 - Gamified Goals (P3)

**Depends on**: Phase 2 (Database schema), Phase 4 (Dashboard shows goals)
**Blocks**: None
**Estimated Tasks**: 16

### US5: Goal Creation & Editing

- [ ] T083 [P3] [US5] Build CreateGoalModal component at `components/goals/create-goal-modal.tsx` (Dialog with form)
- [ ] T084 [P3] [US5] Create GoalTypeSelector component at `components/goals/goal-type-selector.tsx` (Emergency Fund, Vacation, etc.)
- [ ] T085 [P3] [US5] Create JourneyThemePicker component at `components/goals/journey-theme-picker.tsx` (Money Tree, Dream Island, Rocket)
- [ ] T086 [P3] [US5] Create server action at `actions/goals.actions.ts` (createGoal, updateGoal, deleteGoal, contributeToGoal)
- [ ] T087 [P3] [US5] Add form validation with Zod (goal name, target amount > 0, journey theme required)

### US5: Visual Goal Journeys

- [ ] T088 [P3] [US5] Build GoalJourneyCard component at `components/goals/goal-journey-card.tsx` (animated SVG with progress %)
- [ ] T089 [P3] [US5] Create MoneyTreeJourney component at `components/goals/journeys/money-tree.tsx` (tree grows with progress)
- [ ] T090 [P3] [US5] Create DreamIslandJourney component at `components/goals/journeys/dream-island.tsx` (bridge builds to island)
- [ ] T091 [P3] [US5] Create RocketJourney component at `components/goals/journeys/rocket.tsx` (rocket ascends to moon)
- [ ] T092 [P3] [US5] Add celebration animation at `components/goals/goal-celebration.tsx` (confetti when goal 100% complete)

### US5: Badges & Streaks

- [ ] T093 [P3] [US5] Create badge award logic at `lib/utils/badge-awarder.ts` (First Goal, Saver Streak, Big Spender, etc.)
- [ ] T094 [P3] [US5] Build BadgeDisplay component at `components/goals/badge-display.tsx` (grid of earned badges with tooltips)
- [ ] T095 [P3] [US5] Create StreakCounter component at `components/goals/streak-counter.tsx` (consecutive days with contributions)
- [ ] T096 [P3] [US5] Add badge notification toast when new badge earned

### US5: Goals Page

- [ ] T097 [P3] [US5] Create goals page at `app/(dashboard)/goals/page.tsx` (active goals list + badges + streaks)
- [ ] T098 [P3] [US5] Add TanStack Query hook at `hooks/use-goals.ts` (fetch goals, optimistic updates for contributions)

---

## Phase 8: User Story 6 - Bill Splitter (P3)

**Depends on**: Phase 2 (Database schema)
**Blocks**: None
**Estimated Tasks**: 14

### US6: Bill Creation

- [ ] T099 [P3] [US6] Build CreateBillModal component at `components/bills/create-bill-modal.tsx` (Dialog with form)
- [ ] T100 [P3] [US6] Create BillItemInput component at `components/bills/bill-item-input.tsx` (line item: description, amount, assigned users)
- [ ] T101 [P3] [US6] Create ParticipantPicker component at `components/bills/participant-picker.tsx` (add participants by name/email)
- [ ] T102 [P3] [US6] Create server action at `actions/bills.actions.ts` (createBill, updateBill, deleteBill, generateShareLink)
- [ ] T103 [P3] [US6] Add form validation with Zod (bill name, at least 1 line item, at least 2 participants)

### US6: OCR Receipt Scanning

- [ ] T104 [P3] [US6] Create OCR API route at `app/api/ocr/scan-receipt/route.ts` (OpenAI Vision API or Grok Vision)
- [ ] T105 [P3] [US6] Build ReceiptUpload component at `components/bills/receipt-upload.tsx` (drag-drop or camera capture)
- [ ] T106 [P3] [US6] Parse OCR response to extract line items at `lib/ai/receipt-parser.ts` (merchant, items, amounts, total)

### US6: Split Calculation

- [ ] T107 [P3] [US6] Create split calculation utility at `lib/utils/bill-splitter.ts` (equal, custom, by-item logic)
- [ ] T108 [P3] [US6] Build SplitPreview component at `components/bills/split-preview.tsx` (table: participant, items, amount owed)
- [ ] T109 [P3] [US6] Add share link generation (unique token, public page at `/bill/[share_token]`)

### US6: Bill Management

- [ ] T110 [P3] [US6] Create bill split page at `app/(dashboard)/bill-split/page.tsx` (list of bills + create button)
- [ ] T111 [P3] [US6] Create public bill view page at `app/bill/[share_token]/page.tsx` (read-only, no auth required, RLS by token)
- [ ] T112 [P3] [US6] Add TanStack Query hook at `hooks/use-bills.ts` (fetch user bills, optimistic updates)

---

## Phase 9: User Story 7 - Premium Upgrade (P3)

**Depends on**: Phase 2 (Database schema with subscriptions table)
**Blocks**: None
**Estimated Tasks**: 13

### US7: Stripe Integration (Server-Side Only)

- [ ] T113 [P3] [US7] Create Stripe checkout API route at `app/api/stripe/create-checkout-session/route.ts` (server-side Stripe SDK)
- [ ] T114 [P3] [US7] Create Stripe webhook API route at `app/api/stripe/webhook/route.ts` (handle subscription lifecycle events)
- [ ] T115 [P3] [US7] Create Stripe customer portal API route at `app/api/stripe/create-portal-session/route.ts` (manage billing)
- [ ] T116 [P3] [US7] Add webhook handlers at `lib/stripe/webhook-handlers.ts` (subscription.created, updated, deleted)
- [ ] T117 [P3] [US7] Update subscriptions table on webhook events (tier, status, stripe_subscription_id)

### US7: Premium Feature Gating

- [ ] T118 [P3] [US7] Create subscription check utility at `lib/utils/subscription.ts` (isPremium, canAccessFeature)
- [ ] T119 [P3] [US7] Create Zustand store at `stores/subscription-store.ts` (current tier, features, isLoading)
- [ ] T120 [P3] [US7] Build PremiumBadge component at `components/premium/premium-badge.tsx` (crown icon + "Premium" label)
- [ ] T121 [P3] [US7] Build UpgradePrompt component at `components/premium/upgrade-prompt.tsx` (modal with feature list + CTA)

### US7: Premium Features UI

- [ ] T122 [P3] [US7] Gate features in UI (unlimited goals for Premium, 3 max for Free + upgrade prompt)
- [ ] T123 [P3] [US7] Create settings/billing page at `app/(dashboard)/settings/billing/page.tsx` (current plan, usage, manage billing)
- [ ] T124 [P3] [US7] Build pricing page at `app/(dashboard)/premium/page.tsx` (Free vs Premium comparison table + checkout button)
- [ ] T125 [P3] [US7] Add TanStack Query hook at `hooks/use-subscription.ts` (fetch current subscription, sync with Zustand store)

---

## Phase 10: Polish & Cross-Cutting Concerns

**Depends on**: All user story phases
**Blocks**: None (run in parallel with late-stage user stories)
**Estimated Tasks**: 20

### Constitution Compliance Review

- [ ] T126 [P] **Principle I: Simplicity & Joy** - Review all copy for playful tone, add emojis, tooltips for jargon
- [ ] T127 [P] **Principle I: Simplicity & Joy** - Add gamification polish (badge animations, streak notifications, celebration modals)
- [ ] T128 [P] **Principle III: Security** - Security audit (scan for client-side secrets, verify RLS completeness, test auth flows)
- [ ] T129 [P] **Principle IV: Performance** - Run Lighthouse audit, optimize images, code splitting, lazy loading
- [ ] T130 [P] **Principle IV: Accessibility** - WCAG 2.1 AA audit (keyboard nav, screen readers, color contrast, focus states)
- [ ] T131 [P] **Principle V: Consistency** - Verify shadcn/ui usage (no rogue UI libraries), enforce naming conventions

### Testing (Coverage Target: 80%+)

- [ ] T132 [P] Write unit tests for utilities (`lib/utils/*.test.ts` - formatCurrency, safe-to-spend, bill-splitter)
- [ ] T133 [P] Write component tests for UI (`components/**/*.test.tsx` - 30+ components with React Testing Library)
- [ ] T134 [P] Write E2E tests for critical flows (`__tests__/e2e/*.spec.ts` - onboarding, transaction creation, goal journey)
- [ ] T135 [P] Write E2E tests for auth flows (`__tests__/e2e/auth.spec.ts` - signup, login, logout, password reset)
- [ ] T136 [P] Write E2E tests for Plaid integration (`__tests__/e2e/plaid.spec.ts` - link bank, sync transactions)
- [ ] T137 [P] Write E2E tests for Stripe integration (`__tests__/e2e/stripe.spec.ts` - checkout, webhook handling)

### Performance Optimization

- [ ] T138 [P] Optimize images (convert to WebP, add blur placeholders, use Next.js Image component)
- [ ] T139 [P] Implement code splitting (dynamic imports for heavy components like charts, Plaid Link)
- [ ] T140 [P] Add loading states to all pages (`loading.tsx` files with skeletons)
- [ ] T141 [P] Configure caching (TanStack Query staleTime, Supabase Realtime for live updates)

### Documentation & DevEx

- [ ] T142 [P] Write README.md (project overview, setup instructions, development workflow)
- [ ] T143 [P] Create CONTRIBUTING.md (code style, commit messages, PR process, constitution checklist)
- [ ] T144 [P] Document environment variables in `.env.local.example` (with comments for each key)
- [ ] T145 [P] Create deployment guide (`docs/deployment.md` - Vercel setup, Supabase production, Stripe live mode)

---

## Dependencies & Execution Order

### Critical Path (Must Complete First)
1. **Phase 1: Setup** → **Phase 2: Foundational** → **Phase 3: US1 Onboarding** → **Phase 4: US2 Dashboard**

### Parallel Execution Opportunities
After Phase 2 completes, these can run in parallel:
- **Phase 5: US3 Transactions** (independent)
- **Phase 7: US5 Goals** (independent)
- **Phase 8: US6 Bill Splitter** (independent)
- **Phase 9: US7 Premium** (independent)

**Phase 6: US4 Tips** must wait for Phase 5 (needs transaction data).

**Phase 10: Polish** can start anytime but should finish last (final quality gates).

### Suggested Implementation Order
1. Phase 1 → Phase 2 (weeks 1-2)
2. Phase 3 → Phase 4 (weeks 3-4) - **Ship P1 MVP here**
3. Phase 5 → Phase 6 (weeks 5-6) - **Ship P2 Enhanced**
4. Phases 7 + 8 + 9 in parallel (weeks 7-8) - **Ship P3 Premium**
5. Phase 10 (ongoing throughout, final polish in week 9)

---

## Task Format Legend

- `[P]` = Blocking/High Priority task
- `[P1]` = User Story Priority 1 (Core Value)
- `[P2]` = User Story Priority 2 (Enhanced Experience)
- `[P3]` = User Story Priority 3 (Premium Features)
- `[US1]` = User Story 1 (Joyful Onboarding)
- `[US2]` = User Story 2 (Dashboard)
- `[US3]` = User Story 3 (Transaction Management)
- `[US4]` = User Story 4 (Personalized Tips)
- `[US5]` = User Story 5 (Gamified Goals)
- `[US6]` = User Story 6 (Bill Splitter)
- `[US7]` = User Story 7 (Premium Upgrade)

---

## Total Task Count: 145 tasks

**Breakdown by Phase:**
- Phase 1 (Setup): 6 tasks
- Phase 2 (Foundational): 21 tasks
- Phase 3 (US1 Onboarding): 12 tasks
- Phase 4 (US2 Dashboard): 15 tasks
- Phase 5 (US3 Transactions): 18 tasks
- Phase 6 (US4 Tips): 10 tasks
- Phase 7 (US5 Goals): 16 tasks
- Phase 8 (US6 Bill Splitter): 14 tasks
- Phase 9 (US7 Premium): 13 tasks
- Phase 10 (Polish): 20 tasks

**Breakdown by Priority:**
- P1 (Core Value): 27 tasks
- P2 (Enhanced): 28 tasks
- P3 (Premium): 43 tasks
- Cross-Cutting (Polish): 20 tasks
- Infrastructure (Setup/Foundational): 27 tasks
