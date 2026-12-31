# eShop

[Live demo](https://bespoke-crisp-698ec0.netlify.app/) · [Try the Shop with a $10–$20 price filter](https://bespoke-crisp-698ec0.netlify.app/shop?sort=price-asc&minPrice=10&maxPrice=20)

eShop is a responsive shopping frontend built with React 19, Vite 6 and Redux Toolkit. Browse products from the [Fake Store API](https://fakestoreapi.com/products), save favourites and try a checkout flow from cart to order confirmation.

**Demo only.** Login and checkout are simulated. The demo does not create accounts, process payments or send orders to a store. Use sample details because the browser saves shipping information in `localStorage`.

## Features

- **Product discovery** — Search by title, filter by category and price, and sort by price or rating. The result count updates as filters change.
- **Shareable Shop views** — Category, price range and sort order stay in the URL across refreshes and browser history navigation. Search text is kept out of shared links.
- **Cart and wishlist** — Save favourites and manage quantities. Adding the same shirt in S and L creates separate cart lines. Adding S again increases only the S quantity.
- **Checkout** — Validate shipping details, review shipping costs and select a payment option. The confirmation page reads a snapshot of the order, so revisiting it leaves a newer cart intact.
- **Accessibility and preferences** — Use a skip link, keyboard navigation in modals, route focus management, loading announcements, reduced-motion support and light or dark themes.

## Tech stack and implementation

- **Data fetching** — [RTK Query](src/features/products/productsApi.js) caches the catalog and individual product requests separately. Home and Shop share the same catalog query. Filtering and sorting run on the client.
- **State management** — Redux Toolkit manages cart and wishlist items. [Cart selectors](src/features/cart/cartSelectors.js) derive the subtotal, total units and distinct lines. The cart, wishlist, shipping form and theme persist in browser storage.
- **Loading performance** — React loads route components on demand. On direct homepage visits, [index.html](index.html) preloads the first hero image at the quality selected for the viewport. Other routes skip that preload.
- **UI** — React Router handles navigation. CSS Modules scope component styles, GSAP powers animations and Cloudinary serves the responsive hero images.

## Run locally

Use Git, Node.js 22 and npm. The catalog requires an internet connection.

```bash
git clone https://github.com/anchal125/eshop.git
cd eshop
npm ci
npm run dev
```

Open the URL printed by Vite, usually `http://localhost:5173`.

## Checks and commands

| Command | Purpose |
| --- | --- |
| `npm ci` | Install dependencies from the committed lockfile |
| `npm run dev` | Start the Vite development server |
| `npm run lint` | Run ESLint |
| `node --test` | Run the regression tests with Node's built-in test runner |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Serve the production build locally after building |

The [cart tests](src/features/cart/cartSlice.test.js) cover invalid items, clothing sizes and older saved carts. The [shipping tests](src/utils/checker.test.js) check that validation preserves the original fields and trims submitted values.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/pages/` | Route screens, including Home, Shop, Product and Checkout |
| `src/features/products/` | Catalog API, product cards, filters and sorting |
| `src/features/cart/` | Cart state, selectors, persistence and cart rows |
| `src/features/wishlist/` | Wishlist state, selectors and persistence |
| `src/features/checkout/` | Shipping form and checkout details |
| `src/redux/` | Store configuration and RTK Query integration |
| `src/components/`, `src/context/`, `src/hooks/` | Shared UI, modal state and reusable hooks |
| `src/styles/` | Global base styles and theme tokens |
| `src/utils/` | Shared helpers and form validation |

## Deployment

The [live demo](https://bespoke-crisp-698ec0.netlify.app/) runs on Netlify. To deploy a copy, connect the repository to Netlify and use `npm run build` as the build command and `dist` as the publish directory.

Vite copies [public/_redirects](public/_redirects) into the build. The `/* /index.html 200` rewrite lets React Router handle direct visits and refreshes on routes such as `/shop` and `/about`.

The existing `predeploy` and `deploy` scripts target GitHub Pages. Netlify does not need either script.
