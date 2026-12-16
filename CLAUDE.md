# MÂM NHÀ — Project Instructions

Vietnamese food marketplace prototype connecting office workers with multiple home-style kitchens.
Academic demo for midterm presentation — no real orders, payments, or delivery.

## Stack

- Vite 8.4 + React 19 + react-router-dom 7 (HashRouter)
- JavaScript with JSDoc type annotations
- CSS Modules + CSS custom properties (`src/styles/tokens.css`)
- Font: Montserrat for headings and body (design team's files, self-hosted woff2 in `src/assets/fonts/`; no Google Fonts)
- No backend, database, or authentication

## Brand Tokens

| Token | Value |
|---|---|
| Kem (page ground) | `#FBF3EA` |
| Đào nhạt (soft surfaces) | `#FBE3D0` |
| Đào | `#F6C9A8` |
| Cam (primary action fill, ink text on it) | `#F08A3C` |
| Cam gạch (brand accent; text variant `#B8461F`) | `#D9572B` |
| Nâu đất (headings; ink `#3A1F0E`) | `#643417` |
| Xanh lá (text variant `#4C7426`) | `#6E9A3C` |
| Heading font | `Montserrat` 700 |
| Body font | `Montserrat` 400/500/600/700 (same family as headings) |
| Border radius | 4px / 8px / 12px, pill token = 6px (Asian-minimal, no big rounding) |

All tokens are defined in `src/styles/tokens.css` as CSS custom properties.

## Routes

| Path | Page | File |
|---|---|---|
| `/` | Trang chủ | `src/pages/HomePage.jsx` |
| `/kham-pha` | Khám phá | `src/pages/DiscoveryPage.jsx` |
| `/combo-tuan` | Combo tuần (3–6 bữa trưa tự chọn ngày T2–T7, mặc định T2–T7, -10%; cart id `combo-tuan-<bếp>~012345` encodes the days, see `comboVariantId`) | `src/pages/WeeklyComboPage.jsx` |
| `/bep/:kitchenId` | Hồ sơ bếp | `src/pages/KitchenProfilePage.jsx` |
| `/mon/:productId` | Chi tiết món | `src/pages/ProductDetailPage.jsx` |
| `/gio-hang` | Giỏ hàng | `src/pages/CartPage.jsx` |
| `/xac-nhan-don` | Checkout mô phỏng | `src/pages/CheckoutPage.jsx` |
| `/don-hang/:orderId` | Xác nhận đơn | `src/pages/ConfirmationPage.jsx` |
| `/mo-bep` | Đăng ký mở bếp (seller signup, local state only) | `src/pages/SellerSignupPage.jsx` |
| `/bep-quan-ly` | Kênh người bán (per-kitchen sign-in: kitchen id + password, hashes in `src/data/sellerAuth.js`, session in sessionStorage; one kitchen per login, no kitchen switcher): `?muc=` tong-quan / don-hang / thuc-don / gian-hang / ho-tro (customer support requests routed by order → kitchen, handling status + reply saved in `mam-nha-ticket-status-v1` and shown in admin; request to MÂM NHÀ; cover photo saves at once and replaces the kitchen photo site-wide; sections in `src/components/seller/`; store info + menu edits in localStorage `mam-nha-seller-v1`, orders page state) | `src/pages/SellerDashboardPage.jsx` |
| `/tai-khoan` | Đăng nhập / đăng ký (`?che-do=dang-ky`; phone + password, SHA-256 hash in localStorage `mam-nha-users-v1`), tài khoản (Mâm Xu, voucher, đơn đã đặt) | `src/pages/AccountPage.jsx` |
| `/ho-tro` | Hỗ trợ khách hàng (FAQ + yêu cầu hỗ trợ, `?don=` prefills order) | `src/pages/SupportPage.jsx` |
| `/quan-tri` | Quản trị toàn sàn (đơn, bếp, món, đánh giá, hỗ trợ, voucher; page state only except vouchers: created and stopped codes in localStorage `mam-nha-vouchers-v1`, read by checkout and account via `liveVouchers()`; not linked publicly) | `src/pages/AdminPage.jsx` |
| `*` | 404 | `src/pages/NotFoundPage.jsx` |

## Mock Data (`src/data/demoData.js`)

- 5 fictional kitchens (Bếp Nắng, Bếp Xanh, Bếp Phố, Bếp Má Nấu, Bếp Quê Xứ Huế)
- 16 demo dishes across 4 categories (Mâm Kho, Mâm Chiên & Rim, Mâm Rau & Chay, Mâm Canh)
- 14 available + 2 unavailable (for testing)
- All records have `sourceType: 'demo'` and `demoDisclosure` text

## Cart Rules

- One cart = one kitchen. Never mix kitchens silently.
- Conflict dialog when adding from a different kitchen: "Giữ mâm hiện tại" / "Bắt đầu mâm mới".
- Persisted in `localStorage` key `mam-nha-demo-cart-v1`.
- Validated on load: drops invalid/unavailable items.
- Max quantity per item: 99. Note max length: 240 chars.
- A cart line = dish + paid add-ons (`ADD_ONS` in demoData: thêm cơm/trứng/rau, priced per portion); same dish with other add-ons is a separate line, keyed by `lineKey()`. Taste presets stay free.

## Design & UX Rules

- Never use AI-generated food images presented as real photography. One owner-approved exception (2026-12-13): the home hero tray `src/assets/hero/hero-tray-board.webp`, cut from the team's AI reference board.
- Public-facing copy: no "minh họa", "demo", "draft", "mô phỏng" labels (owner decision 2026-12-09). Keep Wikimedia photo credits in the footer (licence).
- Respect `prefers-reduced-motion` — no forced animations.
- Hover effects only inside `@media (hover: hover) and (pointer: fine)`.
- Touch targets minimum 44px.
- Responsive breakpoints: ≤1023px (tablet), ≤767px (mobile).
- Use native `<dialog>` for modals (showModal/close, Escape, backdrop click).
- Focus-visible outline: Turmeric Yellow `#F2B544`.
- Checkout collects illustrative name/phone/address only — no payment fields.
- Delivery fee shows "Báo khi bếp nhận đơn" (`DEMO_DELIVERY_FEE_TEXT`).

## Commands

```
npm run dev       # Vite dev server
npm run build     # Production build → dist/
npm run preview   # Preview production build
```

Build base path: `/M-M-C-M/` (GitHub Pages).

## Architecture Rules

- Do not migrate to Next.js or add a backend without explicit approval.
- Do not add dependencies without approval.
- Reuse existing components and patterns.
- Keep CSS Modules convention — no Tailwind, no styled-components.
- Keep HashRouter — required for GitHub Pages static hosting.

## Confirmed Decisions

- Visual direction: Asian minimalism (rice-paper ground, seigaiha waves, red seal, lacquer tray). 2026-12-13: team Canva palette "Modern Nostalgia" (7 colours above) + Montserrat headings; old token names (turmeric-*, brick-*) are kept and remapped. Footer: straw-mat texture at 14% + faint blue-white bowl rim band.
- Home hero (`HomeHero.jsx`, 2026-12-13): laid out like the team's reference board: bamboo tray on a wooden board in the middle, filter panel left (no search bar here; the header has it; the two dropdowns go to `/kham-pha` on change), "Tất cả căn bếp" pill, red message card, green kitchen rows, combo bars, combo card and calendar right. ≥76rem places every piece on the board's 2320×1210 grid (`--u` = one reference pixel); narrower screens stack. Picking a kitchen swaps the red card's copy and lays that kitchen's avatar tray (`kitchen.image`) over the tray photo; tapping it again restores the home tray.
- Home menu: dishes hung as framed paintings on a wall. Discovery hero: vintage food-poster print; filter panel is not sticky.
- Fictional kitchen names (not real restaurants) for public demo. 2026-12-13: the 5 bếp will become categories holding the 11 team-invented shops from the report (MN001–006, MN012–016); the 5 real restaurants (MN007–011) stay off the site.
- Dish cards open the same options dialog as the dish page (`useAddFlow().choose`, `src/components/DishOptions.jsx`); `add` stays for combos.
- No per-image photo credit captions; credits live in the footer only.
- Simulated checkout with 4 illustrative fields + explicit no-submit notice.
- SVG vector illustrations as image placeholders.

## Pending Owner Decisions

- Final hero direction approval (A/B/C options in `docs/phase-02-blueprint/06_HERO_DIRECTION_OPTIONS.md`)
- Cart conflict wording final copy
- Real photography asset handoff plan
- P1/P2 scope (Mâm Theo Lịch, Mâm Chung). Voucher/Mâm Xu built 2026-12-09: 1% back, 1 xu = 1 ₫, max half the order.

## Documentation

Detailed specs are in `docs/`:
- `docs/phase-01-discovery/` — project brief, requirements, user journeys
- `docs/phase-02-blueprint/` — architecture, UX specs, data model, cart spec, roadmap
- `docs/implementation/` — status, QA report, asset gaps, owner decisions

## Known Environment Issues

- `git push` blocked by TLS certificate error (`SEC_E_UNTRUSTED_ROOT`) — needs network/certificate fix.
- Chrome Remote Debugging not enabled — visual spacing tests pending.
