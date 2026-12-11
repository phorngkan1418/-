/* =========================================================
   សំបុកអាហារ (FOODORDER) — MY ORDERS HISTORY & REORDER LOGIC
   Handles: Order History Render, Details Modal & Reorder
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const ordersList = document.getElementById('orders-list');
  const emptyState = document.getElementById('orders-empty-state');
  const toolbar = document.getElementById('orders-toolbar');
  const summaryText = document.getElementById('orders-summary-text');
  const loadDemoBtn = document.getElementById('load-demo-orders-btn');
  const emptyLoadDemoBtn = document.getElementById('empty-load-demo-btn');

  const modal = document.getElementById('order-details-modal');
  const modalTitle = document.getElementById('order-modal-title');
  const modalBody = document.getElementById('order-modal-body');
  const closeModalBtn = document.getElementById('close-order-modal');

  if (!ordersList) return;

  function getStatusClass(status) {
    const normalized = String(status).toLowerCase();
    const map = {
      pending: 'status-pending',
      confirmed: 'status-confirmed',
      preparing: 'status-preparing',
      completed: 'status-completed',
      cancelled: 'status-cancelled'
    };
    return map[normalized] || 'status-pending';
  }

  function handleReorder(order) {
    const cart = getCart();

    order.items.forEach((orderItem) => {
      const existingIdx = cart.findIndex((c) => String(c.id) === String(orderItem.id));
      if (existingIdx > -1) {
        cart[existingIdx].quantity += Number(orderItem.quantity) || 1;
      } else {
        cart.push({
          id: Number(orderItem.id),
          name: orderItem.name,
          price: Number(orderItem.price),
          image: orderItem.image,
          quantity: Number(orderItem.quantity) || 1
        });
      }
    });

    saveCart(cart);
    showToast(`Added items from ${order.orderId} back into your cart!`);
  }

  function openOrderDetailsModal(order) {
    modalTitle.textContent = `Order ${order.orderId}`;
    modalBody.innerHTML = '';

    const metaList = document.createElement('div');
    metaList.className = 'order-meta-grid';

    const fields = [
      { label: 'Status', value: order.status },
      { label: 'Order Date', value: order.date },
      { label: 'Customer', value: order.customer.fullName },
      { label: 'Phone', value: order.customer.phone },
      { label: 'Delivery Address', value: `${order.customer.address}, ${order.customer.city}` },
      { label: 'Payment Method', value: order.paymentMethod }
    ];

    fields.forEach((f) => {
      const box = document.createElement('div');
      box.className = 'meta-item';
      const lbl = document.createElement('span');
      lbl.className = 'meta-label';
      lbl.textContent = f.label;
      const val = document.createElement('strong');
      val.className = 'meta-value';
      val.textContent = f.value;
      box.appendChild(lbl);
      box.appendChild(val);
      metaList.appendChild(box);
    });

    modalBody.appendChild(metaList);

    if (order.customer.notes) {
      const noteBox = document.createElement('p');
      noteBox.className = 'about-text';
      noteBox.textContent = `Notes: ${order.customer.notes}`;
      modalBody.appendChild(noteBox);
    }

    const receipt = document.createElement('div');
    receipt.className = 'receipt-box';

    const h4 = document.createElement('h3');
    h4.textContent = 'Items Ordered';
    receipt.appendChild(h4);

    const itemsWrap = document.createElement('div');
    itemsWrap.className = 'receipt-items';

    order.items.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'receipt-item-row';
      const left = document.createElement('span');
      left.textContent = `${item.quantity}x ${item.name} (${formatCurrency(item.price)})`;
      const right = document.createElement('strong');
      right.textContent = formatCurrency(item.price * item.quantity);
      row.appendChild(left);
      row.appendChild(right);
      itemsWrap.appendChild(row);
    });

    receipt.appendChild(itemsWrap);

    const divider = document.createElement('div');
    divider.className = 'summary-divider';
    receipt.appendChild(divider);

    const totalRow = document.createElement('div');
    totalRow.className = 'summary-row summary-total';
    const totalLbl = document.createElement('span');
    totalLbl.textContent = 'Final Total (incl. $1.50 delivery)';
    const totalVal = document.createElement('span');
    totalVal.textContent = formatCurrency(order.total);
    totalRow.appendChild(totalLbl);
    totalRow.appendChild(totalVal);
    receipt.appendChild(totalRow);

    modalBody.appendChild(receipt);
    modal.classList.remove('hidden');
  }

  function loadSimulatedSampleOrders() {
    const existing = getOrders();
    const sampleOrders = [
      {
        orderId: 'FO-2026-1042',
        date: 'Dec 11, 2026, 11:45 AM',
        status: 'Preparing',
        paymentMethod: 'Simulated QR Payment',
        customer: {
          fullName: 'Dara Pich',
          phone: '012 889 432',
          email: 'dara@example.com',
          city: 'Phnom Penh',
          address: 'No. 45, Street 315, Boeung Kak 1',
          notes: 'Please call when arriving at the lobby.'
        },
        items: [
          { id: 1, name: 'Smoky Double Smash Burger', price: 8.50, image: FOOD_ITEMS[0].image, quantity: 2 },
          { id: 12, name: 'Iced Passion Fruit Sparkling Soda', price: 2.75, image: FOOD_ITEMS[11].image, quantity: 2 }
        ],
        subtotal: 22.50,
        deliveryFee: 1.50,
        total: 24.00
      },
      {
        orderId: 'FO-2026-1038',
        date: 'Dec 10, 2026, 07:20 PM',
        status: 'Completed',
        paymentMethod: 'Cash on Delivery',
        customer: {
          fullName: 'Sokha Chan',
          phone: '096 554 210',
          email: '',
          city: 'Phnom Penh',
          address: 'House 18B, Street 2004, Sen Sok',
          notes: ''
        },
        items: [
          { id: 3, name: 'Pepperoni Volcano Pizza', price: 12.00, image: FOOD_ITEMS[2].image, quantity: 1 },
          { id: 7, name: 'Crispy Honey Garlic Wings', price: 7.50, image: FOOD_ITEMS[6].image, quantity: 1 }
        ],
        subtotal: 19.50,
        deliveryFee: 1.50,
        total: 21.00
      },
      {
        orderId: 'FO-2026-1029',
        date: 'Dec 08, 2026, 01:15 PM',
        status: 'Confirmed',
        paymentMethod: 'Cash on Delivery',
        customer: {
          fullName: 'Bopha Meas',
          phone: '077 321 998',
          email: 'bopha@example.com',
          city: 'Phnom Penh',
          address: 'Apartment 4A, Street 63, BKK1',
          notes: 'Extra Kampot pepper dip.'
        },
        items: [
          { id: 5, name: 'Kampot Pepper Chicken Rice', price: 6.50, image: FOOD_ITEMS[4].image, quantity: 2 }
        ],
        subtotal: 13.00,
        deliveryFee: 1.50,
        total: 14.50
      },
      {
        orderId: 'FO-2026-1015',
        date: 'Dec 05, 2026, 06:00 PM',
        status: 'Cancelled',
        paymentMethod: 'Cash on Delivery',
        customer: {
          fullName: 'Vannak Keo',
          phone: '015 771 209',
          email: '',
          city: 'Phnom Penh',
          address: 'Street 1986, Phnom Penh Thmey',
          notes: 'Cancelled due to schedule change.'
        },
        items: [
          { id: 9, name: 'Wok-Charred Beef Chow Mein', price: 6.90, image: FOOD_ITEMS[8].image, quantity: 1 }
        ],
        subtotal: 6.90,
        deliveryFee: 1.50,
        total: 8.40
      }
    ];

    const merged = [...existing];
    sampleOrders.forEach((sample) => {
      if (!merged.some((o) => o.orderId === sample.orderId)) {
        merged.push(sample);
      }
    });

    saveOrders(merged);
    showToast('Simulated sample orders loaded!');
    renderOrders();
  }

  function renderOrders() {
    const orders = getOrders();
    ordersList.innerHTML = '';

    if (orders.length === 0) {
      toolbar.classList.add('hidden');
      emptyState.classList.remove('hidden');
      return;
    }

    toolbar.classList.remove('hidden');
    emptyState.classList.add('hidden');
    summaryText.textContent = `Showing ${orders.length} ${orders.length === 1 ? 'order' : 'orders'}`;

    orders.forEach((order) => {
      const card = document.createElement('article');
      card.className = 'order-card';

      const top = document.createElement('div');
      top.className = 'order-card-top';

      const idGroup = document.createElement('div');
      const idSpan = document.createElement('span');
      idSpan.className = 'order-id-text';
      idSpan.textContent = order.orderId;

      const dateSpan = document.createElement('p');
      dateSpan.className = 'order-date-text';
      dateSpan.textContent = order.date;

      idGroup.appendChild(idSpan);
      idGroup.appendChild(dateSpan);

      const statusBadge = document.createElement('span');
      statusBadge.className = `status-badge ${getStatusClass(order.status)}`;
      statusBadge.textContent = order.status;

      top.appendChild(idGroup);
      top.appendChild(statusBadge);

      const body = document.createElement('div');
      body.className = 'order-card-body';

      const productsCol = document.createElement('div');
      const prodLbl = document.createElement('span');
      prodLbl.className = 'meta-label';
      prodLbl.textContent = 'Ordered Items';
      const prodNames = document.createElement('p');
      prodNames.className = 'order-products-preview';
      prodNames.textContent = order.items.map((i) => `${i.quantity}x ${i.name}`).join(', ');
      productsCol.appendChild(prodLbl);
      productsCol.appendChild(prodNames);

      const payCol = document.createElement('div');
      payCol.className = 'order-meta-col';
      const payLbl = document.createElement('span');
      payLbl.textContent = 'Payment';
      const payVal = document.createElement('strong');
      payVal.textContent = order.paymentMethod;
      payCol.appendChild(payLbl);
      payCol.appendChild(payVal);

      const totalCol = document.createElement('div');
      totalCol.className = 'order-meta-col';
      const totalLbl = document.createElement('span');
      totalLbl.textContent = 'Total Amount';
      const totalVal = document.createElement('strong');
      totalVal.className = 'text-accent';
      totalVal.textContent = formatCurrency(order.total);
      totalCol.appendChild(totalLbl);
      totalCol.appendChild(totalVal);

      body.appendChild(productsCol);
      body.appendChild(payCol);
      body.appendChild(totalCol);

      const footer = document.createElement('div');
      footer.className = 'order-card-footer';

      const detailsBtn = document.createElement('button');
      detailsBtn.type = 'button';
      detailsBtn.className = 'btn btn-outline btn-sm';
      detailsBtn.innerHTML = '<i class="fa-solid fa-eye"></i> View Order Details';
      detailsBtn.addEventListener('click', () => openOrderDetailsModal(order));

      const reorderBtn = document.createElement('button');
      reorderBtn.type = 'button';
      reorderBtn.className = 'btn btn-primary btn-sm';
      reorderBtn.innerHTML = '<i class="fa-solid fa-rotate-right"></i> Reorder';
      reorderBtn.addEventListener('click', () => handleReorder(order));

      footer.appendChild(detailsBtn);
      footer.appendChild(reorderBtn);

      card.appendChild(top);
      card.appendChild(body);
      card.appendChild(footer);
      ordersList.appendChild(card);
    });
  }

  closeModalBtn.addEventListener('click', () => modal.classList.add('hidden'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.add('hidden');
  });

  loadDemoBtn.addEventListener('click', loadSimulatedSampleOrders);
  emptyLoadDemoBtn.addEventListener('click', loadSimulatedSampleOrders);

  renderOrders();
});
