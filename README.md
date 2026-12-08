# EverAfter

A website for a wedding and events planner serving Metro Manila, Tagaytay and destination events. Built by [REZO](https://rezodev.site) as a portfolio piece.

**This is a showcase, not a real business.** The events, couples, suppliers, testimonials, prices and contact details are samples. Photos are from Unsplash ([credits](public/photos/CREDITS.md)).

## What's on the site

| Page | What it does |
|---|---|
| `/` | Photo crossfade hero, featured events, services and packages |
| `/events` | Portfolio with animated filters |
| `/events/[slug]` | Magazine-style case study: story, colour palette, supplier credits and a lightbox (arrow keys, Esc, swipe) |
| `/packages` | Three planning tiers in PHP, a comparison table and a 12-month planning timeline |
| `/inquire` | Six-step inquiry form with a custom calendar and a summary before sending |

The inquiry form checks answers at each step, keeps them through a page refresh and checks them all again on the server.

## Built with

Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4. There is no database and no UI library.

## Run it

You need Node.js 22.18 or newer, because the tests run TypeScript files directly.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | Does |
|---|---|
| `npm run build` | Production build |
| `npm run lint` | Lint the code |
| `npm test` | Test the date and form-checking logic |

## Sending inquiries by email

Without any setup, the form validates and confirms on screen but **sends and stores nothing**. To receive inquiries by email through [Resend](https://resend.com), create `.env.local`:

```bash
RESEND_API_KEY=your_key
INQUIRY_TO=you@example.com
# optional, once you have verified a domain
INQUIRY_FROM="EverAfter <hello@yourdomain.com>"
```

Before using it for real clients, add storage and rate limiting. Nothing is saved, so if an email fails and the visitor doesn't retry, the inquiry is lost. Nothing stops spam either.

## Where to change things

| To change | Edit |
|---|---|
| Contact details, page links, services | `src/data/site.ts` |
| Events and their photos | `src/data/events.ts` |
| Prices and the timeline | `src/data/packages.ts` |
| Colours | `src/app/globals.css` |
| Fonts | `src/app/layout.tsx` |
| Logo | `src/components/Logo.tsx` (files for elsewhere in `brand/logo/everafter-flourish-*`) |

## Credits

An Ozer company. Website by [REZO](https://rezodev.site).
