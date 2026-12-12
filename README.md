# NIRAAVI storefront storefront

The storefront of **NIRAAVI storefront**, created by Theja's Kingdom (TK) from the Build Studio store kit. TK builds it and serves it at
`/shop/niraavi` (and on the store's own domain once one is connected); cart, checkout, payments, tax and orders stay in TK.

## How it goes live

1. A change reaches this repository (a commit to `main`, a pull request merged, or "Change with AI" in TK).
2. In TK, **Stores → NIRAAVI storefront → Storefront → Storefront UI**: *Pull latest and build* (or the push webhook) builds it on TK's server in a
   throw-away container (`npm ci`, `npm run check` with `BASE_PATH=/shop/niraavi`) and runs the quality gates (Lighthouse, axe, links).
3. The build becomes a new version with a private preview. **Request publishing**; a workspace owner approves it in the Approval Center.
   Nothing is public before that.

## What lives where

| Path | What it is |
|---|---|
| `content/site.json` | brand (name, colours, font preset, corner radius, logo), SEO, navigation, home sections, footer, contact |
| `content/pages.json` | about page, FAQ and policy pages (TK serves the store's real policies at `/shop/niraavi/policies/…`) |
| `content/commerce.json` | currency, delivery messages; `checkout.mode` is `tk` (TK's hosted checkout through `/api/store/niraavi/`) — keep it |
| `content/products.json`, `content/collections.json`, `public/img/catalogue/` | **regenerated from TK's catalogue at every build**: change products, prices and images in TK, not here |
| `app/`, `components/`, `lib/` | the site's code (Next.js 16 static export) |

`npm run content:check` validates the content files; every build runs `npm run check` (content check, types, lint, build).

## Working on it locally

```sh
npm ci
npm run dev                       # http://localhost:3000
BASE_PATH=/shop/niraavi npm run build   # what TK builds (static files in out/)
```

Rules: no secrets in this repository (TK never publishes `.env` or key files), no inline `<script>` that cannot be moved into a file,
no requests to other sites (the shop's content security policy blocks them), images as files under `public/`.
