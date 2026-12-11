/* =========================================================
   សំបុកអាហារ (FOODORDER) — MENU PAGE LOGIC
   Handles: Category Filtering, Search, Sorting & Card Render
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const menuGrid = document.getElementById('menu-grid');
  const categoryTabs = document.getElementById('category-tabs');
  const searchInput = document.getElementById('menu-search');
  const clearSearchBtn = document.getElementById('clear-search-btn');
  const sortSelect = document.getElementById('menu-sort');
  const resultsCount = document.getElementById('results-count');
  const emptyState = document.getElementById('menu-empty-state');
  const resetFiltersBtn = document.getElementById('reset-filters-btn');

  if (!menuGrid) return;

  // Read optional ?category= parameter from URL (e.g., from Homepage category cards)
  const urlParams = new URLSearchParams(window.location.search);
  const initialCategoryParam = urlParams.get('category');

  let activeCategory = 'All';
  if (initialCategoryParam) {
    const matched = FOOD_CATEGORIES.find(
      (c) => c.name.toLowerCase() === initialCategoryParam.toLowerCase()
    );
    if (matched) activeCategory = matched.name;
  }

  let searchQuery = '';
  let sortBy = 'default';

  /**
   * Build category filter buttons dynamically from FOOD_CATEGORIES.
   */
  function renderCategoryTabs() {
    categoryTabs.innerHTML = '';
    FOOD_CATEGORIES.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `category-tab ${cat.name === activeCategory ? 'active' : ''}`;
      btn.textContent = cat.name;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(cat.name === activeCategory));

      btn.addEventListener('click', () => {
        activeCategory = cat.name;
        renderCategoryTabs();
        renderMenu();
      });

      categoryTabs.appendChild(btn);
    });
  }

  /**
   * Build a single food card using safe DOM elements.
   */
  function createFoodCard(food) {
    const card = document.createElement('article');
    card.className = 'food-card';

    const imgWrap = document.createElement('div');
    imgWrap.className = 'food-card-img-wrap';

    const img = document.createElement('img');
    img.src = food.image;
    img.alt = food.name;
    img.className = 'food-card-img';
    img.loading = 'lazy';
    imgWrap.appendChild(img);

    if (food.badge) {
      const badge = document.createElement('span');
      badge.className = 'food-badge';
      badge.textContent = food.badge;
      imgWrap.appendChild(badge);
    }

    const body = document.createElement('div');
    body.className = 'food-card-body';

    const meta = document.createElement('div');
    meta.className = 'food-card-meta';

    const catSpan = document.createElement('span');
    catSpan.className = 'food-category';
    catSpan.textContent = food.category;

    const ratingSpan = document.createElement('span');
    ratingSpan.className = 'food-rating';
    const starIcon = document.createElement('i');
    starIcon.className = 'fa-solid fa-star';
    ratingSpan.appendChild(starIcon);
    ratingSpan.append(` ${food.rating.toFixed(1)}`);

    meta.appendChild(catSpan);
    meta.appendChild(ratingSpan);

    const title = document.createElement('h3');
    title.className = 'food-title';
    title.textContent = food.name;

    const desc = document.createElement('p');
    desc.className = 'food-desc';
    desc.textContent = food.description;

    const footer = document.createElement('div');
    footer.className = 'food-card-footer';

    const price = document.createElement('span');
    price.className = 'food-price';
    price.textContent = formatCurrency(food.price);

    const btnGroup = document.createElement('div');
    btnGroup.className = 'food-card-btns';

    const detailsLink = document.createElement('a');
    detailsLink.href = `food-details.html?id=${encodeURIComponent(food.id)}`;
    detailsLink.className = 'btn btn-outline btn-sm';
    detailsLink.title = 'View Details';
    detailsLink.setAttribute('aria-label', `View details for ${food.name}`);
    const eyeIcon = document.createElement('i');
    eyeIcon.className = 'fa-solid fa-eye';
    detailsLink.appendChild(eyeIcon);

    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'btn btn-primary btn-sm';
    const cartIcon = document.createElement('i');
    cartIcon.className = 'fa-solid fa-cart-plus';
    addBtn.appendChild(cartIcon);
    addBtn.append(' Add');

    addBtn.addEventListener('click', () => {
      addItemToCart(food, 1);
    });

    btnGroup.appendChild(detailsLink);
    btnGroup.appendChild(addBtn);

    footer.appendChild(price);
    footer.appendChild(btnGroup);

    body.appendChild(meta);
    body.appendChild(title);
    body.appendChild(desc);
    body.appendChild(footer);

    card.appendChild(imgWrap);
    card.appendChild(body);
    return card;
  }

  /**
   * Filter, search, sort, and render the menu grid.
   */
  function renderMenu() {
    const query = searchQuery.trim().toLowerCase();

    let filtered = FOOD_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });

    if (sortBy === 'price-asc') {
      filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      filtered = [...filtered].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating-desc') {
      filtered = [...filtered].sort((a, b) => b.rating - a.rating);
    }

    menuGrid.innerHTML = '';

    if (filtered.length === 0) {
      emptyState.classList.remove('hidden');
      resultsCount.textContent = '0 dishes found';
      return;
    }

    emptyState.classList.add('hidden');
    resultsCount.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? 'dish' : 'dishes'}${activeCategory !== 'All' ? ` in ${activeCategory}` : ''}`;

    filtered.forEach((food) => {
      menuGrid.appendChild(createFoodCard(food));
    });
  }

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    clearSearchBtn.classList.toggle('hidden', searchQuery.length === 0);
    renderMenu();
  });

  clearSearchBtn.addEventListener('click', () => {
    searchQuery = '';
    searchInput.value = '';
    clearSearchBtn.classList.add('hidden');
    searchInput.focus();
    renderMenu();
  });

  sortSelect.addEventListener('change', (e) => {
    sortBy = e.target.value;
    renderMenu();
  });

  resetFiltersBtn.addEventListener('click', () => {
    activeCategory = 'All';
    searchQuery = '';
    sortBy = 'default';
    searchInput.value = '';
    sortSelect.value = 'default';
    clearSearchBtn.classList.add('hidden');
    renderCategoryTabs();
    renderMenu();
  });

  renderCategoryTabs();
  renderMenu();
});
