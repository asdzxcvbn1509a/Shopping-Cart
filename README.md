# 🛍️ JupyJackShop — Shopping Cart

A modern, performant shopping cart built with React 19 and Vite. Features a dark glassmorphic UI with smooth animations, responsive design, and accessible controls.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

---

## ✨ Features

- **Dark Glassmorphic Design** — Semi-transparent cards with `backdrop-filter: blur`, gradient accents, and subtle glow effects
- **Smooth Animations** — Fade-slide entrance, badge bounce on update, hover scales, shimmer loading skeletons
- **Fully Responsive** — Fluid layout with breakpoints at 768px and 480px for tablet and mobile
- **Accessible** — ARIA labels, semantic HTML (`<nav>`, `<main>`, `<article>`), keyboard-visible focus rings
- **Optimized Performance** — `React.memo`, `useCallback`, `useMemo`, single-dispatch state updates
- **Image Resilience** — Loading skeletons and fallback placeholders for broken product images
- **Elegant Empty State** — Animated floating cart icon when all items are removed

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | [React 19](https://react.dev/) |
| Build Tool | [Vite 8](https://vite.dev/) |
| State Management | `useReducer` + React Context API |
| Styling | Vanilla CSS with custom properties |
| Typography | [Inter](https://fonts.google.com/specimen/Inter) (Google Fonts) |
| Linting | ESLint with React Hooks plugin |

## 📁 Project Structure

```
ShoppingCart/
├── index.html                  # Entry HTML with SEO meta & font imports
├── package.json
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx                # App entry — wraps with CartProvider
    ├── App.jsx                 # Root component (Header + Cart)
    ├── App.css                 # Full design system & component styles
    ├── index.css               # CSS reset & global base styles
    ├── components/
    │   ├── Header.jsx          # Top navigation bar with branding
    │   ├── HeaderCart.jsx       # Cart button with animated badge
    │   ├── Cart.jsx            # Cart container with empty/filled states
    │   └── CartItem.jsx        # Individual product row
    ├── data/
    │   └── CartData.js         # Sample product data (Bag, Shoes, T-Shirt)
    └── management/
        ├── Context.jsx         # React Context provider with memoized actions
        └── Reducer.jsx         # State reducer (add/remove/recalculate)
```

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+ 
- npm 9+

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd ShoppingCart

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

Opens at [http://localhost:5173](http://localhost:5173) with hot module replacement.

### Production Build

```bash
npm run build
npm run preview
```

### Linting

```bash
npm run lint
```

## 🎨 Design System

The app uses CSS custom properties for a consistent, themeable design:

```css
--bg-primary: #0f0f13        /* Page background */
--bg-card: rgba(24,24,36,0.75) /* Glassmorphic card */
--accent-start: #7c3aed      /* Violet gradient start */
--accent-end: #4f46e5        /* Indigo gradient end */
--text-primary: #f4f4f5      /* Primary text */
--text-secondary: #a1a1aa    /* Secondary text */
--text-muted: #71717a        /* Muted/hint text */
```

## 📦 State Architecture

```
CartProvider (Context + useReducer)
  │
  ├── State: { cart[], total, amount }
  │
  ├── Actions:
  │   ├── PLUS         → Increment item quantity (max 10)
  │   ├── MINUS        → Decrement quantity (removes at 0)
  │   ├── REMOVE_ITEM  → Remove item from cart
  │   └── RECALCULATE  → Recompute total & amount
  │
  └── Optimizations:
      ├── useCallback   → Stable removeItem & toggleQuantity refs
      ├── useMemo       → Memoized context value object
      └── React.memo    → All consumer components wrapped
```

## 📝 License

This project is for educational purposes as part of a React Workshop.
