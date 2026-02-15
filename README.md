# CraftWeb — Premium Web Development Agency Website

## Features
- Single-page animated experience (SPA)
- Next.js (App Router), TypeScript, Tailwind CSS
- Framer Motion, GSAP, Lenis for smooth animations
- i18next: English, Russian, Uzbek (animated switcher)
- MongoDB backend for orders
- JWT authentication for admin panel
- Admin dashboard with protected route
- Telegram/Instagram integration for orders
- Fully responsive, dark theme, premium UI

## Getting Started

1. **Install dependencies:**
	```bash
	npm install
	```
2. **Set up environment variables:**
	- Copy `.env.local` and set your `MONGODB_URI` and `JWT_SECRET`.
3. **Run the development server:**
	```bash
	npm run dev
	```
	Open [http://localhost:3000](http://localhost:3000) to view the site.

4. **Deploy to Vercel:**
	- Push to GitHub and connect your repo to Vercel.
	- Set the same environment variables in Vercel dashboard.

## Folder Structure
- `src/app/components/` — All UI components
- `src/app/api/` — API routes (orders, auth)
- `src/models/` — Mongoose models
- `src/lib/` — Database connection
- `src/i18n/` — i18next config

## Customization
- Update translations in `src/i18n/config.ts`
- Update admin email in `src/app/api/auth/[...nextauth]/route.ts`
- Update Telegram/Instagram links in `OrderContact.tsx`

---

© CraftWeb Agency. All rights reserved.
