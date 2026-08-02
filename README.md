# Scan → Cinematic Reveal — Premium Invite Demo

Built from your uploaded ceremony reel. This is a working, static "Premium tier"
showcase you can open directly or deploy — no build step required.

## What's inside
- `index.html` — all 10 sections: hero, countdown, story, details, itinerary,
  gallery, RSVP, guest book, music toggle, footer
- `css/style.css` — the full design system (colors, type, layout, animation)
- `js/main.js` — GSAP ScrollTrigger scroll-scrub, countdown, lightbox, forms
- `assets/hero-scrub.mp4` — a 20s, 960px, silent cut of your reel, optimized
  for frame-by-frame scroll scrubbing (small file = smooth seeking)
- `assets/full-reel.mp4` — your full 71s reel, compressed with audio, used in
  the "Watch the Full Film" player in the Gallery section
- `assets/poster.jpg`, `story-bg.jpg`, `gallery-1/2/3.jpg` — frames pulled
  from your video, used as the hero poster, the Story section's cinematic
  background, and gallery tiles (this is the "image in another section
  background" you asked for — see `.story-bg` in `css/style.css`)

## How to view it
Just double-click `index.html`, or for the smoothest experience serve it locally:
```
cd site
python3 -m http.server 8000
```
then open `http://localhost:8000`.

## What to customize before sending to a client
1. **Names, date, venue, copy** — search `index.html` for "Ananya", "Rohan",
   "14 November 2026" and the venue text; all placeholder.
2. **`EVENT_DATE` in `js/main.js`** — drives both the countdown and the
   "Add to Calendar" button.
3. **Real photos** — swap `assets/gallery-*.jpg` with the couple's actual
   photos once available (currently using frames pulled from your reel).
4. **Ambient music** — drop an mp3 at `assets/ambient.mp3` to activate the
   music toggle in the top-right nav (currently wired but silent, since no
   track was provided).
5. **RSVP / Guest Book backend** — both forms are front-end only right now
   (see the `TODO` comments in `main.js`). Wire them to Supabase or Firebase
   per the stack notes below to persist real responses.
6. **Map embed** — replace the placeholder Google Maps query in the
   `#details` section with the real venue's embed link.

## Notes on the video
Your original upload was HEVC/H.265 at 1080p (110MB) — most browsers (Chrome,
Firefox, most Android devices) won't autoplay HEVC, and 110MB fails the
"loads in under 2s" premium bar. I transcoded two H.264 versions:
- a small, silent 960px/20s cut for the scroll-scrub hero
- a full-length compressed cut (~21MB) with audio for the film player

## Taking this to the full Next.js/Supabase stack
This static build proves out the animation engine and design language. To
turn it into the repeatable, multi-client product described in the brief:
- Port `index.html`'s sections into Next.js (App Router) components
- Keep GSAP + ScrollTrigger for the hero scrub and timeline fill
- Add Framer Motion for the RSVP/lightbox micro-transitions
- Connect RSVP + Guest Book to Supabase (two tables: `rsvps`, `wishes`)
- Extract the palette/type/layout tokens here into a shared theme so future
  clients only need new copy, photos, and 4–6 hex values to reskin

# wedding-invitation-site
