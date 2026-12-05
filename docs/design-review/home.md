# Design review: photos and home page

Status: photos removed from the site for now, pending new images from the owner.
Branch: `development`.

## 1. Photo audit

The owner feels many photos look "cranky". Findings from reviewing the originals:

| File | Where it was used | Notes |
| --- | --- | --- |
| `landingHero.jpeg` | Home hero background | Harsh orange soil, saturated green, muddy under the dark overlay. |
| `services-market-linkage-vendors.jpeg` | Home marketplace, Services card | Looks AI-generated: uniform faces and produce, high saturation, busy background. |
| `home-cta-peanut-harvest.jpeg` | Home closing band | Farmer cropped at the right edge, red checked shirt clashes with the palette, soft at display size. |
| `about-hero-woman-maize-bean-rows.jpeg` | About hero | Background, overlay makes it dark and muddy. |
| `new_zachary_footer.jpeg` | About founder portrait | Founder photo; crop and lighting to be reviewed. |
| `services-hero-kale-farm.jpeg`, `partner_hero.png`, `marketplace-box.png` | Services, Partners and Store heroes | Heavy overlays; photos mostly hidden. |

Brief for replacement photos: natural daylight, unretouched, real Kenyan farms and markets, faces not cropped at the edge, muted colour that sits with the palette (`#4B5320` olive, `#0C2618` dark green, `#F5F0E8` paper).

## 2. What was removed (restorable)

Photos were removed from code; the files remain in `public/images/` so they can be restored.

- Hero backgrounds replaced with a dark green gradient: About, Services, Partners, Store, Home.
- Home: shelf product photo (avocado), marketplace photo, closing-band photo.
- About: founder portrait and the wide community photo.
- Services: card photos and closing-card photo. Cards without a photo show a faded botanical sprig.
- Store: product photo for Hass avocados (the card falls back to the product name).

The logo (`zedjahLogo.svg`) in the navbar and footer is kept. It is branding, not a photo.

## 3. Home page changes

- **Hero headline:** "Organic food, *grown with farmers, delivered direct.*"
  Subtitle: "Zedjah Organic Crowd Farms helps farmers grow clean food and brings it straight to your home."
  Other options considered:
  - "We grow organic food with farmers. You eat it fresh, fairly priced."
  - "From healthy soil to your table."
  - "Grow with the land. Eat what it gives."
- **From our shelf:** 4 across on desktop, 2×2 on tablet and phone. Fixed a bug where the filter used `organic honey` but the product id is `honey`, so only three products showed.
- **Marketplace:** headline "Zedjah Marketplace — *Shop straight from the farm.*", shorter copy, three one-line features. Removed the "100% Organic Certified" claim until it can be verified. The "Explore Marketplace" button now reads "Browse the shelf" to match the coming-soon message.
- **Empty space:** botanical line-art sprigs in the hero, the marketplace column and the closing band, at about 14% opacity.

## 4. Open decisions for the owner

1. Which hero headline to keep (see section 3).
2. Confirm the organic certification status before any "certified" wording returns.
3. New photos: send them and we will place them, one page at a time.
4. Whether the botanical art should also appear on the Partners page cards.

## 5. Known issues noted but not changed

- `src/app/services/ServiceCard.tsx` still expects a photo; nothing imports it.
- ESLint errors in `src/app/api/webhooks/paystack/route.ts`, `src/components/layout/Navbar.tsx` and `src/components/payments/PaystackCheckoutButton.tsx` (existing).
- The webhook route needs `RESEND_API_KEY` at build time (now provided in `.env.local`).

## 6. Update: photos restored (5 Dec 2026)

New photos were supplied and processed (resized and compressed, about 6 MB total) into `public/images`.

- Heroes: Home, About, Services, Partners and Store.
- Home: marketplace section (hands holding cherry tomatoes) and "Ready to grow with us?" band. Botanical art removed from the home page.
- About: founder portrait of Zachariah Mwangi; founder text restored to "Youth-led. Organic-first. Proudly Kenyan."
- Services: a photo on each of the seven service cards.
- Shop: a photo on every product. Thyme, mangoes, lemons and pawpaw were removed because no photos were available. "Sun-dried bananas" became "Bananas".
- Original uploads remain in `src/app/newImages` (not committed) until cleanup.
