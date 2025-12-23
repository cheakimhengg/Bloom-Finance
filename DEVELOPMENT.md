# Bloom Finance - Development Guide

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- Supabase account (free tier works)
- Git

### Initial Setup

1. **Install Dependencies**
```bash
npm install
```

2. **Environment Variables**

Create `.env.local` from the example:
```bash
cp .env.local.example .env.local
```

Required variables:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

3. **Database Setup**

Run migrations in Supabase SQL Editor (in order):
```bash
supabase/migrations/20250101000001_create_profiles.sql
supabase/migrations/20250101000002_create_categories.sql
supabase/migrations/20250101000003_create_transactions.sql
supabase/migrations/20250101000004_create_remaining_tables.sql
```

4. **Run Development Server**
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
finance-simplifier/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Auth pages (login, signup)
│   ├── (dashboard)/              # Dashboard pages (protected)
│   │   ├── layout.tsx            # Sidebar + mobile tabs
│   │   ├── dashboard/            # Main dashboard
│   │   └── transactions/         # Transactions page
│   ├── (onboarding)/             # 4-step onboarding
│   ├── auth/callback/            # Email verification handler
│   ├── globals.css               # Global styles + Tailwind
│   └── layout.tsx                # Root layout
├── actions/                      # Server actions
│   ├── auth.actions.ts           # Signup, login, logout
│   ├── onboarding.actions.ts     # Currency, goals
│   └── transactions.actions.ts   # CRUD operations
├── components/
│   ├── dashboard/                # Dashboard-specific components
│   │   ├── sidebar.tsx
│   │   ├── mobile-tabs.tsx
│   │   ├── safe-to-spend-card.tsx
│   │   └── ...
│   ├── transactions/             # Transaction components
│   │   ├── add-transaction-modal.tsx
│   │   ├── transaction-list.tsx
│   │   └── ...
│   └── ui/                       # shadcn/ui components
├── lib/
│   ├── supabase/                 # Supabase clients
│   │   ├── server.ts             # Server-side client
│   │   └── client.ts             # Browser client
│   └── utils/                    # Utility functions
│       ├── safe-to-spend.ts
│       ├── category-spending.ts
│       └── habit-detector.ts
├── supabase/
│   └── migrations/               # Database migrations
├── types/
│   └── database.types.ts         # TypeScript types for DB
├── middleware.ts                 # Auth middleware
└── next.config.ts                # Next.js config
```

## 🗄️ Database Schema

### Core Tables

**profiles**
- User settings (currency, display name, subscription tier)
- Created automatically on signup

**categories**
- Default: 12 emoji categories (Food 🍔, Transport 🚗, etc.)
- Users can create custom categories

**transactions**
- Manual or Plaid-imported
- Links to category
- RLS: user_id filter

**goals**
- Journey themes: money_tree, dream_island, rocket
- Current vs target amount
- Completed flag

## 🎨 Styling Guidelines

### Use shadcn/ui Exclusively
```tsx
// ✅ Good
import { Button } from '@/components/ui/button';
<Button variant="outline">Click me</Button>

// ❌ Bad - Don't create custom button components
<button className="custom-button">Click me</button>
```

### Tailwind CSS Only
```tsx
// ✅ Good
<div className="bg-primary text-white p-4 rounded-lg">

// ❌ Bad - No CSS-in-JS
<div style={{ backgroundColor: 'blue' }}>
```

### Color Palette
- Primary: Joyful Green (#10B981, emerald-500)
- Muted: Gray tones for secondary text
- Destructive: Red for errors/delete
- Success: Green for income

## 🔐 Authentication Flow

1. **Signup**: `/signup` → Email verification sent
2. **Verify**: Click email link → Redirected to `/auth/callback`
3. **Onboarding**: `/onboarding/welcome` → 4 steps
4. **Dashboard**: `/dashboard` (protected by middleware)

### Protected Routes
Middleware checks auth for:
- `/dashboard`
- `/transactions`
- `/goals`
- `/bill-split`
- `/settings`
- `/onboarding`

## 🛡️ Security Best Practices

### Always Use Server Actions
```tsx
// ✅ Good - Server action
'use server';
export async function createTransaction(data) {
  const supabase = await createClient();
  // ... mutations
}

// ❌ Bad - Client-side API call
fetch('/api/transactions', { method: 'POST', ... })
```

### Row Level Security (RLS)
All tables have RLS policies:
```sql
-- Example: transactions table
CREATE POLICY "Users can only see own transactions"
  ON transactions FOR SELECT
  USING (auth.uid() = user_id);
```

### Server vs Client Components
```tsx
// Server Component (default)
export default async function DashboardPage() {
  const supabase = await createClient();
  // Fetch data server-side
}

// Client Component (use 'use client')
'use client';
export function AddTransactionModal() {
  const [state, setState] = useState();
  // Interactive UI
}
```

## 📝 Adding a New Feature

### Example: Add a New Dashboard Card

1. **Create Component**
```tsx
// components/dashboard/my-new-card.tsx
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export function MyNewCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Feature 🎉</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Your content */}
      </CardContent>
    </Card>
  );
}
```

2. **Add to Dashboard**
```tsx
// app/(dashboard)/dashboard/page.tsx
import { MyNewCard } from '@/components/dashboard/my-new-card';

export default async function DashboardPage() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <SafeToSpendCard />
      <MyNewCard /> {/* Add here */}
      {/* ... other cards */}
    </div>
  );
}
```

## 🧪 Testing

### Run Tests
```bash
# Unit tests
npm test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:coverage
```

### Writing Tests
```tsx
// __tests__/components/my-component.test.tsx
import { render, screen } from '@testing-library/react';
import { MyComponent } from '@/components/my-component';

describe('MyComponent', () => {
  it('renders correctly', () => {
    render(<MyComponent />);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });
});
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_APP_URL` (your Vercel URL)
4. Deploy!

### Environment Variables
- Production: Use Supabase production project
- Staging: Use separate Supabase project
- Local: Use `.env.local` (gitignored)

## 🐛 Common Issues

### "Module not found" errors
```bash
# Clear cache and rebuild
rm -rf .next node_modules package-lock.json
npm install
npm run build
```

### TypeScript errors
```bash
# Check types without building
npm run type-check
```

### Supabase RLS issues
- Check policies in Supabase dashboard
- Ensure `user_id` column exists in table
- Verify auth.uid() matches current user

### PWA not working in dev
- PWA is disabled in development (see `next.config.ts`)
- Test PWA in production build:
```bash
npm run build
npm start
```

## 📚 Key Resources

- [Next.js 15 Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com)
- [Tailwind CSS](https://tailwindcss.com)
- [Recharts](https://recharts.org)

## 🤝 Contributing

1. Create feature branch from `main`
2. Follow TypeScript strict mode
3. Use shadcn/ui components only
4. Write tests for new features
5. Run `npm run build` before committing
6. Commit with descriptive messages

## 📞 Support

- Check [PROGRESS.md](./PROGRESS.md) for feature status
- Review [README.md](./README.md) for project overview
- See tasks in `specs/001-bloom-finance-mvp/tasks.md`
