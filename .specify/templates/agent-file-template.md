# Bloom Finance Development Guidelines

Auto-generated from all feature plans. Last updated: [DATE]

**Constitution Reference**: See `.specify/memory/constitution.md` (v1.0.0) for complete governance.

## Active Technologies

**Frontend Stack:**
- Next.js 14+ (App Router)
- React 18+
- TypeScript (strict mode)
- shadcn/ui (Radix UI + Tailwind CSS)
- Tailwind CSS v3+

**Backend Stack:**
- Supabase (PostgreSQL + Auth + Storage + Realtime)
- Next.js API Routes & Server Actions
- Plaid SDK (server-side only)
- Stripe SDK (server-side only)

**Testing & Quality:**
- Jest (unit tests)
- React Testing Library (component tests)
- Playwright (E2E tests)
- ESLint + Prettier
- TypeScript strict mode

**Deployment:**
- Vercel (production + preview)
- GitHub Actions (CI/CD)

## Project Structure

```text
app/              # Next.js App Router (pages, layouts, API routes)
components/       # Reusable UI (shadcn/ui + custom)
lib/              # Business logic, API clients, utilities
hooks/            # React custom hooks
types/            # TypeScript definitions
actions/          # Next.js Server Actions
__tests__/        # Unit, component, E2E tests
supabase/         # Migrations & config
public/           # Static assets
```

## Commands

**Development:**
```bash
npm run dev              # Start Next.js dev server
npm run build            # Production build
npm run lint             # ESLint check
npm run type-check       # TypeScript check
npm test                 # Run all tests
npm run test:unit        # Unit tests only
npm run test:e2e         # E2E tests with Playwright
```

**Supabase:**
```bash
npx supabase start       # Start local Supabase
npx supabase db reset    # Reset local DB with migrations
npx supabase gen types typescript --local > types/database.types.ts
```

**shadcn/ui:**
```bash
npx shadcn-ui@latest add [component-name]  # Add new UI component
```

## Code Style

**TypeScript:**
- Strict mode enabled (tsconfig.json: `"strict": true`)
- No `any` types (use `unknown` or proper types)
- Prefer interfaces over types for object shapes
- Use type inference where possible

**React/Next.js:**
- Functional components with hooks (no class components)
- Server Components by default (add 'use client' only when needed)
- Server Actions for mutations (in `/actions` directory)
- PascalCase for component files: `TransactionCard.tsx`

**Naming Conventions:**
- Components: `PascalCase` (e.g., `BudgetProgress.tsx`)
- Utilities: `camelCase` (e.g., `formatCurrency.ts`)
- Constants: `UPPER_SNAKE_CASE` (e.g., `MAX_TRANSACTION_AMOUNT`)
- Hooks: `use` prefix (e.g., `useAuth.ts`)
- Server Actions: `.actions.ts` suffix (e.g., `transactions.actions.ts`)

**Styling:**
- Tailwind CSS only (no custom CSS files except globals.css)
- shadcn/ui components exclusively (no other UI libraries)
- Design tokens in `tailwind.config.ts`

**Security:**
- NEVER expose secrets client-side (use Server Components/Actions)
- All Supabase tables MUST have RLS policies
- Plaid/Stripe operations MUST be server-side only

## Constitution Principles (Quick Reference)

1. **Simplicity & Joy First** - Playful, encouraging, beginner-friendly
2. **Code Quality** - TypeScript strict, tests, clean code
3. **Security & Privacy** - RLS, server-side secrets, OWASP compliance
4. **Performance & Accessibility** - Lighthouse >90, WCAG 2.1 AA
5. **Consistency** - shadcn/ui only, Tailwind only, file structure
6. **Scalability** - Freemium ready, Stripe integration, indexing
7. **Developer Experience** - Fast feedback, clear errors, documentation

## Recent Changes

[LAST 3 FEATURES AND WHAT THEY ADDED]

<!-- MANUAL ADDITIONS START -->
<!-- MANUAL ADDITIONS END -->
