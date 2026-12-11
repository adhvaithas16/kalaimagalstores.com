# Kalaimagal Stores — prototype site

This is a static multi-page prototype. No payments, login, or database are
real yet — it's here so you can see how the pages, URLs, and cart fit
together before Firebase is wired in.

## Pages

| File                  | URL on GitHub Pages                          |
|------------------------|-----------------------------------------------|
| `index.html`           | `/` → redirects straight to `/home`          |
| `home.html`            | `/home`                                       |
| `category.html`        | `/category?c=School%20Books`                  |
| `viewproduct.html`     | `/viewproduct?p=maths-std-10`                 |
| `checkout.html`        | `/checkout`                                   |
| `account-rewards.html` | `/account-rewards`                            |

GitHub Pages serves `home.html` at `/home` automatically — no extra
config needed there. The `?c=` and `?p=` query strings are what make
`category.html` and `viewproduct.html` act like one template for many
pages, since Pages can't rewrite `/viewproduct_ncert`-style URLs on its
own. When you move to Firebase Hosting or your own domain, only the
`category.html`/`viewproduct.html` links need to change, to real clean
paths — everything else stays the same.

## Folder structure

```
index.html
home.html
category.html
viewproduct.html
checkout.html
account-rewards.html
css/style.css        — every page's styles, one file
js/data.js            — sample product list + courier/state data
js/cart.js             — cart, stored in the browser (localStorage)
js/layout.js           — shared header, banner, and cart drawer
```

## What's sample data (replace before going live)

- **`js/data.js`** — `PRODUCTS` is a hand-written array standing in for
  your Firebase `products` collection. Each product needs a `slug`
  (e.g. `maths-std-10`) — that's what `viewproduct.html?p=` uses to find
  it, so give every real product a unique slug in Firestore too.
- **Courier rates** in `data.js` (`COURIER_RATE`) are guessed zone
  prices. Swap in your real rate card.
- **UPI ID, QR code, and NEFT bank details** in `checkout.html` are
  placeholders — search that file for "replace" to find them.
- **Account/rewards data** in `account-rewards.html` is sample orders,
  not real Firebase data.

## What already works

- The cart is shared across every page via `localStorage`, so adding a
  book on the home page and going to checkout keeps it.
- The checkout estimates a courier fare from parcel weight + the state
  you pick, and gives free shipping above ₹999.
- The whole flow (browse → category → product → cart → checkout →
  confirmation) works end-to-end with the sample data.

## Testing locally

Opening `home.html` by double-clicking it works fine, since every link
is relative. If you want the exact clean URLs GitHub Pages gives you,
run any static server from this folder, e.g. `npx serve .` or Python's
`python -m http.server`, and visit `http://localhost:PORT/home`.
