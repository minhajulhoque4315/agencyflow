# Supabase Setup

## Find Your Supabase URL

1. Open your Supabase project.
2. Go to Project Settings.
3. Open API.
4. Copy the Project URL.

## Find Your Anon Key

1. Open your Supabase project.
2. Go to Project Settings.
3. Open API.
4. Copy the anon public key.

## Add Values To `.env.local`

Open `.env.local` in the project root and paste your values:

```bash
NEXT_PUBLIC_SUPABASE_URL="https://your-project-ref.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-public-key"
```

## Restart The Dev Server

After editing `.env.local`, stop the running server and start it again:

```bash
npm run dev
```
