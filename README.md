# Nilo Studio (Demo Store)

A front-end practice project: a complete e-commerce website for handmade-style ceramics, built with React and TypeScript.

> **Honest note:** This is a portfolio/practice project. "Nilo Studio" is a made-up brand.
> All products, prices and reviews are sample data, and the product photos were generated with AI.
> Nothing can be bought, and no real orders, emails or payments are processed.

![Home page](docs/screenshots/home.jpg)

## Features

- **Home:** hero, feature strip, category cards, featured products, story section, demo reviews, subtle scroll animations
- **Shop:** search, sort, category / price / in-stock filters (saved in the URL), loading skeletons, empty and error states
- **Product details:** large image, stock status, related products, breadcrumb, "not found" state
- **Cart:** add, change quantity, remove, totals, saved in localStorage and shared between browser tabs
- **Wishlist:** save products with a heart button, also saved in localStorage
- **Checkout (demo):** hand-written form validation, error summary, order confirmation page
- **About and Contact** pages (the contact form is a demo and sends nothing)
- Responsive layout, keyboard focus styles, skip link, labelled form fields, `prefers-reduced-motion` support

## Screenshots

| Shop | Product |
|---|---|
| ![Shop](docs/screenshots/shop.jpg) | ![Product](docs/screenshots/product.jpg) |

| Cart | Mobile |
|---|---|
| ![Cart](docs/screenshots/cart.jpg) | ![Mobile home](docs/screenshots/mobile-home.jpg) |

## Tech stack

- React 19 + TypeScript
- Vite
- React Router
- CSS Modules and CSS variables (no UI library)
- React Context + localStorage for cart and wishlist

## Run locally

```bash
npm install
npm run dev
```

Other scripts: `npm run build` (production build) and `npm run preview` (serve the build).

## Project structure

```
src/
  components/   reusable UI (Header, Footer, ProductCard, FormField, ...)
  context/      cart, wishlist and toast providers
  hooks/        custom hooks (usePersistentState, useProducts, ...)
  pages/        route pages
  data/         mock products, categories and reviews (demo data)
  types/        TypeScript types
  utils/        helpers (filtering, validation, storage)
  styles/       global CSS and design tokens
public/images/  AI-generated demo images (WebP)
```

## What I practiced

- Splitting a UI into small components and a simple design system
- Keeping filter state in the URL with `useSearchParams`
- Writing a custom hook that saves state to localStorage and survives broken data
- Accessible forms: labels, `aria-invalid`, error summary that receives focus
- Handling loading, empty and error states
- Optimizing images (about 24 MB of PNG became 0.5 MB of WebP)

## Deploy

The project is a static Vite app. `vercel.json` rewrites all routes to `index.html`, so pages such as `/shop` also work after a refresh.

## Author

Mazharul Islam ([@mazharultnt](https://github.com/mazharultnt))
