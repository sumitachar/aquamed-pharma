# 🐟 Animora — Frontend

A modern, responsive React + Tailwind CSS website for a fishery medicine manufacturing company. Built with **Vite**, **React Router v6**, **Framer Motion**, and a **shadcn/ui-inspired component system**.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env
# → Edit .env and add your Razorpay key

# 3. Start development server
npm run dev

# 4. Build for production
npm run build
```

---

## 📁 Project Structure

```
src/
├── assets/              # Static assets (images, icons, SVGs)
├── components/
│   ├── layout/
│   │   ├── Layout.jsx   # Root wrapper (Navbar + Footer + page transition)
│   │   ├── Navbar.jsx   # Responsive navbar with dropdown, cart badge
│   │   └── Footer.jsx   # Site footer with links and contact info
│   ├── shared/
│   │   ├── PageHero.jsx # Reusable hero banner for inner pages
│   │   ├── ProductCard.jsx
│   │   └── BlogCard.jsx
│   └── ui/
│       └── Reveal.jsx   # Scroll-triggered animation wrapper
├── context/
│   └── CartContext.jsx  # Global cart state (add/remove/update)
├── data/
│   ├── products.js      # All product data
│   └── blogs.js         # All blog post content
├── hooks/
│   ├── useMotionVariants.js  # Reusable Framer Motion variants
│   └── useRazorpay.js        # Razorpay checkout hook
├── pages/
│   ├── HomePage.jsx
│   ├── AboutPage.jsx
│   ├── ServicesPage.jsx
│   ├── ContactPage.jsx
│   ├── ProductCatalog.jsx    # Also exports FisheryCulture + NurseryHatchery
│   ├── FisheryCulture.jsx    # Re-exports from ProductCatalog
│   ├── NurseryHatchery.jsx   # Re-exports from ProductCatalog
│   ├── ProductDetails.jsx
│   ├── BlogListing.jsx
│   ├── BlogDetail.jsx
│   ├── InquiryCart.jsx       # Request Quote form
│   ├── CartPage.jsx
│   ├── Checkout.jsx          # Razorpay payment integration
│   └── NotFoundPage.jsx
├── App.jsx              # Route definitions (React Router v6)
├── main.jsx             # Entry point
└── index.css            # Tailwind directives + CSS design tokens
```

---

## 🎨 Theme Customisation

All colours, shadows, radii, and typography are defined as **CSS custom properties** in `src/index.css`. To rebrand the site, only edit the `:root` block:

```css
:root {
  --color-primary-600: #16a34a;   /* ← Main brand colour */
  --color-primary-700: #15803d;   /* ← Hover state */
  --color-forest-900:  #0d1f15;   /* ← Dark hero backgrounds */
  --font-display: 'Clash Display', sans-serif;
  --font-body:    'Satoshi', sans-serif;
}
```

These tokens are then consumed by `tailwind.config.js` and exposed as Tailwind utility classes (e.g. `text-primary-600`, `bg-forest-800`).

---

## 💳 Razorpay Setup

1. Create a Razorpay account at [dashboard.razorpay.com](https://dashboard.razorpay.com)
2. Copy your **Test Key ID** (starts with `rzp_test_`)
3. Add it to your `.env` file:
   ```
   VITE_RAZORPAY_KEY_ID=rzp_test_YourActualKey
   ```
4. For production, replace with your **Live Key ID** (starts with `rzp_live_`)

The Razorpay integration is encapsulated in `src/hooks/useRazorpay.js` — a custom hook that dynamically loads the Razorpay script and exposes an `openCheckout()` function.

---

## 🔗 Routes

| Path                          | Page                |
|-------------------------------|---------------------|
| `/`                           | Home                |
| `/about-us`                   | About               |
| `/services`                   | Services            |
| `/contact-sales`              | Contact             |
| `/products`                   | All Products        |
| `/products/fishery`           | Fishery Culture     |
| `/products/nursery-hatchery`  | Nursery & Hatchery  |
| `/product-details/:id`        | Product Details     |
| `/blog`                       | Blog Listing        |
| `/blog/:slug`                 | Blog Article        |
| `/request-quote`              | Request Quote       |
| `/cart`                       | Shopping Cart       |
| `/checkout`                   | Checkout (Razorpay) |

---

## 🛠 Tech Stack

| Tool             | Version  | Purpose                         |
|------------------|----------|---------------------------------|
| React            | 18.x     | UI framework                    |
| React Router v6  | 6.22+    | Client-side routing             |
| Framer Motion    | 11.x     | Page & scroll animations        |
| Tailwind CSS     | 3.4+     | Utility-first styling           |
| Vite             | 5.x      | Build tool & dev server         |
| Lucide React     | 0.344+   | Icon library                    |
| Razorpay JS SDK  | (CDN)    | Payment processing              |
