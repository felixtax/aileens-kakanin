# Aileen's Kakanin — ordering site

Static GitHub Pages site for Aileen's Kakanin (House of Homemade Kakanin), Beverly, Edmonton.
Pickup only · Cash or Interac e-Transfer · Orders via WhatsApp or SMS 587-501-1927.
No Cloudflare, no card payment, no backend.

Live site: https://felixtax.github.io/aileens-kakanin/

## Files
- `index.html` — the site (square clickable pictures, product detail sheet with
  swipeable photo gallery, cart, WhatsApp/SMS checkout, smooth tap animations).
- `products.js` — menu/combo/seasonal data: names, descriptions, prices and
  `pictures` (up to 5 per product, main picture first).
- `admin.html` — admin editor: name, details, prices/sizes, hide/show,
  pictures (up to 5) and Ready Today items (see below).
- `ready-today.json` — Ready Today items (see below).
- `images.js` — Aileen's Facebook photos (used with her permission), optimized and embedded
  as data URIs because GitHub snapshot pushes are text-only. To swap in a better photo,
  replace that key's value with a new data URI or a relative file path (e.g. `images/biko.jpg`
  if real image files are added to the repo later).

## Update Ready Today
Easiest: open `admin.html`, tap the **Ready Today** tab, add/edit items
(name, details, price, quantity left, pickup note, up to 5 pictures),
tap **Download ready-today.json**, and send that file to Pablo/Muse to commit.
Or edit `ready-today.json` directly. Empty list `[]` shows "No ready items today".
Example with items:

```json
[
  {
    "name": "Suman Malagkit",
    "details": "6 pcs, banana-leaf wrapped",
    "price": 10,
    "quantity": 4,
    "pickupNote": "Ready now, pickup today in Beverly",
    "images": []
  }
]
```

- `quantity` 0 (or removing the item) hides it / marks it sold out.
- `images` holds up to 5 pictures (main first; data URI, `images.js` key or
  file path). The older single `"image"` field still works.
- Commit the change to `main`; GitHub Pages updates in about a minute.

## Edit products: name, details, prices, sizes, pictures
Every product, combo and seasonal item has a `pictures` list in `products.js`
(max 5, main picture first; entries are `images.js` keys, file paths, or data URIs).
Customers tap a square picture to open the product sheet and swipe through its pictures.

Easiest way — the admin editor:
1. Open `admin.html` on the live site (https://felixtax.github.io/aileens-kakanin/admin.html).
2. Pick a product. Change its **name** and **details**, tick/untick
   **Show this product on the site**, and edit **sizes & prices** (add/remove
   sizes, at least one stays; prices are CAD, 0 or more). Seasonal items edit
   their price text (e.g. `$10 / 6 pcs`).
3. Pictures: add from the phone (auto-resized), remove, or reorder so the best
   photo is #1 (Main). Max 5 is enforced; preview is square, exactly how
   customers see it.
4. Tap **Download updated products.js** and send that file to Pablo/Muse, who commits
   it to `main`. Edits do NOT go live until that file is published — there is no
   backend/Cloudflare, and no password is stored in this repo.

Direct way: edit the `pictures` arrays in `products.js` (add an `images.js` key,
a relative path like `images/biko.jpg`, or a data URI), keep ≤5 per product,
main first, and commit to `main`.

Ready Today pictures: in `ready-today.json`, use `"images": ["...", "..."]`
(up to 5, main first; data URI or path) or the older single `"image"` field.

## Update prices / menu (direct way)
Edit `products.js` (`menu` / `combos` / `seasonal` arrays: `name`, `desc`,
`variants` as `[size, priceCAD]`, seasonal `price` text, `hidden: true` to hide)
and commit to `main`. Or use `admin.html` above.

## Notes / to confirm with Aileen
- Prices were read from her Facebook menu boards; final price check with Aileen still pending.
  In particular Bibingkang Malagkit is listed $12/tub (one older post said $13).
- Photos are the high-resolution copies from Aileen's Facebook page (logo 1913px, cover
  1702px, menu/combo boards 848px, product photos up to 2048px), cropped per product and
  optimized to WebP in `images.js` (~1.3 MB total).
- Pickup address (11809 41 Street NW, Edmonton, AB T5W 2L9) is published on the site at Pablo's direction and linked to Google Maps.
- Orders inbox / live Ready Today editing lives in the Muse draft, not in this repo.
  `admin.html` here is a local editor (products + Ready Today) that exports
  `products.js` / `ready-today.json` for publishing.
