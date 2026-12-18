/* =========================================================
   សំបុកអាហារ (FOODORDER) — FOOD DETAILS PAGE LOGIC
   Handles: URL ID Validation, Ingredients & Quantity Add
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('food-details-container');
  const notFoundState = document.getElementById('food-not-found');
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const foodId = params.get('id');

  const food = FOOD_ITEMS.find((item) => String(item.id) === String(foodId));

  // Validate that the requested food exists
  if (!food) {
    notFoundState.classList.remove('hidden');
    return;
  }

  document.title = `${food.name} | សំបុកអាហារ`;

  let quantity = 1;

  const grid = document.createElement('div');
  grid.className = 'details-grid';

  const img = document.createElement('img');
  img.src = food.image;
  img.alt = food.name;
  img.className = 'details-image';

  const info = document.createElement('div');

  const badges = document.createElement('div');
  badges.className = 'details-badges';

  const catBadge = document.createElement('span');
  catBadge.className = 'details-category';
  catBadge.textContent = food.category;

  const ratingBadge = document.createElement('span');
  ratingBadge.className = 'details-rating';
  const starIcon = document.createElement('i');
  starIcon.className = 'fa-solid fa-star';
  ratingBadge.appendChild(starIcon);
  ratingBadge.append(` ${food.rating.toFixed(1)} (Verified Customer Rating)`);

  badges.appendChild(catBadge);
  badges.appendChild(ratingBadge);

  const title = document.createElement('h1');
  title.className = 'details-title';
  title.textContent = food.name;

  const price = document.createElement('div');
  price.className = 'details-price';
  price.textContent = formatCurrency(food.price);

  const desc = document.createElement('p');
  desc.className = 'details-desc';
  desc.textContent = food.description;

  const ingBox = document.createElement('div');
  ingBox.className = 'ingredients-box';

  const ingHeading = document.createElement('h3');
  ingHeading.textContent = 'Fresh Ingredients';

  const ingList = document.createElement('div');
  ingList.className = 'ingredients-list';

  (food.ingredients || []).forEach((ingredient) => {
    const chip = document.createElement('span');
    chip.className = 'ingredient-chip';
    chip.textContent = ingredient;
    ingList.appendChild(chip);
  });

  ingBox.appendChild(ingHeading);
  ingBox.appendChild(ingList);

  const actions = document.createElement('div');
  actions.className = 'details-actions';

  const qtyControl = document.createElement('div');
  qtyControl.className = 'qty-control';

  const decBtn = document.createElement('button');
  decBtn.type = 'button';
  decBtn.className = 'qty-btn';
  decBtn.setAttribute('aria-label', 'Decrease quantity');
  decBtn.innerHTML = '<i class="fa-solid fa-minus"></i>';

  const qtyVal = document.createElement('span');
  qtyVal.className = 'qty-value';
  qtyVal.textContent = String(quantity);

  const incBtn = document.createElement('button');
  incBtn.type = 'button';
  incBtn.className = 'qty-btn';
  incBtn.setAttribute('aria-label', 'Increase quantity');
  incBtn.innerHTML = '<i class="fa-solid fa-plus"></i>';

  decBtn.addEventListener('click', () => {
    if (quantity > 1) {
      quantity -= 1;
      qtyVal.textContent = String(quantity);
    }
  });

  incBtn.addEventListener('click', () => {
    if (quantity < 20) {
      quantity += 1;
      qtyVal.textContent = String(quantity);
    }
  });

  qtyControl.appendChild(decBtn);
  qtyControl.appendChild(qtyVal);
  qtyControl.appendChild(incBtn);

  const addBtn = document.createElement('button');
  addBtn.type = 'button';
  addBtn.className = 'btn btn-primary';
  addBtn.innerHTML = '<i class="fa-solid fa-cart-plus"></i> Add to Cart';

  addBtn.addEventListener('click', () => {
    addItemToCart(food, quantity);
  });

  const viewCartLink = document.createElement('a');
  viewCartLink.href = 'cart.html';
  viewCartLink.className = 'btn btn-outline';
  viewCartLink.textContent = 'View Cart';

  actions.appendChild(qtyControl);
  actions.appendChild(addBtn);
  actions.appendChild(viewCartLink);

  info.appendChild(badges);
  info.appendChild(title);
  info.appendChild(price);
  info.appendChild(desc);
  if (ingList.childElementCount) info.appendChild(ingBox);
  info.appendChild(actions);

  grid.appendChild(img);
  grid.appendChild(info);
  container.appendChild(grid);
});
