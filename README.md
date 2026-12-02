# MÂM NHÀ — Website Draft

Frontend demonstration for a multi-kitchen home-meal marketplace. It is not a production ordering service.

## Run locally

```powershell
npm.cmd install --include=dev
npm.cmd run dev
```

Open `http://127.0.0.1:5173/M-M-C-M/`.

## Build

```powershell
npm.cmd run build
```

## Prototype boundaries

- Kitchen, dish, price, availability and order data are labelled `Dữ liệu minh họa`.
- A cart supports products from one kitchen only.
- Checkout produces a browser-local simulated order; no payment, delivery request, or actual order is sent.
- The current visual food/kitchen art is an intentional graphic placeholder, not food photography.

## Routes

The app uses hash routing for static-host compatibility:

- `/#/`
- `/#/kham-pha`
- `/#/bep/bep-nang-demo`
- `/#/mon/ca-kho-demo`
- `/#/gio-hang`
- `/#/xac-nhan-don`
- `/#/don-minh-hoa/demo-order`

## Deployment

The project builds to `dist/` with the `/M-M-C-M/` base path for GitHub Pages. The published site is `https://benzenzz.github.io/M-M-C-M/`. The GitHub Actions workflow in `.github/workflows/deploy.yml` builds and deploys `dist/` on pushes to `master`. Repository Pages source should be **GitHub Actions**.

The app uses hash routing, so refreshes on its nested app routes stay on the static-host index page.
