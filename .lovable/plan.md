# Stacks landing page — ugly.cash-inspired redesign

Rebuild stacks.spot as a single bold landing page, styled after ugly.cash, using the real Stacks content and product cutouts.

## Look and feel
- Off-white background, pure black text, huge condensed all-caps headlines (Anton-style display font) paired with a clean sans (Inter) for body copy.
- Floating pill nav at top: STACKS wordmark (from stacks.spot logo), social icons, "Claim your username" button with an animated gradient border like ugly.cash's "Get the APP".
- Sticker-collage accents: product cutouts tilted and layered over the headline, like ugly.cash's ticket stickers.
- Punchy accent colours (hot pink, lime, yellow) used sparingly on badges and highlights.

## Sections (copy from stacks.spot)
1. Hero: "SAVE WHAT CATCHES YOUR EYE." giant headline, subline about saving from shopping sites, social apps, photos or barcodes, then a phone mockup showing a "Beanies" stack by Aliva Yakatori.
2. Interactive cutout board ("Messy Suzy" style): scattered product cutouts (beanies, lamp, Samba shoe, cap, coffee machine) with small circled numbers; users can drag them, click to pop/wiggle and add them to a stack counter. Caption: "Click around to see how Stacks works ↗".
3. "How Stacks works" — 3 cards: Save, Stack, Share, each with a cutout image and short copy.
4. "Everything you find, together." big headline with a slowly scrolling marquee of cutouts.
5. Final call to action: "Claim your username ↗" + footer.

## Animations and clicking
- Headline words slide/scale in on load; stickers drop in with spring bounce.
- Cutouts float gently, tilt toward the cursor on hover, squish on press, and are draggable.
- Sections reveal on scroll; phone mockup lifts with parallax.
- Buttons have a press-down "squish" effect.

## Technical details
- New TanStack Start web app; single route, framer-motion for springs, drag and scroll reveals.
- Product cutouts and logo downloaded from stacks.spot/assets and uploaded via Lovable Assets.
- "Claim your username" links to https://stacks.spot/waitlist for now (no database).
- Fonts via Google Fonts: Anton + Inter.
