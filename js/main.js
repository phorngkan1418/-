/* =========================================================
   សំបុកអាហារ (FOODORDER) — SHARED CORE JAVASCRIPT
   Handles: Cart & Orders Storage, Navbar, Toasts, Helpers
   ========================================================= */

const STORAGE_KEYS = {
  CART: 'foodorder_cart',
  ORDERS: 'foodorder_orders',
  LAST_ORDER: 'foodorder_last_order'
};

const DELIVERY_FEE = 1.50;

/**
 * Format a numeric value as USD currency (e.g., 8.5 -> "$8.50").
 */
function formatCurrency(amount) {
  const num = Number(amount) || 0;
  return `$${num.toFixed(2)}`;
}

/**
 * Safely read and parse JSON from LocalStorage.
 */
function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed !== null ? parsed : fallback;
  } catch (error) {
    console.error(`Error reading "${key}" from LocalStorage:`, error);
    return fallback;
  }
}

/**
 * Safely serialize and save data to LocalStorage.
 */
function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error writing "${key}" to LocalStorage:`, error);
  }
}

/* ==================== CART STORAGE HELPERS ==================== */
function getCart() {
  const cart = readStorage(STORAGE_KEYS.CART, []);
  return Array.isArray(cart) ? cart : [];
}

function saveCart(cart) {
  writeStorage(STORAGE_KEYS.CART, cart);
  updateCartBadge();
}

function updateCartBadge() {
  const badge = document.getElementById('cart-count');
  if (!badge) return;
  const cart = getCart();
  const totalQty = cart.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
  badge.textContent = totalQty;
}

function addItemToCart(product, quantity = 1) {
  const qtyToAdd = Math.max(1, parseInt(quantity, 10) || 1);
  const cart = getCart();
  const existingIndex = cart.findIndex((item) => String(item.id) === String(product.id));

  if (existingIndex > -1) {
    cart[existingIndex].quantity += qtyToAdd;
  } else {
    cart.push({
      id: Number(product.id),
      name: product.name,
      price: Number(product.price),
      image: product.image,
      quantity: qtyToAdd
    });
  }

  saveCart(cart);
  showToast(`Added ${qtyToAdd}x "${product.name}" to your cart!`);
}

/* ==================== ORDERS STORAGE HELPERS ==================== */
function getOrders() {
  const orders = readStorage(STORAGE_KEYS.ORDERS, []);
  return Array.isArray(orders) ? orders : [];
}

function isSampleOrder(order) {
  return ['FO-2026-1042', 'FO-2026-1038', 'FO-2026-1029', 'FO-2026-1015'].includes(order.orderId);
}

function paymentDescription(method) {
  return method === 'Simulated QR Payment' ? 'QR payment (unpaid)' : method;
}

function saveOrders(orders) {
  writeStorage(STORAGE_KEYS.ORDERS, orders);
}

function deliveryMapUrl(pin) {
  if (!Number.isFinite(pin?.latitude) || Math.abs(pin.latitude) > 90 ||
      !Number.isFinite(pin.longitude) || Math.abs(pin.longitude) > 180) return '';
  return `https://www.google.com/maps/search/?api=1&query=${pin.latitude},${pin.longitude}`;
}

function deliveryAddress(customer) {
  const url = deliveryMapUrl(customer.pin);
  if (!url) return [customer.address, customer.city].filter(Boolean).join(', ');
  const link = document.createElement('a');
  link.href = url;
  link.className = 'delivery-map';
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = `${customer.address || 'Map pin'} · View on Google Maps`;
  return link;
}

/* ==================== TOAST NOTIFICATION ==================== */
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type === 'error' ? 'error' : ''}`;

  const icon = document.createElement('i');
  icon.className = type === 'error'
    ? 'fa-solid fa-circle-exclamation'
    : 'fa-solid fa-circle-check';

  const text = document.createElement('span');
  text.textContent = message;

  toast.appendChild(icon);
  toast.appendChild(text);
  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

/* ==================== NAVIGATION & GLOBAL UI ==================== */
function initMobileNavigation() {
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  if (!navToggle || !navMenu) return;

  navToggle.setAttribute('aria-controls', navMenu.id);

  function setOpen(isOpen) {
    navMenu.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  }

  navToggle.addEventListener('click', () => {
    setOpen(!navMenu.classList.contains('open'));
  });

  navMenu.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('click', (event) => {
    if (!navMenu.contains(event.target) && !navToggle.contains(event.target)) {
      setOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navMenu.classList.contains('open')) {
      setOpen(false);
      navToggle.focus();
    }
  });

  window.matchMedia('(max-width: 768px)').addEventListener('change', (event) => {
    if (!event.matches) setOpen(false);
  });
}

function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 350) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0 });
  });
}

function initHomepageQuickAdd() {
  document.querySelectorAll('.add-to-cart-btn').forEach((button) => {
    button.addEventListener('click', () => {
      const product = {
        id: button.dataset.id,
        name: button.dataset.name,
        price: parseFloat(button.dataset.price),
        image: button.dataset.image
      };
      addItemToCart(product, 1);
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  initMobileNavigation();
  initBackToTop();
  initHomepageQuickAdd();
});
