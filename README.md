# DailyTrade Journal

Personal trading journal web app + installable PWA. Log trades, track P/L, and
build a visual "journey" of your trading progress (equity curve, milestones,
daily reflection journal).

## Stack

- Vite + React + TypeScript + Tailwind CSS
- Supabase (Postgres + Auth + Storage)
- react-router-dom, @tanstack/react-query, react-hook-form + zod, recharts
- vite-plugin-pwa

## Setup

1. Install dependencies:

   ```
   npm install
   ```

2. Create a Supabase project, then run the SQL in `supabase/migrations/` (in
   order) against it via the Supabase SQL Editor:
   - `0001_init.sql` — tables, RLS policies, auto-profile trigger
   - `0002_storage_buckets.sql` — `avatars` and `trade-screenshots` buckets

3. Copy `.env.example` to `.env.local` and fill in your Supabase project's URL
   and **anon public** key (Project Settings → API). Never put the
   `service_role` / secret key in this file — it gets bundled into client-side
   JS.

   ```
   cp .env.example .env.local
   ```

4. Run the dev server:

   ```
   npm run dev
   ```

## Build

```
npm run build
npm run preview
```

`npm run build` outputs a static site to `dist/` (including the PWA service
worker and manifest) that can be served by any static host or reverse proxy.
