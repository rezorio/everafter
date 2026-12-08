# Wedding and events planner website: build brief

> Decided 2026-12-08:
> - **Brand name:** EverAfter
> - **Based in / serves:** Metro Manila, Tagaytay and destination events
> - **Contact email / Instagram / Messenger:** sample placeholders only (see `src/data/site.ts`)
> - **Backgrounds (approved):** photo crossfade hero; paper (12) on ivory and blush sections; one blurred reception photo (19) behind the inquiry call to action; plain ink for dark bands and footer
> - **Official logo:** Inlay Flourish (Imperial Script lettering inside a solid infinity). On the site: `src/components/Logo.tsx` (`onDark` on ink or photos). Files for elsewhere: `brand/logo/everafter-flourish-*`. The other files in `brand/logo` are unused options.
> - **Progress:** steps 1 to 6 of the build order done (home hero photos are `public/photos/hero-1..4.jpg`; `portrait`, `candlelight` and `minimal` are for the intro, call to action and vibe cards)

## What this is

A showcase website for a wedding and events planning brand owned by **Ozer** (the parent company). It's built by REZO (rezodev.site) as a portfolio piece. When a planner, coordinator, photographer or venue owner sees it, they should think: "This could be my website, and it looks expensive."

- The brand comes first. Ozer appears only as a small "An Ozer company" line in the footer.
- Footer credit: "Website by REZO", linking to https://rezodev.site.
- Be honest. The portfolio events are styled sample stories, with no real couples' names or faces presented as real clients. Use photos licensed for this (Unsplash) and first-name-only sample couples. Testimonials are marked as sample content.

## Who the customer is

Engaged couples (mostly 25–35), parents planning a debut, and HR or marketing teams planning corporate events. They're emotional and visual: they decide with their eyes first, then check packages and availability. They browse on Instagram first, so the site has to feel just as beautiful, then make inquiring easy.

## Brand identity

The feeling: **elegant, editorial and romantic, but modern.** Like a printed wedding magazine, not a template with pink flowers.

| Token | Value | Use |
|---|---|---|
| Ivory | `#FBF8F3` | page background |
| Ink | `#141414` | text, dark full-bleed sections |
| Champagne | `#B8985A` | one accent: thin rules, small caps labels, the main button |
| Blush | `#E9CFC8` | soft section backgrounds |
| Stone | `#8C857B` | secondary text |

- **Fonts:** Cormorant Garamond for headings (large, light weight, with italics used on purpose), Jost for body text and small-caps labels with letter spacing.
- **Layout:** magazine-style. Use full-bleed photos, asymmetric two-column spreads, huge serif headlines, thin 1px champagne rules and a lot of empty space.
- **Logo direction:** a refined wordmark in Cormorant with a small monogram for the favicon. Make it as an SVG.
- **Imagery:** real-looking event photography (ceremony details, tablescapes, venues, candid moments), with a consistent warm, soft grade across all photos.
- **Voice:** warm and assured. "Your day, without the stress", not "We offer comprehensive event solutions".

## Stack: Next.js (App Router) + TypeScript + Tailwind

**Why:** this site is heavy on photos, and `next/image` gives automatic resizing, lazy loading and blur placeholders, which is critical when 40+ photos would otherwise make it slow. Each portfolio event gets its own page generated from one data file (dynamic routes), and the inquiry form posts to an API route that checks the input on the server. **No database:** the inquiry is checked and confirmed, then sent by email if a `RESEND_API_KEY` is set, otherwise only confirmed on screen. Note this in the code as a `shortcut:` comment.

## Pages

1. **Home**
   - Full-screen hero: a slow crossfade between 3–4 photos (or one muted looping video) with a big serif headline and a "Plan your event" button.
   - Intro spread: the planner's philosophy, with one portrait.
   - Featured events: 3 large cards linking to the case-study pages.
   - Services overview: Weddings, Debuts, Corporate, Milestone birthdays.
   - Packages teaser, sample testimonials, and an inquiry call to action.
