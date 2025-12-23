# Bloom Finance Constitution

<!--
Sync Impact Report:
Version Change: INITIAL → 1.0.0
Initial Constitution Creation

Modified Principles: N/A (initial creation)
Added Sections:
  - I. Simplicity & Joy First
  - II. Code Quality & Maintainability
  - III. Security & Privacy First (Fintech Standard)
  - IV. Performance & Accessibility
  - V. Consistency
  - VI. Scalability & Monetization Ready
  - VII. Developer Experience
  - Technology Stack
  - Development Workflow

Removed Sections: N/A (initial creation)

Templates Requiring Updates:
  ✅ .specify/templates/plan-template.md - Updated Constitution Check section
  ✅ .specify/templates/spec-template.md - Aligned with user-centric requirements
  ✅ .specify/templates/tasks-template.md - Added security, testing, accessibility tasks
  ✅ .specify/templates/agent-file-template.md - Ready for tech stack extraction

Follow-up TODOs: None - all placeholders filled
-->

## Core Principles

### I. Simplicity & Joy First

Every feature, UI element, and copy MUST feel approachable, positive, and fun. This
principle overrides technical complexity concerns when they conflict with user delight.

**Rules:**
- Use playful language, emojis, and encouraging tone in all user-facing copy
- NEVER use judgmental, complex, or intimidating language
- Prioritize gamification: badges, streaks, progress journeys, and celebration moments
- Design aesthetic: soft colors, rounded corners, smooth animations
- If a feature feels heavy or complex to users, it requires redesign before shipping
- Financial jargon MUST be translated to beginner-friendly language with tooltips

**Rationale:** Personal finance is intimidating for beginners. Joy and simplicity lower
psychological barriers to financial engagement, leading to better user outcomes and
retention.

### II. Code Quality & Maintainability

All code MUST meet professional engineering standards to ensure long-term viability and
team velocity.

**Rules:**
- TypeScript with strict mode enabled - NO exceptions
- ESLint + Prettier enforced in CI/CD pipeline
- Clean, modular architecture with single-responsibility principle
- Meaningful variable/function names (no abbreviations unless domain-standard like URL, API)
- Self-documenting code preferred; comments only for complex business logic
- Comprehensive tests REQUIRED:
  - Unit tests: Jest for business logic
  - Component tests: React Testing Library for UI components
  - E2E tests: Required for critical flows (auth, transactions, bank linking)
- Test coverage target: >80% for business logic, 100% for financial calculations
- All PRs require passing tests + type checks + linting before merge

**Rationale:** Financial applications demand reliability. Poor code quality leads to bugs
that erode user trust and create compliance risks.

### III. Security & Privacy First (Fintech Standard)

Security and privacy are NON-NEGOTIABLE. All decisions prioritize user data protection.

**Rules:**
- NEVER expose secrets, API keys, or tokens client-side
- Supabase Row Level Security (RLS) policies MUST be enabled for all tables
- Plaid integration MUST use server-side token exchange (NEVER public tokens on client)
- All data encrypted at rest (Supabase default) and in transit (HTTPS only)
- Manual transaction entry ALWAYS available as alternative to bank linking
- Bank linking MUST be optional with clear privacy explanations
- Authentication REQUIRED for all financial data access
- Sensitive operations (delete account, link bank) require re-authentication
- Regular security audits before major releases
- OWASP Top 10 vulnerabilities checked during code review

**Rationale:** Users trust us with their most sensitive data. A single security breach
destroys trust and violates our fiduciary responsibility.

### IV. Performance & Accessibility

The app MUST be fast and usable by everyone, regardless of device or ability.

