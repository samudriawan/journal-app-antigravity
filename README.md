# Crypto Trading Journal 📊

**This project is built using Anti Gravity**

A sleek, premium, and lightning-fast cryptocurrency trading journal built with Next.js 14+ and Supabase. Designed for traders who need a beautiful, no-nonsense interface to log and track their performance.

![Dark Mode UI](public/screenshot.png)

## ✨ Features

- **Premium Aesthetics:** Aggressive dark-mode design with glassmorphism, tailored gradients, and smooth micro-animations using Tailwind CSS.
- **Dynamic Metrics Dashboard:** Real-time calculation of your Total PnL, Win Rate, and Best Trades.
- **Advanced Trade Logging:** Log pairs, Entry Price, Quantity, Leverage, and PnL.
- **Auto-Calculations:** The app automatically calculates your trade `Size / Value` based on your `(Entry Price * Quantity) / Leverage`.
- **Full CRUD:** Server Actions allow for instant, optimistic UI updates when adding, editing, or deleting trades.
- **Docker Ready:** Comes with a fully optimized multi-stage `Dockerfile` and `docker-compose.yml` for instant self-hosting.

## 🚀 Built With

- **Frontend Framework:** Next.js (App Router, Server Actions, TypeScript)
- **Styling:** Tailwind CSS v4 + Lucide React Icons
- **Backend & Database:** Supabase (Serverless PostgreSQL)

---

## 💻 Getting Started (Local Development)

### 1. Database Setup (Supabase)

Create a new project in [Supabase](https://supabase.com/) and run the following in the SQL Editor to generate the necessary `trades` table:

```sql
create table public.trades (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  pair text not null,
  type text not null,
  size numeric not null,
  entry_price numeric,
  qty numeric,
  leverage numeric,
  pnl numeric,
  notes text
);

-- Enable Row Level Security (RLS)
alter table public.trades enable row level security;

-- Create policy for open access (Update this for production security!)
create policy "Enable full access for all users" on public.trades
  for all using (true) with check (true);
```

### 2. Environment Variables

Create a `.env.local` file in the root directory and add your Supabase keys:

```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 3. Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your journal.

---

## 🐳 Self-Hosting with Docker

You can easily self-host this application using Docker Compose. Ensure you have your `.env.local` file configured in the root directory.

```bash
docker-compose --env-file .env.local up -d --build
```

The app will compile as a heavily optimized standalone Next.js instance and will be accessible natively on port `3000`.

---

## 🌐 Deploying to Vercel (Managed Hosting)

For the easiest cloud-hosted experience:

1. Push this repository to GitHub.
2. Import the project into [Vercel](https://vercel.com/).
3. Add your `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` as Environment Variables in Vercel.
4. Hit Deploy!

## 📝 License

This project is open-sourced under the MIT License.