2. **`/events`:** the portfolio grid with filter chips (All, Weddings, Debuts, Corporate, Birthdays). Filtering animates smoothly.
3. **`/events/[slug]`:** a case study for each event (at least 4). It includes a hero photo, a short story, quick facts (venue, guest count, theme), a **colour palette strip** of the event's actual colours, a photo gallery with a lightbox, and a supplier credits list (sample names).
4. **`/packages`:** 3 planning tiers in PHP (Day-of coordination, Partial planning, Full planning), plus a comparison table of what's included.
5. **`/inquire`:** the multi-step inquiry form (the star feature, see below).
6. **Footer:** Instagram, email, area served, "An Ozer company", "Website by REZO".

## The features that make it portfolio-worthy

### 1. Multi-step inquiry form (`/inquire`)
The form feels like a conversation, not a form. It has 6 steps with a progress bar:
1. Event type (picture cards).
2. Date (a date picker; for a past date, show "Pick a future date") and venue status (booked or still looking).
3. Guest count (a slider).
4. Budget range (chips, in PHP).
5. **Vibe:** pick 2–3 moodboard images (Classic, Garden, Modern minimal, Rustic, Glam, Beach).
6. Contact details (name, email, mobile, preferred contact method).

At the end there's a **summary card** ("A garden wedding for ~120 guests on March 14, 2027…") with edit links for each step, then submit. Answers are checked in each step and again in `/api/inquire`. Progress survives a page refresh (`sessionStorage`). The Back and Next buttons and the Enter key all work.

### 2. Planning timeline
An interactive section on the home or packages page: "Your 12 months to the big day". It's a horizontal (on mobile, vertical) timeline from 12 months out to the day itself, and each milestone opens a short "what we handle" note. It shows clients the planner's process.

### 3. Editorial case studies
Each event page reads like a magazine feature, with an image lightbox (keyboard arrows, Esc to close, swipe on mobile) and the colour palette strip. This is the page that sells the planner.

### 4. Gallery performance
40+ photos and the site still loads fast: blur placeholders, correct `sizes`, priority only on the hero image, and lazy loading for everything else.

## Quality bar (definition of done)

- [ ] It looks like a premium brand at 375px, 768px and 1440px, with typography that holds up on mobile (headlines scale with `clamp()`).
- [ ] Lighthouse scores of 90+ in Performance, Accessibility, Best Practices and SEO, on mobile, even with the galleries.
- [ ] The lightbox and the multi-step form work fully with the keyboard. Focus moves properly between steps and is trapped in the lightbox.
- [ ] SEO: a title and description for each page (case studies too), an Open Graph image for each event, `EventPlanner` / `LocalBusiness` JSON-LD, sitemap and robots.txt.
- [ ] Motion is slow and elegant: fades and gentle parallax, never bouncy. It respects `prefers-reduced-motion`.
- [ ] No console errors. `npm run build` passes.
- [ ] Deployed on Vercel, with its own GitHub repo.
- [ ] Screenshots (hero, a case study, the inquiry steps, the summary card, mobile) are ready for the rezodev.site portfolio card.

## Build order for Claude

1. Set up the Next.js project, Tailwind with the brand tokens above, the fonts and the logo SVG.
2. Create the events data file (`src/data/events.ts`) with 4+ sample events, plus the photos.
3. Build the home page, all sections, with real copy.
4. Build `/events` with filters, then `/events/[slug]` with the lightbox.
5. Build `/packages` and the planning timeline.
6. Build `/inquire` and `/api/inquire`.
7. Polish: motion, image performance, SEO and accessibility pass, then a Lighthouse check.
8. Deploy to Vercel.

Stop after each step and show the user the result in the browser before moving on.

## Out of scope

A client login or portal, payments, a CMS, a blog, a booking calendar with real availability.
