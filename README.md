# Wrapped & Co. — Gift Shop (Angular + Bootstrap 5)

A complete, responsive gift-shop website built with **Angular 18 (standalone components)** and **Bootstrap 5**, for
the Angular + Bootstrap Website Project assignment.

## What it is

A gift shop where visitors can browse products by category, search/sort/paginate, view product details in a
quick-view modal, add items to a persistent cart, register/log in, and check out (demo only — no real payment).

## Tech & structure

```
src/app/
  pages/            home, products, categories, cart, auth/login, auth/register
  shared/components/ navbar, card (generic info-card), modal (product quick view),
                     toaster, product-list, product-card, categories-list, categories-card
  services/          product.service, auth.service, cart.service, toast.service
  interfaces/        product, auth, cart
  classes/           cart-item.model, app-toast.model
  helpers/           currency.helper, text.helper
  validators/        custom.validators (strong password, confirm-password match)
  guards/            auth.guard (protects /cart)
  interceptors/      auth.interceptor (attaches Bearer token to outgoing requests)
src/environments/    environment.ts / .development.ts / .prod.ts
```

## Requirement checklist (how it's covered)

- **Standalone components, routing (6 routes), lazy-loaded pages** — `app.routes.ts`
- **Data & event binding, conditional rendering/styling** — throughout (e.g. featured badge on `product-card`,
  active nav links, category filter chips)
- **@Input()/@Output()** — `product-card` (product in, addToCart/viewDetails out), `categories-card`,
  `product-list`, `categories-list`
- **Services + HttpClient** — `ProductService` talks to **FakeStoreAPI** for products & categories;
  `AuthService` performs a real HTTP round-trip to **JSONPlaceholder** `/users` for register/login (see comment
  in `auth.service.ts` for why a small local record is kept alongside it — JSONPlaceholder doesn't persist data
  or issue real tokens)
- **Reactive Forms + validation** — Login & Register pages, with a custom strong-password validator and a
  cross-field "passwords must match" validator
- **ngOnInit()** — used in Home, Products, Categories, Cart, Navbar wherever init logic is needed
- **Auth token storage & logout** — `AuthService` persists the token to `localStorage` and clears it on logout
- **Route guard** — `/cart` requires being logged in (`auth.guard.ts`)
- **HTTP Interceptor (bonus)** — attaches the stored token to every outgoing request
- **Bootstrap 5, custom palette** — `styles.scss` overrides Bootstrap's Sass variables with the provided palette
  (`#F9F8F6`, `#EFE9E3`, `#D9CFC7`, `#C9B59C`) before importing Bootstrap
- **Required Bootstrap components** — Navbar, Cards, Buttons, Forms w/ validation styling, Table (Cart), Alerts,
  Badges, Breadcrumbs (Products/Categories/Cart), Button Groups (product-card), List Group (Cart order summary),
  Progress Bar (free-shipping tracker on Cart), Spinners (loading states), Pagination (Products), Accordion
  (Home FAQ), Pills (Home featured tabs)
- **Loading / error / empty states** — handled centrally in `product-list` and `categories-list`

## Run locally

```bash
npm install
npm start
```
App runs at `http://localhost:4200`.

## Build for production

```bash
npm run build
```
Output goes to `dist/gift-shop/browser`.

## Deploy

See the commands the assistant gave you in chat — either **Vercel** or **Netlify** work out of the box; both
config files (`vercel.json`, `public/_redirects`) are already included so client-side routing doesn't 404 on
refresh.

## Notes

- Auth is a classroom-appropriate simulation (see `AuthService` comment) — do not reuse this pattern for a real
  production login system.
- Product/category data comes from the public **FakeStoreAPI** (https://fakestoreapi.com), which is not in the
  assignment's suggested list but fits the same "no hard-coded data" requirement; swap `environment.ts` if your
  instructor requires one of the three suggested APIs specifically.
