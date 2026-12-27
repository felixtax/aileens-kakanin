# Aileen's Kakanin — ordering site

Static GitHub Pages site for Aileen's Kakanin (House of Homemade Kakanin), Beverly, Edmonton.
Pickup only · Cash or Interac e-Transfer · Orders via WhatsApp 587-501-1927.
No Cloudflare, no card payment, no backend.

Live site: https://felixtax.github.io/aileens-kakanin/

## Files
- `index.html` — the whole site (menu, combos, seasonal, cart, WhatsApp checkout).
  Menu/combo prices live in the `MENU`, `COMBOS` and `SEASONAL` arrays in the script at the bottom.
- `ready-today.json` — Ready Today items (see below).
- `images.js` — Aileen's Facebook photos (used with her permission), optimized and embedded
  as data URIs because GitHub snapshot pushes are text-only. To swap in a better photo,
  replace that key's value with a new data URI or a relative file path (e.g. `images/biko.jpg`
  if real image files are added to the repo later).

## Update Ready Today
Edit `ready-today.json`. Empty list `[]` shows "No ready items today".
Example with items:

```json
[
  {
    "name": "Suman Malagkit",
    "details": "6 pcs, banana-leaf wrapped",
    "price": 10,
    "quantity": 4,
    "pickupNote": "Ready now, pickup today in Beverly",
    "image": ""
  }
]
```

- `quantity` 0 (or removing the item) hides it / marks it sold out.
- `image` can be a data URI or a file path; leave `""` for no photo.
- Commit the change to `main`; GitHub Pages updates in about a minute.

## Update prices / menu
Edit the `MENU` / `COMBOS` / `SEASONAL` arrays in `index.html` and commit to `main`.

## Notes / to confirm with Aileen
- Prices were read from her Facebook menu boards; final price check with Aileen still pending.
  In particular Bibingkang Malagkit is listed $12/tub (one older post said $13).
- Photos are the high-resolution copies from Aileen's Facebook page (logo 1913px, cover
  1702px, menu/combo boards 848px, product photos up to 2048px), cropped per product and
  optimized to WebP in `images.js` (~1.3 MB total).
- Exact pickup address is intentionally NOT published; Aileen shares it when she confirms an order.
- The admin page (orders inbox, Ready Today editing) lives in the Muse draft, not in this repo.
