# Supabase Setup Instructions

## 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Wait for the project to be ready (usually 1-2 minutes)

## 2. Get Your Credentials

1. Go to **Settings** → **API**
2. Copy the **Project URL** (NEXT_PUBLIC_SUPABASE_URL)
3. Copy the **anon public** key (NEXT_PUBLIC_SUPABASE_ANON_KEY)

## 3. Create Tables

Run the following SQL in the Supabase SQL Editor:

```sql
-- Schools table (updated with scraped data fields)
CREATE TABLE schools (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  state TEXT NOT NULL,
  city TEXT NOT NULL,
  description TEXT,
  tuition_in_state INTEGER,
  tuition_out_of_state INTEGER,
  website_url TEXT,
  public_private TEXT CHECK (public_private IN ('public', 'private')),
  degrees_offered JSONB DEFAULT '[]',
  specializations JSONB DEFAULT '[]',
  formats JSONB DEFAULT '[]',
  program_length TEXT,
  prerequisites TEXT,
  min_gpa TEXT,
  gre_required BOOLEAN DEFAULT false,
  acceptance_rate TEXT,
  accreditation TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Saved schools table (user favorites)
CREATE TABLE saved_schools (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  school_id UUID REFERENCES schools(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, school_id)
);

-- Enable Row Level Security
ALTER TABLE schools ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_schools ENABLE ROW LEVEL SECURITY;

-- Schools: Allow anyone to read
CREATE POLICY "Anyone can read schools" ON schools
  FOR SELECT USING (true);

-- Schools: Allow authenticated users to insert/update their own (optional - for admin)
-- CREATE POLICY "Admins can modify schools" ON schools
--   FOR ALL USING (auth.jwt() ->> 'role' = 'authenticated');

-- Saved schools: Users can only see their own
CREATE POLICY "Users can view own saved schools" ON saved_schools
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own saved schools" ON saved_schools
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own saved schools" ON saved_schools
  FOR DELETE USING (auth.uid() = user_id);
```

## 4. Update Environment Variables

Copy `.env.example` to `.env.local` and fill in your credentials:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your Supabase URL and anon key.

## 5. Seed the Database

```bash
npm install
npm run seed
```

## 6. Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and import the project
3. Add your environment variables in Vercel project settings
4. Deploy!

## Optional: Add Google Auth

1. Go to Supabase Authentication → Providers
2. Enable Google
3. Add your Google OAuth credentials

## Optional: Add Google AdSense

1. Apply for AdSense
2. Once approved, add your ad code to the placeholder locations in the app
