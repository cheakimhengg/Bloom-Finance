# Bloom Finance 🌱

Your joyful money manager - Make personal finance simple, rewarding, and fun!

## 🚀 Quick Start

### Prerequisites

- Node.js 20+ and npm
- Supabase account
- (Optional) Plaid, Stripe, OpenAI/Grok API keys for full functionality

### Installation

1. **Clone and install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.local.example .env.local
   ```
   Edit `.env.local` with your Supabase credentials

3. **Set up Supabase:**
   - Follow [SUPABASE_SETUP.md](SUPABASE_SETUP.md) to create your project
   - Run migrations from `supabase/migrations/` (see [supabase/MIGRATION_GUIDE.md](supabase/MIGRATION_GUIDE.md))

4. **Run development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

## 📚 Documentation

- **[SUPABASE_SETUP.md](SUPABASE_SETUP.md)** - Set up Supabase project
- **[supabase/MIGRATION_GUIDE.md](supabase/MIGRATION_GUIDE.md)** - Run database migrations
- **[specs/001-bloom-finance-mvp/](specs/001-bloom-finance-mvp/)** - Feature specifications and implementation plan

## 🏗️ Tech Stack

- **Frontend:** Next.js 15, React 19, TypeScript, Tailwind CSS, shadcn/ui
- **Backend:** Supabase (PostgreSQL + Auth + Realtime + Storage)
- **State:** TanStack Query + Zustand
- **Integrations:** Plaid (bank linking), Stripe (subscriptions), OpenAI/Grok (AI tips)
- **Testing:** Jest, React Testing Library, Playwright
- **PWA:** next-pwa

## 🧪 Testing

```bash
# Run all tests
npm test

# Unit tests only
npm run test:unit

# E2E tests
npm run test:e2e

# Type check
npm run type-check

# Lint
npm run lint
```

## 📦 Project Structure

```
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth pages (login, signup)
│   ├── (dashboard)/       # Dashboard pages
│   ├── (onboarding)/      # Onboarding flow
│   └── api/               # API routes
├── components/            # React components
│   ├── ui/                # shadcn/ui components
│   └── dashboard/         # Dashboard-specific components
├── lib/                   # Utilities and business logic
│   ├── supabase/          # Supabase clients
│   └── utils/             # Helper functions
├── hooks/                 # Custom React hooks
├── types/                 # TypeScript types
├── actions/               # Server Actions
├── stores/                # Zustand stores
├── supabase/              # Database migrations
└── __tests__/             # Tests
```

## 🎨 Design Principles

Bloom Finance follows [7 core principles](.specify/memory/constitution.md):

1. **Simplicity & Joy First** - Playful, encouraging UI with gamification
2. **Code Quality** - TypeScript strict mode, 80%+ test coverage
3. **Security & Privacy** - RLS on all tables, server-side sensitive operations
4. **Performance & Accessibility** - Lighthouse >90, WCAG 2.1 AA
5. **Consistency** - shadcn/ui exclusively, Tailwind CSS only
6. **Scalability** - Freemium-ready with Stripe integration
7. **Developer Experience** - Fast CI/CD, clear error messages

## 🚢 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy!

### Manual Deployment

```bash
npm run build
npm start
```

## 🤝 Contributing

1. Follow the [Constitution](.specify/memory/constitution.md) principles
2. Write tests for new features
3. Ensure `npm run lint` and `npm run type-check` pass
4. Create a PR with clear description

## 📝 License

ISC

## 💬 Support

- Issues: [GitHub Issues](https://github.com/your-repo/bloom-finance/issues)
- Docs: [specs/](specs/)

---

Built with 💚 using Next.js 15, React 19, and Supabase
