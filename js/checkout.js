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
  const placeOrderButton = document.getElementById('place-order-btn');
  const orderError = document.getElementById('order-error');

  if (!checkoutForm) return;

  // GitHub Pages serves the storefront. The bot credentials stay on the order server.
  const orderEndpoint = location.origin === 'https://phorngkan1418.github.io'
    ? 'https://sambok-aha.moltenmeringue10.chatgpt.site/api/orders'
    : checkoutForm.getAttribute('action');
  if (orderEndpoint) {
    document.getElementById('checkout-notice').textContent =
      'Your order, phone number and delivery details will be sent to the restaurant via Telegram.';
  }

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

  const locationGroup = document.getElementById('delivery-location');
  const currentButton = document.getElementById('use-location');
  const newButton = document.getElementById('new-location');
  const manualFields = document.getElementById('manual-location');
  const addressInput = document.getElementById('delivery-address');
  const cityInput = document.getElementById('city');
  const currentPin = document.getElementById('current-pin');
  const pinName = document.getElementById('pin-name');
  const pinMap = document.getElementById('pin-map');
  const locationStatus = document.getElementById('location-status');
  const locationList = document.getElementById('location-list');
  let selectedLocation = null;
  let locationRequest = 0;

  function selectLocation(location, radio = null, locating = false) {
    // A GPS result may arrive after the customer has chosen another address.
    locationRequest++;
    selectedLocation = location;
    const usingGPS = Boolean(location?.pin && !radio);
    const manual = !location && !locating;
    locationStatus.textContent = '';
    placeOrderButton.disabled = locating;
    currentButton.disabled = locating;
    currentButton.setAttribute('aria-pressed', String(locating || usingGPS));
    newButton.setAttribute('aria-pressed', String(manual));
    manualFields.classList.toggle('hidden', !manual);
    addressInput.disabled = !manual;
    cityInput.disabled = !manual;
    currentPin.classList.toggle('hidden', !usingGPS);
    pinName.disabled = !usingGPS;
    locationList.querySelectorAll('input').forEach(input => {
      input.checked = input === radio;
    });
    setFieldError('city', cityInput, '');
    setFieldError('address', addressInput, '');
  }

  function showPreviousLocations() {
    const seen = new Set();
    // Exclude sample customers created by the My Orders demo.
    const samples = new Set(['FO-2026-1042', 'FO-2026-1038', 'FO-2026-1029', 'FO-2026-1015']);
    for (const order of getOrders()) {
      const customer = order?.customer;
      if (!customer || samples.has(order.orderId)) continue;
      const address = typeof customer.address === 'string' ? customer.address.trim() : '';
      const city = typeof customer.city === 'string' ? customer.city.trim() : '';
      const map = deliveryMapUrl(customer.pin);
      if (!map && (customer.pin || address.length < 5 || address.length > 300 || !city || city.length > 100)) continue;
      const key = map || JSON.stringify([address, city]).toLowerCase().replace(/\s+/g, ' ');
      if (seen.has(key)) continue;
      seen.add(key);
      const location = map ? { address, city: '', pin: customer.pin } : { address, city };
      const row = document.createElement('div');
      row.className = 'location-option';
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'previousLocation';
      radio.id = `location-${seen.size}`;
      const label = document.createElement('label');
      label.htmlFor = radio.id;
      label.textContent = address || 'Map pin';
      const detail = document.createElement('small');
      detail.textContent = map ? `${customer.pin.latitude}, ${customer.pin.longitude}` : city;
      label.appendChild(detail);
      row.append(radio, label);
      if (map) {
        const link = deliveryAddress(location);
        link.textContent = 'Map';
        link.setAttribute('aria-label', `View ${address || 'saved location'} on Google Maps`);
        row.appendChild(link);
      }
      radio.addEventListener('change', () => selectLocation(location, radio));
      row.addEventListener('click', event => {
        if (event.target === row) radio.click();
      });
      locationList.appendChild(row);
      if (seen.size === 1) selectLocation(location, radio);
    }
    document.getElementById('previous-locations').classList.toggle('hidden', !seen.size);
  }

  showPreviousLocations();

  newButton.addEventListener('click', () => {
    selectLocation(null);
    addressInput.focus();
  });

  currentButton.addEventListener('click', () => {
    selectLocation(null, null, true);
    const request = locationRequest;
    locationStatus.textContent = 'Finding your location…';

    function failed(error) {
      if (request !== locationRequest) return;
      selectLocation(null);
      locationStatus.textContent = error?.code === 1
        ? 'Location access is blocked. Allow it in your browser or enter your address below.'
        : 'Could not find your location. Try again or enter your address below.';
    }

    if (!navigator.geolocation) return failed();
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      if (request !== locationRequest) return;
      const pin = {
        latitude: Number(coords.latitude.toFixed(6)),
        longitude: Number(coords.longitude.toFixed(6))
      };
      if (!deliveryMapUrl(pin)) return failed();
      selectLocation({ pin });
      pinName.value = '';
      pinMap.href = deliveryMapUrl(pin);
      pinMap.textContent = 'View pin on Google Maps';
      locationStatus.textContent = `Estimated accuracy: ${Math.ceil(coords.accuracy)} m. Check the pin before ordering.`;
    }, failed, { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 });
  });

  function deliveryDetails() {
    if (!selectedLocation) return { address: addressInput.value.trim(), city: cityInput.value.trim() };
    if (!currentPin.classList.contains('hidden')) {
      return { pin: selectedLocation.pin, address: pinName.value.trim(), city: '' };
    }
    return selectedLocation;
  }

  function validateCheckoutForm() {
    let isValid = true;

    const fullNameInput = document.getElementById('full-name');
    const phoneInput = document.getElementById('phone-number');
    const emailInput = document.getElementById('email-address');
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

    if (!selectedLocation && !city) {
      setFieldError('city', cityInput, 'Please enter your city.');
      isValid = false;
    } else {
      setFieldError('city', cityInput, '');
    }

    if (!selectedLocation && address.length < 5) {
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
    const random = crypto.getRandomValues(new Uint32Array(1))[0];
    return `FO-${year}-${random.toString(16).padStart(8, '0').toUpperCase()}`;
  }

  async function sendOrder(order) {
    const { fullName, phone, address, city, pin, notes } = order.customer;
    const response = await fetch(orderEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(12000),
      body: JSON.stringify({
        orderId: order.orderId,
        customer: { fullName, phone, address, city, pin, notes },
        paymentMethod: order.paymentMethod,
        items: order.items.map(({ id, quantity }) => ({ id, quantity })),
        total: order.total
      })
    });
    if (response.status === 400) {
      return 'Please check your delivery details and review your cart before trying again.';
    }
    if (response.status === 409) {
      return 'The restaurant already received this order with different details. Please contact them to make changes.';
    }
    if (!response.ok || !(await response.json()).ok) {
      throw new Error('Order delivery was not confirmed');
    }
  }

  // Reuse the ID on retries so a lost response does not create a second alert.
  const orderId = generateOrderId();
  checkoutForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (placeOrderButton.disabled) return;
    orderError.classList.add('hidden');

    const currentCart = getCart();
    if (currentCart.length === 0) {
      showToast('Your cart is empty!', 'error');
      return;
    }

    if (JSON.stringify(currentCart) !== JSON.stringify(cart)) {
      showToast('Your cart changed. Refresh checkout to review the updated total.', 'error');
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
      orderId,
      demo: !orderEndpoint,
      date: formattedDate,
      status: 'Pending',
      paymentMethod: document.querySelector('input[name="paymentMethod"]:checked').value,
      customer: {
        fullName: document.getElementById('full-name').value.trim(),
        phone: document.getElementById('phone-number').value.trim(),
        email: document.getElementById('email-address').value.trim(),
        ...deliveryDetails(),
        notes: document.getElementById('order-notes').value.trim()
      },
      items: currentCart,
      subtotal: subtotal,
      deliveryFee: DELIVERY_FEE,
      total: finalTotal
    };

    if (orderEndpoint) {
      const originalLabel = placeOrderButton.innerHTML;
      locationGroup.disabled = true;
      placeOrderButton.disabled = true;
      placeOrderButton.textContent = 'Sending order…';
      let error;
      try {
        error = await sendOrder(newOrder);
      } catch {
        error = 'We could not confirm your order. Your cart is saved. Please try again.';
      }
      if (error) {
        orderError.textContent = error;
        orderError.classList.remove('hidden');
        placeOrderButton.disabled = false;
        locationGroup.disabled = false;
        placeOrderButton.innerHTML = originalLabel;
        return;
      }
    }

    const orders = getOrders();
    orders.unshift(newOrder);
    saveOrders(orders);
    writeStorage(STORAGE_KEYS.LAST_ORDER, newOrder);

    if (JSON.stringify(getCart()) === JSON.stringify(currentCart)) saveCart([]);
    window.location.href = 'success.html';
  });
});
