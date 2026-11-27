(function () {
  'use strict';

  const CURRENCY = 'USD';
  const TAX_RATE = 0.0825;
  const FREE_SHIPPING_THRESHOLD = 100;
  const PROMO_CODES = {
    WELCOME10: 0.10,
  };

  const PRODUCTS = [
    {
      id: 'NG-AUD-001',
      name: 'Studio ANC Headphones',
      brand: 'NovaGear',
      category: 'Audio',
      variant: 'Obsidian Black',
      price: 249.00,
      badge: 'Best Seller',
      rating: '4.9',
      description: 'Adaptive active noise cancellation with 40-hour battery life and multipoint Bluetooth.',
      specs: ['40-hour playback with ANC', 'USB-C fast charge (10 min = 5 hrs)', 'Memory-foam ear cushions'],
      color: '#0ea5e9',
      accent: '#0f172a',
      shape: 'headphones',
    },
    {
      id: 'NG-AUD-002',
      name: 'Pulse True Wireless Earbuds',
      brand: 'NovaGear',
      category: 'Audio',
      variant: 'Arctic White',
      price: 129.00,
      badge: 'New',
      rating: '4.8',
      description: 'Compact in-ear monitors tuned for crisp vocals, spatial audio, and IPX5 sweat resistance.',
      specs: ['IPX5 water resistance', 'Wireless charging case', 'Low-latency mode'],
      color: '#6366f1',
      accent: '#1e1b4b',
      shape: 'earbuds',
    },
    {
      id: 'NG-WRK-003',
      name: 'Tactile 75% Mechanical Keyboard',
      brand: 'NovaGear',
      category: 'Workspace',
      variant: 'Slate Gray',
      price: 159.00,
      badge: 'Best Seller',
      rating: '4.9',
      description: 'Hot-swappable aluminum frame keyboard with pre-lubed tactile switches and tri-mode wireless.',
      specs: ['CNC anodized aluminum case', 'Hot-swappable 5-pin PCB', 'Mac & Windows keycaps included'],
      color: '#14b8a6',
      accent: '#134e4a',
      shape: 'keyboard',
    },
    {
      id: 'NG-WRK-004',
      name: 'Ergo Precision Wireless Mouse',
      brand: 'NovaGear',
      category: 'Workspace',
      variant: 'Graphite',
      price: 79.00,
      badge: '',
      rating: '4.7',
      description: 'Sculpted ergonomic profile with electromagnetic scroll wheel and 8000 DPI optical sensor.',
      specs: ['Connects up to 3 devices', 'Silent primary clicks', '70-day rechargeable battery'],
      color: '#f59e0b',
      accent: '#451a03',
      shape: 'mouse',
    },
    {
      id: 'NG-WRK-005',
      name: 'Aero Aluminum Laptop Stand',
      brand: 'NovaGear',
      category: 'Workspace',
      variant: 'Silver',
      price: 54.00,
      badge: '',
      rating: '4.8',
      description: 'Elevates your screen to eye level with open-frame ventilation and anti-slip silicone pads.',
      specs: ['Fits 13" to 16" laptops', 'Cable routing cutout', 'Solid 4mm brushed aluminum'],
      color: '#64748b',
      accent: '#0f172a',
      shape: 'stand',
    },
    {
      id: 'NG-EVD-006',
      name: 'Commuter Tech Backpack 22L',
      brand: 'NovaGear',
      category: 'Everyday',
      variant: 'Midnight Navy',
      price: 139.00,
      badge: 'Best Seller',
      rating: '4.9',
      description: 'Weather-resistant recycled nylon pack with suspended 16" laptop sleeve and luggage pass-through.',
      specs: ['22L structured capacity', 'YKK AquaGuard zippers', 'Hidden quick-access pocket'],
      color: '#2563eb',
      accent: '#172554',
      shape: 'backpack',
    },
    {
      id: 'NG-EVD-007',
      name: 'GaN 100W 4-Port Travel Charger',
      brand: 'NovaGear',
      category: 'Everyday',
      variant: 'Matte Black',
      price: 68.00,
      badge: 'New',
      rating: '4.8',
      description: 'Power a laptop, tablet, and phone simultaneously from one pocket-sized GaN wall adapter.',
      specs: ['3x USB-C PD + 1x USB-A', 'Foldable prongs', 'Active thermal protection'],
      color: '#10b981',
      accent: '#064e3b',
      shape: 'charger',
    },
    {
      id: 'NG-EVD-008',
      name: 'Insulated Titanium Bottle 650ml',
      brand: 'NovaGear',
      category: 'Everyday',
      variant: 'Brushed Steel',
      price: 42.00,
      badge: '',
      rating: '4.7',
      description: 'Ultralight double-wall vacuum bottle that keeps drinks cold for 24 hours or hot for 12.',
      specs: ['Zero metallic aftertaste', 'Leak-proof wide-mouth lid', 'Dishwasher safe'],
      color: '#ec4899',
      accent: '#500724',
      shape: 'bottle',
    },
  ];

  // State
  let activeCategory = 'all';
  let searchQuery = '';
  let sortOrder = 'featured';
  let appliedPromo = null;
  let shippingTier = 'Standard';
  let cart = loadCart();
  let toastTimer = null;

  // DOM references
  const productGrid = document.getElementById('product-grid');
  const catalogHeading = document.getElementById('catalog-heading');
  const catalogCount = document.getElementById('catalog-count');
  const searchInput = document.getElementById('search-input');
  const sortSelect = document.getElementById('sort-select');
  const cartTrigger = document.getElementById('cart-trigger');
  const cartBadge = document.getElementById('cart-badge');
  const cartDrawer = document.getElementById('cart-drawer');
  const closeCartBtn = document.getElementById('close-cart-btn');
  const cartItemsEl = document.getElementById('cart-items');
  const cartSummaryEl = document.getElementById('cart-summary');
  const cartFooterEl = document.getElementById('cart-footer');
  const promoForm = document.getElementById('promo-form');
  const promoInput = document.getElementById('promo-input');
  const promoFeedback = document.getElementById('promo-feedback');
  const checkoutBtn = document.getElementById('checkout-btn');
  const backdrop = document.getElementById('backdrop');
  const productModal = document.getElementById('product-modal');
  const productModalBody = document.getElementById('product-modal-body');
  const checkoutModal = document.getElementById('checkout-modal');
  const checkoutStepsEl = document.getElementById('checkout-steps');
  const shippingForm = document.getElementById('shipping-form');
  const paymentForm = document.getElementById('payment-form');
  const backToShippingBtn = document.getElementById('back-to-shipping-btn');
  const checkoutSummaryBox = document.getElementById('checkout-summary-box');
  const orderConfirmation = document.getElementById('order-confirmation');
  const heroFeaturedBtn = document.getElementById('hero-featured-btn');
  const toastEl = document.getElementById('toast');

  // GA4 dataLayer helper
  function pushEcommerceEvent(eventName, ecommercePayload) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ ecommerce: null });
    window.dataLayer.push({
      event: eventName,
      ecommerce: ecommercePayload,
    });
  }

  function toGa4Item(product, quantity, index) {
    const item = {
      item_id: product.id,
      item_name: product.name,
      item_brand: product.brand,
      item_category: product.category,
      item_variant: product.variant,
      price: Number(product.price.toFixed(2)),
      quantity: quantity,
    };
    if (typeof index === 'number') {
      item.index = index;
    }
    return item;
  }

  function roundMoney(amount) {
    return Number(amount.toFixed(2));
  }

  function formatMoney(amount) {
    return '$' + amount.toFixed(2);
  }

  // Persistence
  function loadCart() {
    try {
      const raw = localStorage.getItem('novagear_cart_v1');
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem('novagear_cart_v1', JSON.stringify(cart));
    } catch (_) {
      // Ignore storage quota errors in restricted browsers.
    }
  }

  // Product SVG generator (zero external asset dependencies)
  function renderProductSvg(product) {
    const c = product.color;
    const a = product.accent;
    switch (product.shape) {
      case 'headphones':
        return `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M55 86C55 52 80 28 110 28C140 28 165 52 165 86" stroke="${a}" stroke-width="10" stroke-linecap="round"/>
          <rect x="44" y="76" width="24" height="46" rx="12" fill="${c}"/>
          <rect x="152" y="76" width="24" height="46" rx="12" fill="${c}"/>
          <rect x="64" y="84" width="8" height="30" rx="4" fill="${a}"/>
          <rect x="148" y="84" width="8" height="30" rx="4" fill="${a}"/>
        </svg>`;
      case 'earbuds':
        return `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="62" y="34" width="96" height="82" rx="28" fill="${a}"/>
          <circle cx="94" cy="70" r="16" fill="${c}"/>
          <circle cx="126" cy="70" r="16" fill="${c}"/>
          <rect x="90" y="76" width="8" height="22" rx="4" fill="#fff"/>
          <rect x="122" y="76" width="8" height="22" rx="4" fill="#fff"/>
        </svg>`;
      case 'keyboard':
        return `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="24" y="42" width="172" height="68" rx="12" fill="${a}"/>
          <rect x="36" y="54" width="18" height="14" rx="3" fill="${c}"/>
          <rect x="58" y="54" width="18" height="14" rx="3" fill="#e2e8f0"/>
          <rect x="80" y="54" width="18" height="14" rx="3" fill="#e2e8f0"/>
          <rect x="102" y="54" width="18" height="14" rx="3" fill="#e2e8f0"/>
          <rect x="124" y="54" width="18" height="14" rx="3" fill="#e2e8f0"/>
          <rect x="146" y="54" width="18" height="14" rx="3" fill="#e2e8f0"/>
          <rect x="168" y="54" width="16" height="14" rx="3" fill="${c}"/>
          <rect x="36" y="74" width="26" height="14" rx="3" fill="#cbd5e1"/>
          <rect x="66" y="74" width="88" height="14" rx="3" fill="#f8fafc"/>
          <rect x="158" y="74" width="26" height="14" rx="3" fill="${c}"/>
        </svg>`;
      case 'mouse':
        return `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="76" y="24" width="68" height="102" rx="34" fill="${a}"/>
          <line x1="110" y1="24" x2="110" y2="66" stroke="#fff" stroke-width="2" stroke-opacity="0.3"/>
          <rect x="105" y="40" width="10" height="22" rx="5" fill="${c}"/>
        </svg>`;
      case 'stand':
        return `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M52 114H168" stroke="${a}" stroke-width="10" stroke-linecap="round"/>
          <path d="M74 112L144 46" stroke="${c}" stroke-width="10" stroke-linecap="round"/>
          <path d="M62 64L154 38" stroke="${a}" stroke-width="10" stroke-linecap="round"/>
        </svg>`;
      case 'backpack':
        return `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M92 34C92 22 128 22 128 34" stroke="${a}" stroke-width="8" stroke-linecap="round"/>
          <rect x="66" y="34" width="88" height="92" rx="22" fill="${a}"/>
          <rect x="80" y="72" width="60" height="38" rx="10" fill="${c}"/>
          <line x1="92" y1="84" x2="128" y2="84" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
        </svg>`;
      case 'charger':
        return `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="68" y="34" width="84" height="82" rx="16" fill="${a}"/>
          <rect x="86" y="54" width="48" height="10" rx="5" fill="${c}"/>
          <rect x="86" y="72" width="48" height="10" rx="5" fill="${c}"/>
          <rect x="94" y="90" width="32" height="8" rx="4" fill="#e2e8f0"/>
        </svg>`;
      default:
        return `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="94" y="20" width="32" height="16" rx="4" fill="${a}"/>
          <rect x="82" y="36" width="56" height="92" rx="16" fill="${c}"/>
          <rect x="92" y="56" width="36" height="10" rx="5" fill="#fff" fill-opacity="0.45"/>
        </svg>`;
    }
  }

  // Filtering & sorting
  function getFilteredProducts() {
    const q = searchQuery.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const catMatch = activeCategory === 'all' || p.category === activeCategory;
      const textMatch = !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return catMatch && textMatch;
    });

    if (sortOrder === 'price-asc') {
      list = list.slice().sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'price-desc') {
      list = list.slice().sort((a, b) => b.price - a.price);
    }
    return list;
  }

  function renderCatalog(emitListEvent) {
    const list = getFilteredProducts();
    const listName = activeCategory === 'all' ? 'All Products' : activeCategory;
    catalogHeading.textContent = listName;
    catalogCount.textContent = `${list.length} ${list.length === 1 ? 'item' : 'items'}`;

    if (list.length === 0) {
      productGrid.innerHTML = `
        <div class="empty-state">
          <h3>No matching gear found</h3>
          <p class="muted">Try clearing your search or switching categories.</p>
        </div>`;
      return;
    }

    productGrid.innerHTML = list
      .map((product, index) => `
        <article class="product-card" data-product-id="${product.id}" data-index="${index}">
          <div class="product-media" data-action="view">
            ${product.badge ? `<span class="product-tag">${product.badge}</span>` : ''}
            ${renderProductSvg(product)}
          </div>
          <div class="product-content">
            <div class="product-meta">
              <span>${product.category}</span>
              <span>&#9733; ${product.rating}</span>
            </div>
            <h3 class="product-title" data-action="view">${product.name}</h3>
            <p class="product-desc">${product.description}</p>
            <div class="product-footer">
              <span class="product-price">${formatMoney(product.price)}</span>
              <button type="button" class="btn btn-primary btn-sm" data-action="add">Add to Cart</button>
            </div>
          </div>
        </article>
      `)
      .join('');

    if (emitListEvent) {
      pushEcommerceEvent('view_item_list', {
        item_list_id: activeCategory.toLowerCase(),
        item_list_name: listName,
        items: list.map((p, idx) => toGa4Item(p, 1, idx)),
      });
    }
  }

  // Cart calculations
  function calculateTotals() {
    const subtotal = roundMoney(
      cart.reduce((sum, entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.id);
        return sum + (product ? product.price * entry.quantity : 0);
      }, 0)
    );
    const discountRate = appliedPromo ? PROMO_CODES[appliedPromo] || 0 : 0;
    const discount = roundMoney(subtotal * discountRate);
    const discountedSubtotal = roundMoney(subtotal - discount);
    const shipping = subtotal === 0
      ? 0
      : shippingTier === 'Express'
        ? 15.00
        : discountedSubtotal >= FREE_SHIPPING_THRESHOLD
          ? 0
          : 8.00;
    const tax = roundMoney(discountedSubtotal * TAX_RATE);
    const total = roundMoney(discountedSubtotal + shipping + tax);
    return { subtotal, discount, shipping, tax, total };
  }

  function getCartGa4Items() {
    return cart
      .map((entry, idx) => {
        const product = PRODUCTS.find((p) => p.id === entry.id);
        return product ? toGa4Item(product, entry.quantity, idx) : null;
      })
      .filter(Boolean);
  }

  function updateCartBadge() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = String(count);
  }

  function renderCart() {
    updateCartBadge();

    if (cart.length === 0) {
      cartItemsEl.innerHTML = `
        <div class="empty-state">
          <h3>Your cart is empty</h3>
          <p class="muted">Add items from the catalog to test checkout events.</p>
        </div>`;
      cartFooterEl.hidden = true;
      return;
    }

    cartFooterEl.hidden = false;
    cartItemsEl.innerHTML = cart
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.id);
        if (!product) return '';
        return `
          <div class="cart-item" data-cart-id="${product.id}">
            <div class="cart-thumb">${renderProductSvg(product)}</div>
            <div>
              <div class="cart-item-top">
                <span class="cart-item-title">${product.name}</span>
                <strong>${formatMoney(product.price * entry.quantity)}</strong>
              </div>
              <p class="muted" style="font-size:0.82rem;">${product.variant} &middot; ${formatMoney(product.price)}</p>
              <div class="cart-item-controls">
                <div class="qty-control">
                  <button type="button" data-cart-action="dec" aria-label="Decrease quantity">&minus;</button>
                  <span>${entry.quantity}</span>
                  <button type="button" data-cart-action="inc" aria-label="Increase quantity">+</button>
                </div>
                <button type="button" class="remove-btn" data-cart-action="remove">Remove</button>
              </div>
            </div>
          </div>`;
      })
      .join('');

    const totals = calculateTotals();
    cartSummaryEl.innerHTML = `
      <div class="summary-row"><span>Subtotal</span><span>${formatMoney(totals.subtotal)}</span></div>
      ${totals.discount > 0 ? `<div class="summary-row"><span>Discount (${appliedPromo})</span><span>-${formatMoney(totals.discount)}</span></div>` : ''}
      <div class="summary-row"><span>Estimated Shipping</span><span>${totals.shipping === 0 ? 'Free' : formatMoney(totals.shipping)}</span></div>
      <div class="summary-row"><span>Estimated Tax</span><span>${formatMoney(totals.tax)}</span></div>
      <div class="summary-row total"><span>Total</span><span>${formatMoney(totals.total)}</span></div>
    `;
  }

  function addToCart(productId, quantity) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const qty = quantity || 1;
    const existing = cart.find((item) => item.id === productId);
    if (existing) {
      existing.quantity += qty;
    } else {
      cart.push({ id: productId, quantity: qty });
    }
    saveCart();
    renderCart();

    pushEcommerceEvent('add_to_cart', {
      currency: CURRENCY,
      value: roundMoney(product.price * qty),
      items: [toGa4Item(product, qty)],
    });

    showToast(`Added ${product.name} to cart`);
  }

  function removeFromCart(productId, quantityToRemove) {
    const product = PRODUCTS.find((p) => p.id === productId);
    const index = cart.findIndex((item) => item.id === productId);
    if (!product || index === -1) return;

    const currentQty = cart[index].quantity;
    const removedQty = quantityToRemove ? Math.min(quantityToRemove, currentQty) : currentQty;

    if (removedQty >= currentQty) {
      cart.splice(index, 1);
    } else {
      cart[index].quantity -= removedQty;
    }
    saveCart();
    renderCart();

    pushEcommerceEvent('remove_from_cart', {
      currency: CURRENCY,
      value: roundMoney(product.price * removedQty),
      items: [toGa4Item(product, removedQty)],
    });
  }

  // Modals & drawer helpers
  function closeAllOverlays() {
    backdrop.hidden = true;
    productModal.hidden = true;
    cartDrawer.hidden = true;
    checkoutModal.hidden = true;
  }

  function openProductModal(productId, listIndex) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const listName = activeCategory === 'all' ? 'All Products' : activeCategory;
    pushEcommerceEvent('select_item', {
      item_list_id: activeCategory.toLowerCase(),
      item_list_name: listName,
      items: [toGa4Item(product, 1, listIndex)],
    });

    pushEcommerceEvent('view_item', {
      currency: CURRENCY,
      value: roundMoney(product.price),
      items: [toGa4Item(product, 1)],
    });

    productModalBody.innerHTML = `
      <div class="product-modal-visual">${renderProductSvg(product)}</div>
      <div>
        <span class="eyebrow">${product.category}</span>
        <h2 id="modal-product-title" style="margin:4px 0 8px;">${product.name}</h2>
        <p class="muted" style="margin-bottom:10px;">${product.variant} &middot; SKU ${product.id} &middot; &#9733; ${product.rating}</p>
        <p style="margin:0 0 12px;">${product.description}</p>
        <ul class="product-specs">
          ${product.specs.map((spec) => `<li>${spec}</li>`).join('')}
        </ul>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
          <strong style="font-size:1.4rem;">${formatMoney(product.price)}</strong>
          <button type="button" class="btn btn-primary" id="modal-add-btn">Add to Cart</button>
        </div>
      </div>
    `;

    document.getElementById('modal-add-btn').addEventListener('click', () => {
      addToCart(product.id, 1);
      closeAllOverlays();
    });

    closeAllOverlays();
    backdrop.hidden = false;
    productModal.hidden = false;
  }

  function openCartDrawer() {
    renderCart();
    closeAllOverlays();
    backdrop.hidden = false;
    cartDrawer.hidden = false;

    const totals = calculateTotals();
    pushEcommerceEvent('view_cart', {
      currency: CURRENCY,
      value: totals.total,
      items: getCartGa4Items(),
    });
  }

  function setCheckoutStep(stepNumber) {
    shippingForm.hidden = stepNumber !== 1;
    paymentForm.hidden = stepNumber !== 2;
    orderConfirmation.hidden = stepNumber !== 3;

    checkoutStepsEl.querySelectorAll('.step-pill').forEach((pill) => {
      const s = Number(pill.dataset.step);
      pill.classList.toggle('active', s === stepNumber);
      pill.classList.toggle('done', s < stepNumber);
    });
  }

  function renderCheckoutSummary() {
    const totals = calculateTotals();
    checkoutSummaryBox.innerHTML = `
      <div class="summary-rows" style="margin:0;">
        <div class="summary-row"><span>Items (${cart.reduce((s, i) => s + i.quantity, 0)})</span><span>${formatMoney(totals.subtotal)}</span></div>
        ${totals.discount > 0 ? `<div class="summary-row"><span>Promo (${appliedPromo})</span><span>-${formatMoney(totals.discount)}</span></div>` : ''}
        <div class="summary-row"><span>Shipping (${shippingTier})</span><span>${totals.shipping === 0 ? 'Free' : formatMoney(totals.shipping)}</span></div>
        <div class="summary-row"><span>Tax</span><span>${formatMoney(totals.tax)}</span></div>
        <div class="summary-row total"><span>Order Total</span><span>${formatMoney(totals.total)}</span></div>
      </div>
    `;
  }

  function openCheckout() {
    if (cart.length === 0) return;
    const totals = calculateTotals();
    const payload = {
      currency: CURRENCY,
      value: totals.total,
      items: getCartGa4Items(),
    };
    if (appliedPromo) {
      payload.coupon = appliedPromo;
    }
    pushEcommerceEvent('begin_checkout', payload);

    setCheckoutStep(1);
    closeAllOverlays();
    backdrop.hidden = false;
    checkoutModal.hidden = false;
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  // Event listeners
  document.querySelectorAll('.nav-link').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.category;
      document.querySelectorAll('.nav-link').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderCatalog(true);
    });
  });

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderCatalog(false);
  });

  sortSelect.addEventListener('change', (e) => {
    sortOrder = e.target.value;
    renderCatalog(false);
  });

  heroFeaturedBtn.addEventListener('click', () => {
    activeCategory = 'all';
    searchQuery = '';
    searchInput.value = '';
    sortOrder = 'featured';
    sortSelect.value = 'featured';
    document.querySelectorAll('.nav-link').forEach((b) => {
      b.classList.toggle('active', b.dataset.category === 'all');
    });
    renderCatalog(true);
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  });

  productGrid.addEventListener('click', (e) => {
    const actionEl = e.target.closest('[data-action]');
    if (!actionEl) return;
    const card = e.target.closest('.product-card');
    if (!card) return;
    const productId = card.dataset.productId;
    const index = Number(card.dataset.index);

    if (actionEl.dataset.action === 'add') {
      addToCart(productId, 1);
    } else if (actionEl.dataset.action === 'view') {
      openProductModal(productId, index);
    }
  });

  cartTrigger.addEventListener('click', openCartDrawer);
  closeCartBtn.addEventListener('click', closeAllOverlays);
  backdrop.addEventListener('click', closeAllOverlays);

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllOverlays);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllOverlays();
  });

  cartItemsEl.addEventListener('click', (e) => {
    const actionBtn = e.target.closest('[data-cart-action]');
    if (!actionBtn) return;
    const itemEl = e.target.closest('.cart-item');
    if (!itemEl) return;
    const productId = itemEl.dataset.cartId;
    const action = actionBtn.dataset.cartAction;

    if (action === 'inc') {
      addToCart(productId, 1);
    } else if (action === 'dec') {
      removeFromCart(productId, 1);
    } else if (action === 'remove') {
      removeFromCart(productId);
    }
  });

  promoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const code = promoInput.value.trim().toUpperCase();
    if (!code) return;
    if (PROMO_CODES[code]) {
      appliedPromo = code;
      promoFeedback.textContent = `Code ${code} applied (10% off).`;
      promoFeedback.className = 'promo-feedback success';
      renderCart();
    } else {
      promoFeedback.textContent = 'Invalid promo code. Try WELCOME10.';
      promoFeedback.className = 'promo-feedback error';
    }
  });

  checkoutBtn.addEventListener('click', openCheckout);

  shippingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(shippingForm);
    shippingTier = formData.get('shippingTier') || 'Standard';
    const totals = calculateTotals();

    const payload = {
      currency: CURRENCY,
      value: totals.total,
      shipping_tier: shippingTier,
      items: getCartGa4Items(),
    };
    if (appliedPromo) payload.coupon = appliedPromo;
    pushEcommerceEvent('add_shipping_info', payload);

    renderCheckoutSummary();
    setCheckoutStep(2);
  });

  backToShippingBtn.addEventListener('click', () => setCheckoutStep(1));

  paymentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(paymentForm);
    const paymentType = formData.get('paymentType') || 'Credit Card';
    const totals = calculateTotals();
    const items = getCartGa4Items();

    const paymentPayload = {
      currency: CURRENCY,
      value: totals.total,
      payment_type: paymentType,
      items: items,
    };
    if (appliedPromo) paymentPayload.coupon = appliedPromo;
    pushEcommerceEvent('add_payment_info', paymentPayload);

    const transactionId = 'NG-' + Date.now().toString().slice(-6) + '-' + Math.floor(100 + Math.random() * 900);
    const purchasePayload = {
      transaction_id: transactionId,
      value: totals.total,
      tax: totals.tax,
      shipping: totals.shipping,
      currency: CURRENCY,
      items: items,
    };
    if (appliedPromo) purchasePayload.coupon = appliedPromo;
    pushEcommerceEvent('purchase', purchasePayload);

    orderConfirmation.innerHTML = `
      <div class="confirm-icon" aria-hidden="true">&#10003;</div>
      <h3>Order Confirmed</h3>
      <p class="muted" style="margin-bottom:14px;">Transaction ID: <strong>${transactionId}</strong></p>
      <div class="checkout-summary-box" style="text-align:left;">
        <div class="summary-rows" style="margin:0;">
          <div class="summary-row"><span>Payment Method</span><span>${paymentType}</span></div>
          <div class="summary-row"><span>Shipping</span><span>${shippingTier}</span></div>
          <div class="summary-row total"><span>Total Paid</span><span>${formatMoney(totals.total)}</span></div>
        </div>
      </div>
      <button type="button" class="btn btn-primary" id="continue-shopping-btn">Continue Shopping</button>
    `;

    cart = [];
    appliedPromo = null;
    promoInput.value = '';
    promoFeedback.textContent = '';
    saveCart();
    renderCart();

    document.getElementById('continue-shopping-btn').addEventListener('click', closeAllOverlays);
    setCheckoutStep(3);
  });

  // Initial render
  renderCatalog(true);
  renderCart();
})();
