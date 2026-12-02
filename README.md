# MÂM NHÀ — Website Draft

Frontend demonstration for a multi-kitchen home-meal marketplace. It is not a production ordering service.

## Run locally

```powershell
npm.cmd install --include=dev
npm.cmd run dev
```

Open `http://127.0.0.1:5173/`.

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

## Deployment

The project builds to `dist/` with relative asset paths, so the hash-routed app can be hosted at a domain root or a GitHub Pages project path. The GitHub Actions workflow in `.github/workflows/deploy.yml` builds and deploys `dist/` on pushes to `main` or `master`. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

Publishing still requires a GitHub repository and authenticated access to push this project. The current workspace has no configured remote.
