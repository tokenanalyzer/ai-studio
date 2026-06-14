# Ai Studio — by Rectangle Pvt Ltd

A production-ready, full-stack AI Studio platform built with React + Vite + Tailwind CSS + GSAP + Framer Motion, connected to a Supabase backend.

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 18, Vite 5 |
| Styling | Tailwind CSS 3, custom orange glow system |
| Animation | GSAP 3 + ScrollTrigger, Framer Motion |
| Routing | React Router v6 |
| Backend | Supabase (PostgreSQL + Auth + RLS) |
| Deployment | Replit static deploy |

## Pages

- `/` — Home (Hero, AI Sprint, Services, Warp Speed, Team, Lead Form, Footer)
- `/about` — About page (Values, Team, Stats)
- `/privacy` — Privacy Policy
- `/admin` — Secure Admin Panel (Blogs CRUD, Leads view, Media)

## Environment Variables

Set these in Replit Secrets (never commit to git):

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-public-anon-key
```

## Supabase Schema

Run `supabase_schema.sql` in Supabase Dashboard → SQL Editor to create:
- `blogs` table (with RLS)
- `leads` table (with RLS — public insert, admin-only read)
- `admin_users` table

Admin login: Create a user in Supabase Dashboard → Authentication → Users, then log in at `/admin`.

## Run Locally

```bash
npm install
npm run dev        # dev server on port 5000
npm run build      # production build
```

## Contact

- Email: adilstudio428@gmail.com
- WhatsApp: +91 9967873413
- X: [@Husain3413](https://x.com/Husain3413)
- LinkedIn: [Adil Hussain](https://linkedin.com/in/adil-hussain)
- GitHub: [tokenanalyzer](https://github.com/tokenanalyzer)

**Powered by Rectangle Pvt Ltd**

## User Preferences

- Orange glow (#f97316) is the primary accent throughout the site
- All external links must open in `_blank` with `rel="noopener noreferrer"`
- WhatsApp input fields use `type="tel"` and `inputMode="numeric"` (no alphabets)
- Admin panel accessible only at `/admin` with Supabase auth
- Keep existing public assets in `/public` — never delete them
