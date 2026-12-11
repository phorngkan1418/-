/* =========================================================
   សំបុកអាហារ (FOODORDER) — SHOPPING CART PAGE LOGIC
   Handles: Item Quantity Updates, Removal, Totals & Clear Cart
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const cartContent = document.getElementById('cart-content');
  const emptyCartState = document.getElementById('empty-cart-state');
  const cartList = document.getElementById('cart-list');
  const cartItemsLabel = document.getElementById('cart-items-label');
  const subtotalEl = document.getElementById('cart-subtotal');
  const deliveryEl = document.getElementById('cart-delivery');
  const totalEl = document.getElementById('cart-total');

  const clearCartBtn = document.getElementById('clear-cart-btn');
  const clearModal = document.getElementById('clear-cart-modal');
  const cancelClearBtn = document.getElementById('cancel-clear-btn');
  const confirmClearBtn = document.getElementById('confirm-clear-btn');

  if (!cartList) return;

  function updateItemQuantity(id, delta) {
    const cart = getCart();
    const index = cart.findIndex((item) => String(item.id) === String(id));
    if (index === -1) return;

    const newQty = cart[index].quantity + delta;
    if (newQty <= 0) {
      const removedName = cart[index].name;
      cart.splice(index, 1);
      saveCart(cart);
      showToast(`Removed "${removedName}" from cart.`);
    } else {
      cart[index].quantity = newQty;
      saveCart(cart);
    }
    renderCart();
  }

  function removeCartItem(id) {
    const cart = getCart();
    const item = cart.find((entry) => String(entry.id) === String(id));
    const updated = cart.filter((entry) => String(entry.id) !== String(id));
    saveCart(updated);
    if (item) showToast(`Removed "${item.name}" from cart.`);
    renderCart();
  }

  function renderCart() {
    const cart = getCart();

    if (cart.length === 0) {
      cartContent.classList.add('hidden');
      emptyCartState.classList.remove('hidden');
      subtotalEl.textContent = '$0.00';
      deliveryEl.textContent = '$0.00';
      totalEl.textContent = '$0.00';
      return;
    }

    cartContent.classList.remove('hidden');
    emptyCartState.classList.add('hidden');
    cartList.innerHTML = '';

    let subtotal = 0;
    let totalCount = 0;

    cart.forEach((item) => {
      const itemTotal = item.price * item.quantity;
      subtotal += itemTotal;
      totalCount += item.quantity;

      const row = document.createElement('div');
      row.className = 'cart-item';

      const img = document.createElement('img');
      img.src = item.image;
      img.alt = item.name;
      img.className = 'cart-item-img';

      const info = document.createElement('div');
      info.className = 'cart-item-info';

      const title = document.createElement('h3');
      title.textContent = item.name;

      const unitPrice = document.createElement('p');
      unitPrice.className = 'cart-item-unit';
      unitPrice.textContent = `${formatCurrency(item.price)} each`;

      info.appendChild(title);
      info.appendChild(unitPrice);

      const qtyControl = document.createElement('div');
      qtyControl.className = 'qty-control';

      const decBtn = document.createElement('button');
      decBtn.type = 'button';
      decBtn.className = 'qty-btn';
      decBtn.setAttribute('aria-label', `Decrease quantity of ${item.name}`);
      decBtn.innerHTML = '<i class="fa-solid fa-minus"></i>';
      decBtn.addEventListener('click', () => updateItemQuantity(item.id, -1));

      const qtyVal = document.createElement('span');
      qtyVal.className = 'qty-value';
      qtyVal.textContent = String(item.quantity);

      const incBtn = document.createElement('button');
      incBtn.type = 'button';
      incBtn.className = 'qty-btn';
      incBtn.setAttribute('aria-label', `Increase quantity of ${item.name}`);
      incBtn.innerHTML = '<i class="fa-solid fa-plus"></i>';
      incBtn.addEventListener('click', () => updateItemQuantity(item.id, 1));

      qtyControl.appendChild(decBtn);
      qtyControl.appendChild(qtyVal);
      qtyControl.appendChild(incBtn);

      const rightGroup = document.createElement('div');
      rightGroup.style.display = 'flex';
      rightGroup.style.alignItems = 'center';
      rightGroup.style.gap = '0.75rem';

      const itemSubtotal = document.createElement('span');
      itemSubtotal.className = 'cart-item-subtotal';
      itemSubtotal.textContent = formatCurrency(itemTotal);

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'icon-remove-btn';
      removeBtn.setAttribute('aria-label', `Remove ${item.name}`);
      removeBtn.innerHTML = '<i class="fa-solid fa-trash-can"></i>';
      removeBtn.addEventListener('click', () => removeCartItem(item.id));

      rightGroup.appendChild(itemSubtotal);
      rightGroup.appendChild(removeBtn);

      row.appendChild(img);
      row.appendChild(info);
      row.appendChild(qtyControl);
      row.appendChild(rightGroup);

      cartList.appendChild(row);
    });

    const finalTotal = subtotal + DELIVERY_FEE;

    cartItemsLabel.textContent = String(totalCount);
    subtotalEl.textContent = formatCurrency(subtotal);
    deliveryEl.textContent = formatCurrency(DELIVERY_FEE);
    totalEl.textContent = formatCurrency(finalTotal);
  }

  clearCartBtn.addEventListener('click', () => {
    clearModal.classList.remove('hidden');
  });

  cancelClearBtn.addEventListener('click', () => {
    clearModal.classList.add('hidden');
  });

  confirmClearBtn.addEventListener('click', () => {
    saveCart([]);
    clearModal.classList.add('hidden');
    showToast('Shopping cart cleared.');
    renderCart();
  });

  renderCart();
});
