# GiftTree — premium Christmas gift tree experience

GiftTree is a React + TypeScript + Vite application scaffold with a polished English-language landing page, customizable tree creation, share-style tree routes, gift submission, locked-date gift reveal, and responsive styling.

## Important persistence note

**Out of the box this is a local demo:** trees and gifts are saved in the browser's `localStorage`. This allows the main flows to be tried immediately, but another visitor/device will not see that data. The included Supabase client placeholder and SQL schema are a starting point for shared public production data; the Supabase CRUD, guest-gift Edge Function, auth pages, owner dashboard, moderation and admin workflows still need to be connected before public launch. Do not claim this scaffold is production-ready until those integrations and security reviews are completed.

## Requirements

- Node.js 20+ recommended
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL Vite prints (typically `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

## Optional Supabase setup

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local`.
3. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. Run `supabase/schema.sql` in the Supabase SQL editor.
5. Implement server-side/Edge Function endpoints for guest gift submission, rate limiting, date-locked message delivery, access-code verification and moderation. Keep service-role keys server-side only.

The schema intentionally does **not** allow anonymous direct gift inserts or publicly readable gift messages. A server-side function is required to safely accept messages and return only lock-safe metadata until unlock date.

## Files

- `src/App.tsx` — app routing/state orchestration
- `src/pages/HomePage.tsx` — homepage sections
- `src/pages/TreePage.tsx` — individual tree display and gift grid
- `src/components/TreeArt.tsx` — tree visual and gift placements
- `src/components/CreateTreeModal.tsx` — create-tree form
- `src/components/SendGiftModal.tsx` — gift composer
- `src/components/GiftRevealModal.tsx` — date-locked reveal interaction
- `src/lib/storage.ts` — local demo persistence
- `src/lib/supabase.ts` — optional Supabase client
- `src/styles/global.css` — responsive design system
- `supabase/schema.sql` — initial database schema and RLS policies

## Current limitations

- Local demo data is browser-specific and can be cleared by the browser.
- The username route works on local Vite fallback; configure SPA rewrites when deploying.
- Authentication, full owner dashboard, shared database reads/writes, Edge Functions, QR code, Open Graph dynamic cards, production anti-abuse controls and admin role are not yet implemented.
- Use only licensed/original artwork. This version uses CSS/SVG-style original tree art and remote Google Fonts.
