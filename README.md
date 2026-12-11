# សំបុកអាហារ — Online Food Ordering Website

**Tagline:** Delicious Food. Easy Ordering.

A complete, responsive, dark-themed single-restaurant online food ordering website built purely with **HTML5**, **CSS3**, **Vanilla JavaScript (ES6+)**, and browser **LocalStorage**—with zero external frameworks or backend dependencies.

---

## Folder Structure

```text
food-order/
├── index.html          # Homepage (Hero, Categories, Best Sellers, Why Us, Offer, About)
├── menu.html           # Full Menu with Search, Category Filter & Sorting
├── food-details.html   # Single Dish Details, Ingredients & Quantity Selector
├── cart.html           # Shopping Cart with Live Totals & Clear Confirmation
├── checkout.html       # Validated Checkout Form & Payment Simulation
├── success.html        # Verified Order Confirmation Receipt
├── orders.html         # Order History, Status Tracking, Details Modal & Reorder
├── css/
│   ├── style.css       # Design System Variables, Reset & Page Layouts
│   ├── components.css  # Reusable Cards, Buttons, Modals, Badges & Toasts
│   └── responsive.css  # Desktop, Tablet & Mobile Breakpoints
├── js/
│   ├── data.js         # Food Categories & 14 Sample Menu Products
│   ├── main.js         # Shared Navigation, LocalStorage Helpers & Toast System
│   ├── menu.js         # Menu Filtering, Search & Sorting Logic
│   ├── food-details.js # URL Query Parameter Lookup & Add Quantity
│   ├── cart.js         # Cart Quantity Controls & Price Calculations
│   ├── checkout.js     # Form Validation & Order Creation
│   └── orders.js       # Order History Rendering & One-Click Reorder
├── assets/
│   ├── images/
│   └── icons/
└── README.md
```

---

## Setup Instructions

1. Extract `food-order.zip` onto your computer.
2. Open the `food-order` folder in **Visual Studio Code**.
3. Open `index.html` using the **Live Server** extension (or double-click `index.html` to open directly in Chrome, Edge, or Firefox).
4. No `npm install`, database, or API keys are required.

---

## LocalStorage Architecture

- `foodorder_cart` — Stores an array of cart items (`{ id, name, price, image, quantity }`).
- `foodorder_orders` — Stores all placed orders with customer info, items, totals, timestamps, and status (`Pending`, `Confirmed`, `Preparing`, `Completed`, `Cancelled`).
- `foodorder_last_order` — Stores the most recently placed order to verify and render `success.html`.

---

## Testing Checklist

- [ ] **Navigation & Persistence:** Add an item on `index.html`, refresh, and verify the navbar cart badge persists across all 7 pages.
- [ ] **Menu Search & Filter:** On `menu.html`, filter by category, search by name/description, sort by price/rating, and verify the empty state + Reset button.
- [ ] **Food Details Validation:** Click View Details on any dish; also test `food-details.html?id=999` to confirm the friendly "Dish Not Found" error state.
- [ ] **Shopping Cart Math:** Increase/decrease quantities and verify `Total = Subtotal + $1.50`. Clear cart and confirm delivery fee becomes `$0.00`.
- [ ] **Checkout Validation:** Submit empty fields to verify inline validation errors, test both Cash on Delivery and Simulated QR Payment, and place an order.
- [ ] **Order Confirmation & History:** Verify `success.html` shows the real order from `LocalStorage`, then visit `orders.html` to inspect Order Details and test **Reorder**.
- [ ] **Responsive Design:** Verify zero horizontal overflow at `1280px` (Desktop), `768px` (Tablet), and `375px` (Mobile).
