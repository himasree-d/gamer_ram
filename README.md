# GameRam 🎮

A React e-commerce product catalog for gaming peripherals.

## Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
src/
├── main.jsx              # React entry point
├── App.jsx               # Root component
├── data/
│   └── products.js       # Product data & category icons
├── hooks/
│   ├── useCart.js        # Cart state management
│   ├── useWishlist.js    # Wishlist state management
│   └── useFilters.js     # Search, sort & filter logic
└── components/
    ├── Navbar.jsx         # Sticky navigation bar
    ├── Hero.jsx           # Hero banner with quick-filters
    ├── FilterPanel.jsx    # Sidebar filters (category/color/price)
    ├── ProductGrid.jsx    # Product grid with sort toolbar
    ├── ProductCard.jsx    # Individual product card
    ├── CartDrawer.jsx     # Slide-in cart panel
    ├── Footer.jsx         # Page footer
    ├── Logo.jsx           # Brand logo (light/dark)
    └── StarRating.jsx     # Star rating display
```

## Features

- 12 gaming products across 7 categories
- Filter by category, color, and price range
- Search by product name
- Sort by price (ascending / descending)
- Wishlist toggle per product
- Add to cart with quantity tracking
- Slide-in cart drawer with total & checkout
- Image carousel on card hover
- Fully responsive grid layout

## Tech Stack

- React 18 (functional components + hooks)
- Vite (dev server & bundler)
- Inline styles (no external CSS library)
