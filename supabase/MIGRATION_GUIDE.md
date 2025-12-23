# Database Migration Guide

## Running Migrations

### Option 1: Via Supabase Dashboard (Recommended for Development)

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Run each migration file in order:
   - `20250101000001_create_profiles.sql`
   - `20250101000002_create_categories.sql`
   - `20250101000003_create_transactions.sql`
   - `20250101000004_create_remaining_tables.sql`

4. Click "Run" for each file

### Option 2: Via Supabase CLI

```bash
# Install Supabase CLI
npm install -g supabase

# Login to Supabase
supabase login

# Link your project
supabase link --project-ref your-project-ref

# Run migrations
supabase db push
```

## Database Schema Overview

### Tables Created:

1. **profiles** - User profiles with currency and subscription info
2. **categories** - Transaction categories (12 default emoji categories + custom)
3. **transactions** - User transactions (manual or Plaid-imported)
4. **bank_accounts** - Linked bank accounts via Plaid
5. **goals** - Financial goals with visual journey themes
6. **badges** - Gamification badges earned by users
7. **tips** - AI-generated personalized tips
8. **bills** - Bill splitting with shareable links
9. **subscriptions** - Stripe subscription management

### Row Level Security (RLS)

All tables have RLS enabled with policies ensuring:
- Users can only access their own data
- Exception: Bills can be viewed via public share_token
- Default categories are visible to all users

### Indexes

Performance indexes created on:
- All `user_id` foreign keys
- `transactions.date` for date-based queries
- `tips.created_at` for recent tips
- `bills.share_token` for public access

## Verifying Migrations

Run this query in SQL Editor to verify all tables exist:

```sql
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
ORDER BY table_name;
```

You should see all 9 tables listed.

## Generating TypeScript Types

After running migrations, update TypeScript types:

```bash
npx supabase gen types typescript --project-id your-project-ref > types/database.types.ts
```

## Troubleshooting

**Error: "relation already exists"**
- Tables already exist, migrations already run
- Safe to ignore if running migrations again

**Error: "permission denied"**
- Make sure you're logged in to Supabase CLI
- Check your project ref is correct

**RLS blocking queries**
- Verify user is authenticated
- Check RLS policies with: `SELECT * FROM pg_policies WHERE tablename = 'your_table';`
