/* =========================================================
   សំបុកអាហារ (FOODORDER) — CHECKOUT & VALIDATION LOGIC
   Handles: Order Summary, Form Validation, Order Creation
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const checkoutLayout = document.getElementById('checkout-layout');
  const emptyState = document.getElementById('checkout-empty-state');
  const checkoutForm = document.getElementById('checkout-form');
  const itemsList = document.getElementById('checkout-items-list');
  const subtotalEl = document.getElementById('checkout-subtotal');
  const deliveryEl = document.getElementById('checkout-delivery');
  const totalEl = document.getElementById('checkout-total');
  const qrDemoBox = document.getElementById('qr-demo-box');

  if (!checkoutForm) return;

  const cart = getCart();

  // Prevent checkout if the cart is empty
  if (cart.length === 0) {
    checkoutLayout.classList.add('hidden');
    emptyState.classList.remove('hidden');
    return;
  }

  // Render Order Summary
  let subtotal = 0;
  cart.forEach((item) => {
    const lineTotal = item.price * item.quantity;
    subtotal += lineTotal;

    const row = document.createElement('div');
    row.className = 'checkout-summary-item';

    const nameSpan = document.createElement('span');
    nameSpan.textContent = `${item.quantity}x ${item.name}`;

    const priceSpan = document.createElement('strong');
    priceSpan.textContent = formatCurrency(lineTotal);

    row.appendChild(nameSpan);
    row.appendChild(priceSpan);
    itemsList.appendChild(row);
  });

  const finalTotal = subtotal + DELIVERY_FEE;
  subtotalEl.textContent = formatCurrency(subtotal);
  deliveryEl.textContent = formatCurrency(DELIVERY_FEE);
  totalEl.textContent = formatCurrency(finalTotal);

  // Toggle Simulated QR Payment preview
  document.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      if (e.target.value === 'Simulated QR Payment') {
        qrDemoBox.classList.remove('hidden');
      } else {
        qrDemoBox.classList.add('hidden');
      }
    });
  });

  function setFieldError(fieldName, inputEl, message) {
    const errorEl = document.getElementById(`error-${fieldName}`);
    if (errorEl) errorEl.textContent = message;
    if (inputEl) {
      inputEl.classList.toggle('input-error', Boolean(message));
    }
  }

  function validateCheckoutForm() {
    let isValid = true;

    const fullNameInput = document.getElementById('full-name');
    const phoneInput = document.getElementById('phone-number');
    const emailInput = document.getElementById('email-address');
    const cityInput = document.getElementById('city');
    const addressInput = document.getElementById('delivery-address');
    const selectedPayment = document.querySelector('input[name="paymentMethod"]:checked');

    const fullName = fullNameInput.value.trim();
    const phone = phoneInput.value.trim();
    const email = emailInput.value.trim();
    const city = cityInput.value.trim();
    const address = addressInput.value.trim();

    if (fullName.length < 2) {
      setFieldError('fullName', fullNameInput, 'Please enter your full name (at least 2 characters).');
      isValid = false;
    } else {
      setFieldError('fullName', fullNameInput, '');
    }

    const digitsOnly = phone.replace(/[\s\-()+]/g, '');
    if (!phone) {
      setFieldError('phone', phoneInput, 'Phone number is required for delivery updates.');
      isValid = false;
    } else if (!/^\d{8,15}$/.test(digitsOnly)) {
      setFieldError('phone', phoneInput, 'Enter a valid phone number (8–15 digits, e.g. 012 345 678).');
      isValid = false;
    } else {
      setFieldError('phone', phoneInput, '');
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError('email', emailInput, 'Please enter a valid email address (e.g. name@example.com).');
      isValid = false;
    } else {
      setFieldError('email', emailInput, '');
    }

    if (!city) {
      setFieldError('city', cityInput, 'Please enter your city.');
      isValid = false;
    } else {
      setFieldError('city', cityInput, '');
    }

    if (address.length < 5) {
      setFieldError('address', addressInput, 'Please enter a complete delivery street/house address.');
      isValid = false;
    } else {
      setFieldError('address', addressInput, '');
    }

    if (!selectedPayment) {
      setFieldError('paymentMethod', null, 'Please select a payment method.');
      isValid = false;
    } else {
      setFieldError('paymentMethod', null, '');
    }

    return isValid;
  }

  function generateOrderId() {
    const year = new Date().getFullYear();
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    return `FO-${year}-${randomNum}`;
  }

  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const currentCart = getCart();
    if (currentCart.length === 0) {
      showToast('Your cart is empty!', 'error');
      return;
    }

    if (!validateCheckoutForm()) {
      showToast('Please fix the highlighted fields before placing your order.', 'error');
      return;
    }

    const now = new Date();
    const formattedDate = now.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    const newOrder = {
      orderId: generateOrderId(),
      date: formattedDate,
      status: 'Pending',
      paymentMethod: document.querySelector('input[name="paymentMethod"]:checked').value,
      customer: {
        fullName: document.getElementById('full-name').value.trim(),
        phone: document.getElementById('phone-number').value.trim(),
        email: document.getElementById('email-address').value.trim(),
        city: document.getElementById('city').value.trim(),
        address: document.getElementById('delivery-address').value.trim(),
        notes: document.getElementById('order-notes').value.trim()
      },
      items: currentCart,
      subtotal: subtotal,
      deliveryFee: DELIVERY_FEE,
      total: finalTotal
    };

    const orders = getOrders();
    orders.unshift(newOrder);
    saveOrders(orders);
    writeStorage(STORAGE_KEYS.LAST_ORDER, newOrder);

    saveCart([]);
    window.location.href = 'success.html';
  });
});
