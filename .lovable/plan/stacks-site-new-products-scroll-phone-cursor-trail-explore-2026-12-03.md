# Stacks site — new products, scroll phone, cursor trail, Explore

## 1. New product cutouts
- Cut each item out of the three uploaded collages into its own transparent image (about 40 items): Diet Coke can, Sprite can, heart skateboard, disco ball, dice, green lighter, wet floor sign, "Call me if you get lost" patch, One Way sign, error windows, beetle, Coca-Cola cap, guitar, spray can, lemon, ace cards, Weird Street sign, sushi, Converse patch, navy sweater, white tee, socks, Onitsuka sneakers, Prada wallet, Tom Ford bottle, NY cap, football, earphones, Russell sweatshirt, navy shorts, Converse shoes, etc. Photo backdrops (people, street shots) are skipped.
- These replace the current stickers on the top of the page, the product board and the moving strip. The beanies stay only inside the phone, since that is the real "Beanies" stack.

## 2. Phone that fills up as you scroll
- The phone stays pinned on screen while you scroll a tall section.
- Beanies fly in from around the page and land in their grid spots one by one as you scroll.
- The screen matches your screenshots: big bold "Beanies" title, Aliva Yakatori avatar, "Last update Sunday, September 27", a divider, then the 2-column beanie grid.
- Tapping a beanie opens the item view inside the phone: back button, large beanie, bold name (e.g. "Stüssy Skullcap"), a Brand / Stack info card, and a black "View at AFewVibe ↗" button. Back returns to the grid.

## 3. Cursor product trail
- Moving the mouse across the top of the page leaves a trail of random product cutouts that pop in, tilt and fade away, like ugly.cash. Off on touch screens.

## 4. Save / Stack / Share refresh
- Better products per card: Save = Converse shoes, Stack = Tom Ford + NY cap + wallet layered, Share = Diet Coke can (or similar playful item).
- New colours: electric blue, tangerine orange and deep green with white text, replacing pink/lime/yellow.

## 5. Font
- Switch headlines and body to SF Pro (Apple's system font), heavy weight with tight letter spacing like your app screenshots. Shows as SF Pro on Apple devices; other devices fall back to Inter, which looks close. Anton is removed.

## 6. Explore in the top bar
- Add "Explore" link to the menu bar. It goes to a new Explore page showing example stacks (Beanies, Weird Finds, Fit Check, Navy Basics), each a card with a cover collage. Clicking one opens that stack's grid, with the same item view on tap.

## Technical details
- Crop cutouts with Python (Pillow + rembg for background removal), check each, upload via lovable-assets to src/assets/cutouts/*.asset.json.
- Scroll phone: framer-motion useScroll on a ~300vh sticky section, per-item useTransform from scattered offsets to grid position.
- Item view: local state inside Phone with AnimatePresence shared layoutId transition.
- Cursor trail: pointermove throttled by distance, capped pool of ~20 absolutely positioned imgs.
- Font tokens in src/styles.css: --font-display/--font-sans = "-apple-system, BlinkMacSystemFont, 'SF Pro Display', Inter, sans-serif"; Inter via Google Fonts as fallback.
- New route src/routes/explore.tsx with stack data in a shared src/lib/stacks.ts; nav Link to /explore.
