# AgencyFlow OS

Enterprise agency operating system built with Next.js 15.

## Surfaces

- Public agency website at `/`
- Admin dashboard at `/admin/dashboard`
- Client portal at `/client/dashboard`

## Commands

```bash
npm install
npm run dev
npm run typecheck
npm run lint
npm run build
```

## Supabase

Create `.env.local` from `.env.example` and add:

```bash
NEXT_PUBLIC_SUPABASE_URL="https://your-project-ref.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-supabase-anon-key"
SUPABASE_SERVICE_ROLE_KEY="your-supabase-service-role-key"
SUPABASE_JWT_SECRET="your-supabase-jwt-secret"
DATABASE_URL="postgresql://postgres:[password]@db.[project-ref].supabase.co:5432/postgres"
```

Supabase integration files:

- `lib/supabase/client.ts`: browser Supabase client
- `lib/supabase/server.ts`: Server Component and Server Action client
- `lib/supabase/middleware.ts`: auth session refresh middleware
- `lib/supabase/admin.ts`: service-role admin client
- `lib/database/client.ts`: database connection entry
- `lib/database/service.ts`: reusable database CRUD service
- `lib/auth/session.ts`: current-user and protected-route helpers
- `lib/auth/actions.ts`: prepared sign-in and sign-out server actions
- `lib/auth/admin.ts`: service-role helper for assigning secure app metadata roles
- `types/database.ts`: typed database contract

Auth roles are stored in Supabase Auth `app_metadata.role`.

Supported roles:

- `super_admin`
- `admin`
- `client`
- `team_member`

## Architecture

This scaffold is intentionally tenant-aware and configuration-driven. Public website content, admin modules, client portal data, services, packages, reports, invoices, and project status are modeled as editable data rather than hardcoded UI assumptions.
