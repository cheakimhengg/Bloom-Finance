# Supabase Setup Guide for Bloom Finance

## Step 1: Create Supabase Project

1. Go to https://supabase.com and sign in/create account
2. Click "New Project"
3. Fill in details:
   - **Name**: bloom-finance
   - **Database Password**: Generate a strong password (save it securely)
   - **Region**: Choose closest to your users
   - **Pricing Plan**: Free tier is fine for development

4. Wait for project to be created (~2 minutes)

## Step 2: Get API Keys

Once your project is ready:

1. Go to **Project Settings** (gear icon) → **API**
2. Copy the following values:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon/public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role key** → `SUPABASE_SERVICE_ROLE_KEY` (⚠️ NEVER expose this client-side)

## Step 3: Configure Environment Variables

1. Create `.env.local` file in project root:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
```

2. Restart your development server

## Step 4: Enable Required Features

### Auth Configuration

1. Go to **Authentication** → **Providers**
2. Enable **Email** provider
3. Configure email templates (optional, use defaults for now)
4. Set **Site URL**: `http://localhost:3000` (development)
5. Add **Redirect URLs**:
   - `http://localhost:3000/auth/callback`
   - Your production URL when deploying

### Database

1. Go to **Database** → Database is already created
2. We'll add tables via migrations in Phase 2

### Storage

1. Go to **Storage** → Create a bucket named `receipts`
2. Set bucket to **Private** (we'll use RLS policies)

### Realtime

1. Go to **Database** → **Replication**
2. Realtime is enabled by default
3. We'll enable it for specific tables in Phase 2

## Step 5: Verify Connection

Run the development server and check that Supabase is connected:

```bash
npm run dev
```

## Next Steps

- Phase 2 will create database migrations for all tables
- RLS policies will be added in Phase 2
- Auth configuration will be completed in Phase 3

## Troubleshooting

**Error: "Invalid API key"**
- Check that you copied the correct anon key
- Ensure no extra spaces in `.env.local`
- Restart dev server after changing env vars

**Error: "Project not found"**
- Verify the project URL is correct
- Check that project is fully initialized in Supabase dashboard

## Security Reminders

⚠️ **NEVER commit `.env.local` to git** (already in .gitignore)
⚠️ **NEVER expose `SUPABASE_SERVICE_ROLE_KEY` client-side**
✅ Only use anon key for client-side operations
✅ RLS policies will protect all data access
