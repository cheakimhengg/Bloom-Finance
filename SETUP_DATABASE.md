# Database Setup Guide

Follow these steps to set up your Supabase database:

## Step 1: Open Supabase SQL Editor

1. Go to https://supabase.com/dashboard
2. Select your project
3. Click **SQL Editor** in the left sidebar
4. Click **New query**

## Step 2: Run Migrations (in order)

### Migration 1: Create Profiles Table

Copy and paste the content from:
```
supabase/migrations/20250101000001_create_profiles.sql
```

Run the query and wait for success ✅

### Migration 2: Create Categories Table

Copy and paste the content from:
```
supabase/migrations/20250101000002_create_categories.sql
```

Run the query and wait for success ✅

### Migration 3: Create Transactions Table

Copy and paste the content from:
```
supabase/migrations/20250101000003_create_transactions.sql
```

Run the query and wait for success ✅

### Migration 4: Create Remaining Tables

Copy and paste the content from:
```
supabase/migrations/20250101000004_create_remaining_tables.sql
```

Run the query and wait for success ✅

## Step 3: Verify Setup

After running all 4 migrations:

1. Check the **Table Editor** in Supabase
2. You should see these tables:
   - ✅ profiles
   - ✅ categories (with 12 default categories)
   - ✅ transactions
   - ✅ bank_accounts
   - ✅ goals
   - ✅ badges
   - ✅ tips
   - ✅ bills
   - ✅ subscriptions
   - ✅ user_settings

3. Visit http://localhost:3001/test-connection
4. You should see "Connected ✅"

## Quick Copy Commands

If you want to quickly view the migration content:

```bash
# View migration 1
cat supabase/migrations/20250101000001_create_profiles.sql

# View migration 2
cat supabase/migrations/20250101000002_create_categories.sql

# View migration 3
cat supabase/migrations/20250101000003_create_transactions.sql

# View migration 4
cat supabase/migrations/20250101000004_create_remaining_tables.sql
```

## After Setup

Once the database is set up:

1. ✅ Signup will work
2. ✅ Login will work
3. ✅ Onboarding will work
4. ✅ Dashboard will work
5. ✅ Transactions will work

Then you can create your first account and test the app! 🎉
