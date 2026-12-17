# សំបុកអាហារ — Online Food Ordering Website

**Tagline:** Delicious Food. Easy Ordering.

The site uses HTML, CSS, JavaScript and browser LocalStorage.

## GitHub Pages

[Open the food ordering website](https://phorngkan1418.github.io/-/). GitHub Pages publishes the storefront from the root of `main`. Checkout on this domain sends orders to the hosted Telegram endpoint. Its credentials are stored as server secrets. Updates to the hosted order server are deployed separately.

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
│   ├── data.js         # Food categories and menu products
│   ├── main.js         # Shared Navigation, LocalStorage Helpers & Toast System
│   ├── menu.js         # Menu Filtering, Search & Sorting Logic
│   ├── food-details.js # URL Query Parameter Lookup & Add Quantity
│   ├── cart.js         # Cart Quantity Controls & Price Calculations
│   ├── checkout.js     # Form Validation & Order Creation
│   ├── server.js       # Node.js web server and Telegram order alerts
│   └── orders.js       # Order History Rendering & One-Click Reorder
├── assets/
│   ├── images/
│   └── icons/
└── README.md
```

---

## Telegram order alerts

For local checkout with Telegram, use Node.js 22 or later. Run these commands from the folder containing `checkout.html`. The server uses built-in Node.js modules.

1. Create a bot with `/newbot` in [@BotFather](https://t.me/BotFather). Open the new bot and send `/start` from the account that should receive orders.
2. Open `.env` beside `checkout.html`. If it is missing, copy `.env.example` to `.env`. Paste the token after `TELEGRAM_BOT_TOKEN=`. Keep the file private.
3. Run `node js/server.js --chats`. Copy the matching `TELEGRAM_CHAT_ID=...` line into `.env`. For a private staff group, add the bot and send `/start@YourBotUsername` in the group before running the command. The lookup uses recent bot messages. An existing webhook requires supplying the chat ID directly. [Telegram Bot API](https://core.telegram.org/bots/api#getupdates)
4. Run `node js/server.js` and open [http://localhost:3000](http://localhost:3000). Restart the server after changing the settings. For a hosted site, run the server on your host and set the two variables in its environment.

Both payment options send the order ID, customer name, phone, delivery address, notes, dishes, quantities, totals and payment method. The simulated QR option only demonstrates payment. Checkout waits for Telegram to accept the message before saving the receipt and clearing the cart. A failed send leaves the form and cart available for retry. The running server remembers successful order IDs for one hour to prevent repeated alerts on retry.

Opening the HTML files directly or using Live Server runs a local demo. Orders stay in that browser. Keep `.env` outside any directory served by a generic static file server.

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