**Rules:**
- Lighthouse score target: >90 on all metrics (performance, accessibility, best practices)
- WCAG 2.1 AA compliance REQUIRED (leveraging shadcn/ui's built-in accessibility)
- Keyboard navigation fully supported
- Screen reader compatibility tested for critical flows
- Optimized images: WebP format, lazy loading, responsive sizing
- Code splitting for route-based chunks (React lazy + Suspense)
- First Contentful Paint (FCP): <1.5s on 3G
- Time to Interactive (TTI): <3s on mid-range mobile devices
- Offline support for core features (PWA service worker)
- Loading states for async operations (skeletons, spinners)

**Rationale:** Slow apps frustrate users and disproportionately exclude low-income users
on older devices. Inaccessibility violates our inclusive mission.

### V. Consistency

Maintain visual and code consistency to reduce cognitive load and development friction.

**Rules:**
- shadcn/ui components EXCLUSIVELY for all UI (buttons, cards, modals, inputs, forms, etc.)
- Tailwind CSS for styling with design tokens defined in `tailwind.config.ts`
- NO custom CSS outside Tailwind unless absolutely necessary (document exceptions)
- Consistent file structure:
  - `/app` - Next.js App Router pages
  - `/components` - Reusable UI components (shadcn/ui + custom)
  - `/lib` - Business logic, utilities, API clients
  - `/hooks` - React custom hooks
  - `/types` - TypeScript type definitions
  - `/actions` - Server actions (Next.js)
- Naming conventions:
  - Components: PascalCase (e.g., `TransactionCard.tsx`)
  - Utilities: camelCase (e.g., `formatCurrency.ts`)
  - Constants: UPPER_SNAKE_CASE (e.g., `MAX_TRANSACTION_AMOUNT`)
- Single source of truth for colors, spacing, typography in Tailwind config

**Rationale:** Consistency accelerates development, reduces bugs, and creates a cohesive
user experience.

### VI. Scalability & Monetization Ready

Architecture MUST support growth from MVP to profitable business.

**Rules:**
- Freemium model architecture:
  - Feature flags for premium features (using Supabase user metadata or dedicated table)
  - Graceful degradation when premium features unavailable
  - Clear upgrade prompts (non-intrusive, value-focused)
- Stripe integration ready:
  - Webhook handlers for subscription lifecycle events
  - Secure payment flow (server-side only)
  - Subscription status synced to user profile
- Database designed for scale:
  - Proper indexing on frequently queried columns
  - Efficient query patterns (avoid N+1 queries)
  - Pagination for list views
- Vercel deployment optimization:
  - Edge functions for latency-sensitive operations
  - Static generation where possible
  - ISR (Incremental Static Regeneration) for semi-dynamic content
- Modular features for easy premium gating (e.g., advanced analytics, custom budgets)

**Rationale:** Business viability ensures long-term user value. Retrofitting monetization
is expensive and disruptive.

### VII. Developer Experience

Optimize for fast feedback loops and developer productivity.

**Rules:**
- Fast local development:
  - Hot module replacement (Next.js default)
  - Local Supabase instance with Docker (optional but recommended)
  - Seed data scripts for testing
- Clear error messages:
  - Type-safe error handling with custom error classes
  - User-friendly error UI (no stack traces to users)
  - Detailed logging for debugging (Vercel logs, Supabase logs)
- AI-assisted but human-reviewed:
  - AI can draft code, but humans MUST review for security, logic, maintainability
  - AI-generated code follows same standards (types, tests, linting)
- Documentation:
  - README with quick start guide
  - ADRs (Architecture Decision Records) for major technical decisions
  - Inline comments for non-obvious business logic
- Fast CI/CD:
  - Tests complete in <5 minutes
  - Preview deployments for every PR (Vercel)
  - Automated dependency updates (Renovate or Dependabot)

**Rationale:** Developer frustration leads to burnout and slows progress. Investing in DX
compounds over time.

## Technology Stack

**Mandated Technologies:**
- **Frontend Framework:** Next.js 14+ (App Router)
- **UI Library:** shadcn/ui (built on Radix UI + Tailwind CSS)
- **Styling:** Tailwind CSS v3+
- **Language:** TypeScript (strict mode)
- **Backend/Database:** Supabase (PostgreSQL + Auth + Storage + Realtime)
- **Bank Linking:** Plaid (optional for users, server-side integration only)
- **Payments:** Stripe (for premium subscriptions)
- **Testing:** Jest (unit), React Testing Library (component), Playwright (E2E)
- **Linting/Formatting:** ESLint, Prettier
- **Deployment:** Vercel
- **Version Control:** Git + GitHub

**Technology Constraints:**
- NO state management libraries (Redux, Zustand) unless complexity justifies (document in ADR)
- React Context + hooks sufficient for most state needs
- NO CSS-in-JS libraries (styled-components, emotion) - Tailwind only
- NO custom auth implementation - use Supabase Auth exclusively

## Development Workflow

### Feature Development

1. **Specification:** Write feature spec in `.specify/specs/[###-feature-name]/spec.md`
2. **Planning:** Generate implementation plan with `/speckit.plan`
3. **Constitution Check:** Verify compliance with all 7 principles before implementation
4. **Implementation:** Follow plan, write tests first (TDD for critical logic)
5. **Code Review:** 2 approvals required for main branch (1 for small fixes)
6. **QA:** Manual testing on preview deployment + automated test suite
7. **Deployment:** Merge to main → automatic Vercel production deployment

### Quality Gates

**Pre-Merge Checklist:**
- [ ] All tests passing (unit + component + E2E for affected flows)
- [ ] TypeScript strict mode with zero errors
- [ ] ESLint + Prettier passing
- [ ] Lighthouse score >90 (if UI changes)
- [ ] Accessibility audit (if UI changes)
- [ ] Security review (if touching auth, data, payments)
- [ ] Manual testing on preview deployment
- [ ] Code review approved by 2 reviewers

**Blocking Issues:**
- Security vulnerabilities
- Data integrity risks
- Accessibility regressions
- Test failures

### Code Review Standards

**Reviewers MUST verify:**
1. **Principle I:** Does UI feel joyful and simple?
2. **Principle II:** Is code clean, typed, tested, well-named?
3. **Principle III:** Are security/privacy standards met?
4. **Principle IV:** Is performance acceptable? Accessibility maintained?
5. **Principle V:** Is shadcn/ui used? Consistent file structure?
6. **Principle VI:** Does this fit monetization strategy?
7. **Principle VII:** Are errors clear? Is code maintainable?

## Governance

### Amendment Procedure

1. Propose amendment in GitHub Discussion with rationale
2. Team review period: 3 business days minimum
3. Approval requires: unanimous consent from core team
4. Document amendment in constitution with version bump
5. Update all dependent templates and run consistency validation
6. Communicate changes to all contributors

### Versioning

**Version Format:** MAJOR.MINOR.PATCH

- **MAJOR:** Backward-incompatible principle removal or fundamental redefinition
- **MINOR:** New principle added or materially expanded guidance
- **PATCH:** Clarifications, wording improvements, typo fixes

### Compliance Review

All pull requests MUST include a constitution compliance check in the PR description:

```markdown
## Constitution Compliance

- [x] I. Simplicity & Joy First - [explanation or N/A]
- [x] II. Code Quality & Maintainability - [explanation or N/A]
- [x] III. Security & Privacy First - [explanation or N/A]
- [x] IV. Performance & Accessibility - [explanation or N/A]
- [x] V. Consistency - [explanation or N/A]
- [x] VI. Scalability & Monetization Ready - [explanation or N/A]
- [x] VII. Developer Experience - [explanation or N/A]
```

Violations MUST be justified in writing before merge approval.

**Escalation:** If principle conflicts arise, prioritize in this order:
1. Security & Privacy (Principle III) - NON-NEGOTIABLE
2. Simplicity & Joy (Principle I) - Core mission
3. Code Quality (Principle II) - Long-term viability
4. Performance & Accessibility (Principle IV) - User experience
5. Consistency (Principle V) - Developer efficiency
6. Scalability (Principle VI) - Business viability
7. Developer Experience (Principle VII) - Team productivity

**Final Authority:** When principles conflict and no consensus exists, Product Owner has
final decision authority, but MUST document rationale publicly.

---

**Version**: 1.0.0 | **Ratified**: 2025-12-23 | **Last Amended**: 2025-12-23
