const DB_NAME = 'golden_hive_apple_catalog_db';
const DB_VERSION = 1;
const PRODUCT_STORE = 'products';
const APP_STATE_KEY = 'golden_hive_apple_store_state_v1';

const DEFAULT_PRODUCTS = [
  {
    id: 'golden-hive-sidr',
    name: 'Golden Hive Sidr Honey',
    category: 'Sidr Honey',
    price: 28,
    stock: 24,
    size: '500g',
    flavor: 'Deep, warm, caramel',
    short: 'A softly presented Sidr jar with a rich amber body and classic finish.',
    description: 'Golden Hive Sidr Honey is the signature jar in this collection. It has a deep amber tone, a warm rounded sweetness, and a classic presentation designed for daily use, gifting, and premium table styling.',
    featured: true,
    image: 'assets/products/sidr-honey.png',
    createdAt: 1,
  },
  {
    id: 'golden-hive-wildflower',
    name: 'Wildflower Honey',
    category: 'Wildflower Honey',
    price: 20,
    stock: 38,
    size: '340g',
    flavor: 'Floral, bright, balanced',
    short: 'A clean faceted jar with a bright floral profile and gentle finish.',
    description: 'Wildflower Honey brings together soft floral aroma, balanced sweetness, and a light golden appearance. It works well with breakfast, tea, fruit, yogurt, baking, and simple cheese pairings.',
    featured: true,
    image: 'assets/products/wildflower-honey.png',
    createdAt: 2,
  },
  {
    id: 'golden-hive-acacia-bottle',
    name: 'Acacia Drizzle Bottle',
    category: 'Acacia Honey',
    price: 24,
    stock: 29,
    size: '450g',
    flavor: 'Light, silky, delicate',
    short: 'A tall bottle made for precise pouring and quiet shelf presence.',
    description: 'The Acacia Drizzle Bottle contains a light, silky honey in a tall minimal format. Its clean pour makes it ideal for pancakes, fruit, yogurt, warm drinks, and dessert finishing.',
    featured: true,
    image: 'assets/products/acacia-bottle.png',
    createdAt: 3,
  },
  {
    id: 'golden-hive-organic',
    name: 'Pure Organic Honey',
    category: 'Raw Honey',
    price: 22,
    stock: 34,
    size: '454g',
    flavor: 'Smooth, mellow, natural',
    short: 'A calm everyday honey jar with fabric-wrapped artisan detailing.',
    description: 'Pure Organic Honey is a versatile everyday jar with a mellow profile and a warm natural presentation. It is designed for breakfast tables, simple recipes, and regular household use.',
    featured: false,
    image: 'assets/products/organic-honey.png',
    createdAt: 4,
  },
  {
    id: 'golden-hive-homegrown',
    name: 'Homegrown Acacia Honey',
    category: 'Acacia Honey',
    price: 19,
    stock: 41,
    size: '340g',
    flavor: 'Mellow, clear, naturally sweet',
    short: 'A softer farm-style jar with a clean acacia taste and natural finish.',
    description: 'Homegrown Acacia Honey has a mild sweetness, a clear golden color, and a relaxed handmade presentation. It is a simple choice for tea, toast, cereal, and everyday cooking.',
    featured: false,
    image: 'assets/products/homegrown-honey.png',
    createdAt: 5,
  },
  {
    id: 'golden-hive-classic-set',
    name: 'Classic Honey Collection',
    category: 'Gift Set',
    price: 54,
    stock: 13,
    size: '4-piece collection',
    flavor: 'Curated honey selection',
    short: 'A coordinated collection of jars, bottle, mini honey, and honeycomb.',
    description: 'The Classic Honey Collection combines four Golden Hive formats in one refined presentation. It is suitable for premium gifting, family tasting, brand showcases, and special occasions.',
    featured: true,
    image: 'assets/products/classic-lineup.png',
    createdAt: 6,
  },
  {
    id: 'golden-hive-gift-box',
    name: 'Honey Tasting Gift Box',
    category: 'Gift Set',
    price: 46,
    stock: 16,
    size: '3 × 180g',
    flavor: 'Curated tasting trio',
    short: 'Three tasting jars and a wooden dipper in a clean cream presentation.',
    description: 'The Honey Tasting Gift Box includes three coordinated jars and a wooden honey dipper. Its compact cream packaging makes it suitable for birthdays, business gifts, celebrations, and premium hampers.',
    featured: true,
    image: 'assets/products/gift-box.png',
    createdAt: 7,
  },
  {
    id: 'golden-hive-honeycomb',
    name: 'Raw Honeycomb Jar',
    category: 'Honeycomb',
    price: 30,
    stock: 17,
    size: '340g',
    flavor: 'Textured, rich, direct',
    short: 'Raw honeycomb presented inside a large artisan-style glass jar.',
    description: 'Raw Honeycomb Jar combines flowing honey with natural comb texture for a more direct tasting experience. Serve small portions with bread, fruit, cheese, or dessert boards.',
    featured: true,
    image: 'assets/products/honeycomb-jar.png',
    createdAt: 8,
  },
  {
    id: 'golden-hive-lemon-ginger',
    name: 'Lemon Ginger Honey',
    category: 'Infused Honey',
    price: 23,
    stock: 26,
    size: '340g',
    flavor: 'Citrus, warm, gently spiced',
    short: 'A bright infused honey designed for warm drinks and spoonfuls.',
    description: 'Lemon Ginger Honey blends golden sweetness with a bright citrus note and gentle warmth. Add it to hot water, tea, breakfast bowls, marinades, or enjoy a small spoonful on its own.',
    featured: false,
    image: 'assets/products/lemon-ginger.png',
    createdAt: 9,
  },
];

const defaultAppState = {
  cart: [],
  favorites: [],
  orders: [],
  customer: {
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    postal: '',
  },
};

let db;
let products = [];
let appState = loadAppState();
let currentRoute = 'home';
let previousRoute = 'home';
let selectedProductId = null;
let selectedQuantity = 1;
let activeCategory = 'All';
let searchQuery = '';
let sortMode = 'featured';
let adminSearchQuery = '';
let editingProductId = null;
let pendingImageData = null;
let checkoutItems = [];
let checkoutMode = 'cart';
let heroSlideIndex = 0;
let heroTimer = null;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function loadAppState() {
  try {
    const saved = JSON.parse(localStorage.getItem(APP_STATE_KEY) || 'null');
    return saved ? { ...structuredClone(defaultAppState), ...saved } : structuredClone(defaultAppState);
  } catch {
    return structuredClone(defaultAppState);
  }
}

function saveAppState() {
  localStorage.setItem(APP_STATE_KEY, JSON.stringify(appState));
}

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(PRODUCT_STORE)) {
        database.createObjectStore(PRODUCT_STORE, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function dbRequest(mode, operation) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(PRODUCT_STORE, mode);
    const store = transaction.objectStore(PRODUCT_STORE);
    const request = operation(store);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function getAllProducts() {
  return dbRequest('readonly', (store) => store.getAll());
}

async function putProduct(product) {
  await dbRequest('readwrite', (store) => store.put(product));
}

async function removeProduct(id) {
  await dbRequest('readwrite', (store) => store.delete(id));
}

async function clearProducts() {
  await dbRequest('readwrite', (store) => store.clear());
}

async function seedDefaultProducts(force = false) {
  const existing = await getAllProducts();
  if (existing.length && !force) return;
  if (force) await clearProducts();
  for (const product of DEFAULT_PRODUCTS) await putProduct({ ...product });
}

async function refreshProducts() {
  products = (await getAllProducts()).sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
  sanitizeAppState();
}

function sanitizeAppState() {
  const ids = new Set(products.map((product) => product.id));
  appState.cart = appState.cart.filter((item) => ids.has(item.id));
  appState.favorites = appState.favorites.filter((id) => ids.has(id));
  saveAppState();
}

function money(amount) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Number(amount || 0));
}

function productById(id) {
  return products.find((product) => product.id === id);
}

function cartEntry(id) {
  return appState.cart.find((item) => item.id === id);
}

function cartCount() {
  return appState.cart.reduce((sum, item) => sum + item.qty, 0);
}

function cartTotal(items = appState.cart) {
  return items.reduce((sum, item) => {
    const product = productById(item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
}

function toast(message) {
  const stack = $('#toastStack');
  const node = document.createElement('div');
  node.className = 'toast';
  node.textContent = message;
  stack.appendChild(node);
  window.setTimeout(() => {
    node.style.opacity = '0';
    node.style.transform = 'translateY(8px)';
    window.setTimeout(() => node.remove(), 220);
  }, 2600);
}

function setRoute(route) {
  if (route !== 'detail') previousRoute = route;
  currentRoute = route;
  $$('.route').forEach((panel) => panel.classList.toggle('active', panel.dataset.routePanel === route));
  $$('.nav-link[data-route]').forEach((button) => button.classList.toggle('active', button.dataset.route === route));
  const titles = { home: 'Honey collection', favorites: 'Saved honeys', admin: 'Catalog admin', detail: 'Product details' };
  const titleNode = $('#currentPageTitle');
  if (titleNode) titleNode.textContent = titles[route] || 'Golden Hive';
  if (window.innerWidth <= 900) closeMobileSidebar();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (route === 'home') renderHome();
  if (route === 'favorites') renderFavorites();
  if (route === 'admin') renderAdmin();
  if (route === 'detail') renderProductDetail();
}

function categories() {
  return ['All', ...new Set(products.map((product) => product.category))];
}

function filteredProducts() {
  let list = [...products];
  if (activeCategory !== 'All') list = list.filter((product) => product.category === activeCategory);
  const query = searchQuery.trim().toLowerCase();
  if (query) {
    list = list.filter((product) => [product.name, product.category, product.flavor, product.short, product.description].join(' ').toLowerCase().includes(query));
  }
  if (sortMode === 'featured') list.sort((a, b) => Number(b.featured) - Number(a.featured) || (a.createdAt || 0) - (b.createdAt || 0));
  if (sortMode === 'price-low') list.sort((a, b) => a.price - b.price);
  if (sortMode === 'price-high') list.sort((a, b) => b.price - a.price);
  if (sortMode === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

function productCard(product) {
  const favorite = appState.favorites.includes(product.id);
  return `
    <article class="product-card reveal visible" data-open-product="${escapeHtml(product.id)}" role="button" tabindex="0" aria-label="Open ${escapeAttribute(product.name)}">
      <div class="product-card-media">
        <img src="${escapeAttribute(product.image)}" alt="${escapeAttribute(product.name)}" />
        <span class="product-stock">${product.stock > 0 ? `${product.stock} in stock` : 'Sold out'}</span>
        <button class="favorite-circle ${favorite ? 'active' : ''}" data-toggle-favorite="${escapeHtml(product.id)}" aria-label="Toggle favorite">${favorite ? '♥' : '♡'}</button>
      </div>
      <div class="product-card-body">
        <span class="product-card-category">${escapeHtml(product.category)}</span>
        <h3>${escapeHtml(product.name)}</h3>
        <p>${escapeHtml(product.short)}</p>
        <div class="card-meta"><span>${escapeHtml(product.flavor)}</span><span>${escapeHtml(product.size)}</span></div>
        <div class="price-line"><strong class="card-price">${money(product.price)}</strong><span>${product.featured ? 'Featured' : 'Golden Hive'}</span></div>
        <div class="card-actions">
          <button class="secondary-button" data-open-product="${escapeHtml(product.id)}">View details</button>
          <button class="primary-button" data-quick-add="${escapeHtml(product.id)}" aria-label="Add ${escapeAttribute(product.name)} to cart" ${product.stock <= 0 ? 'disabled' : ''}>Add to cart</button>
        </div>
      </div>
    </article>
  `;
}

function renderHome() {
  const categoryRoot = $('#categoryFilters');
  categoryRoot.innerHTML = categories().map((category) => `<button class="${category === activeCategory ? 'active' : ''}" data-category="${escapeAttribute(category)}">${escapeHtml(category)}</button>`).join('');
  const list = filteredProducts();
  $('#homeProductCount').textContent = list.length;
  if ($('#heroProductCount')) $('#heroProductCount').textContent = products.length;
  $('#homeProductGrid').innerHTML = list.length ? list.map(productCard).join('') : '<div class="empty-state">No honey products match this search.</div>';
  $('#sortProducts').value = sortMode;
}

function renderFavorites() {
  const favorites = products.filter((product) => appState.favorites.includes(product.id));
  $('#favoriteProductGrid').innerHTML = favorites.length ? favorites.map(productCard).join('') : '<div class="empty-state">You have no favorite products yet. Tap the heart on any honey jar to save it here.</div>';
}

function renderAdmin() {
  const stockTotal = products.reduce((sum, product) => sum + Number(product.stock || 0), 0);
  const valueTotal = products.reduce((sum, product) => sum + Number(product.stock || 0) * Number(product.price || 0), 0);
  $('#adminStats').innerHTML = `
    <article class="admin-stat"><strong>${products.length}</strong><span>Total products</span></article>
    <article class="admin-stat"><strong>${stockTotal}</strong><span>Total stock</span></article>
    <article class="admin-stat"><strong>${money(valueTotal)}</strong><span>Catalog value</span></article>
    <article class="admin-stat" data-open-orders style="cursor:pointer"><strong>${appState.orders.length}</strong><span>Orders · click to view</span></article>
  `;

  const query = adminSearchQuery.trim().toLowerCase();
  const list = products.filter((product) => !query || [product.name, product.category, product.flavor].join(' ').toLowerCase().includes(query));
  $('#adminProductList').innerHTML = list.length ? list.map((product) => `
    <article class="admin-product-row">
      <div class="admin-product-main">
        <img src="${escapeAttribute(product.image)}" alt="${escapeAttribute(product.name)}" />
        <div><strong>${escapeHtml(product.name)}</strong><small>${escapeHtml(product.short)}</small></div>
      </div>
      <div><span class="admin-label">Category</span><strong>${escapeHtml(product.category)}</strong></div>
      <div><span class="admin-label">Price</span><strong>${money(product.price)}</strong></div>
      <div><span class="admin-label">Stock</span><strong>${product.stock}</strong></div>
      <div class="admin-row-actions">
        <button data-admin-edit="${escapeHtml(product.id)}">Edit</button>
        <button class="delete" data-admin-delete="${escapeHtml(product.id)}">Delete</button>
      </div>
    </article>
  `).join('') : '<div class="empty-state">No admin products match your search.</div>';
  $('#adminSearch').value = adminSearchQuery;
}

function openProduct(id) {
  const product = productById(id);
  if (!product) return;
  selectedProductId = id;
  selectedQuantity = 1;
  setRoute('detail');
}

function renderProductDetail() {
  const product = productById(selectedProductId);
  if (!product) {
    setRoute('home');
    return;
  }
  selectedQuantity = Math.min(Math.max(1, selectedQuantity), Math.max(1, product.stock));
  const favorite = appState.favorites.includes(product.id);
  const related = products.filter((item) => item.id !== product.id).slice(0, 3);
  $('#productDetail').innerHTML = `
    <section class="product-detail-shell">
      <div class="detail-image-wrap"><img src="${escapeAttribute(product.image)}" alt="${escapeAttribute(product.name)}" /></div>
      <div class="detail-info">
        <span class="detail-category">${escapeHtml(product.category)}</span>
        <h1>${escapeHtml(product.name)}</h1>
        <div class="detail-rating"><span>★★★★★</span><strong>4.9</strong><small>Golden Hive selection</small></div>
        <p>${escapeHtml(product.description)}</p>
        <div class="detail-meta"><span>${escapeHtml(product.flavor)}</span><span>${escapeHtml(product.size)}</span><span>${product.featured ? 'Featured collection' : 'Core collection'}</span></div>
        <div class="price-line"><strong class="detail-price">${money(product.price)}</strong><span class="detail-stock">${product.stock > 0 ? `${product.stock} available` : 'Currently sold out'}</span></div>
        <div class="detail-facts">
          <div><span>Purity</span><strong>Raw & unfiltered</strong></div>
          <div><span>Storage</span><strong>Saved locally</strong></div>
          <div><span>Dispatch</span><strong>Portfolio demo</strong></div>
        </div>
        <div class="quantity-block">
          <div><strong>Quantity</strong><p>Choose the number of jars.</p></div>
          <div class="quantity-picker"><button data-detail-minus aria-label="Decrease quantity">−</button><b id="detailQuantity">${selectedQuantity}</b><button data-detail-plus aria-label="Increase quantity">+</button></div>
        </div>
        <div class="detail-actions">
          <button class="secondary-button" data-detail-add ${product.stock <= 0 ? 'disabled' : ''}>Add to cart</button>
          <button class="primary-button" data-buy-now ${product.stock <= 0 ? 'disabled' : ''}>Buy now</button>
          <button class="secondary-button detail-favorite" data-toggle-favorite="${escapeHtml(product.id)}">${favorite ? '♥ Remove from favorites' : '♡ Add to favorites'}</button>
        </div>
      </div>
    </section>
    ${related.length ? `<section class="related-section"><span class="eyebrow">MORE HONEY</span><h2>You may also like.</h2><div class="product-grid">${related.map(productCard).join('')}</div></section>` : ''}
  `;
}

function toggleFavorite(id) {
  const index = appState.favorites.indexOf(id);
  if (index >= 0) {
    appState.favorites.splice(index, 1);
    toast('Removed from favorites.');
  } else {
    appState.favorites.push(id);
    toast('Added to favorites.');
  }
  saveAppState();
  if ($('#favoriteCount')) $('#favoriteCount').textContent = appState.favorites.length;
  if (currentRoute === 'home') renderHome();
  if (currentRoute === 'favorites') renderFavorites();
  if (currentRoute === 'detail') renderProductDetail();
}

function addToCart(id, qty = 1) {
  const product = productById(id);
  if (!product || product.stock <= 0) return toast('This product is sold out.');
  const existing = cartEntry(id);
  const currentQty = existing ? existing.qty : 0;
  const allowed = Math.min(qty, product.stock - currentQty);
  if (allowed <= 0) return toast('You already added the available stock.');
  if (existing) existing.qty += allowed;
  else appState.cart.push({ id, qty: allowed });
  saveAppState();
  renderCartCount();
  renderCart();
  toast(`${product.name} added to cart.`);
}

function changeCartQuantity(id, delta) {
  const product = productById(id);
  const item = cartEntry(id);
  if (!product || !item) return;
  item.qty = Math.max(0, Math.min(product.stock, item.qty + delta));
  if (item.qty === 0) appState.cart = appState.cart.filter((cartItem) => cartItem.id !== id);
  saveAppState();
  renderCartCount();
  renderCart();
}

function removeCartItem(id) {
  appState.cart = appState.cart.filter((item) => item.id !== id);
  saveAppState();
  renderCartCount();
  renderCart();
  toast('Item removed from cart.');
}

function renderCartCount() {
  $('#cartCount').textContent = cartCount();
}

function renderCart() {
  const body = $('#cartItems');
  const footer = $('#cartFooter');
  const validItems = appState.cart.filter((item) => productById(item.id));
  if (!validItems.length) {
    body.innerHTML = '<div class="empty-state">Your cart is empty. Add a honey jar to begin.</div>';
    footer.innerHTML = '';
    return;
  }
  body.innerHTML = validItems.map((item) => {
    const product = productById(item.id);
    return `
      <article class="cart-item">
        <div class="cart-item-main">
          <img src="${escapeAttribute(product.image)}" alt="${escapeAttribute(product.name)}" />
          <div><strong>${escapeHtml(product.name)}</strong><small>${escapeHtml(product.size)} · ${money(product.price)}</small></div>
          <button class="remove-cart" data-cart-remove="${escapeHtml(product.id)}" aria-label="Remove item">×</button>
        </div>
        <div class="cart-item-bottom">
          <div class="cart-qty"><button data-cart-minus="${escapeHtml(product.id)}">−</button><strong>${item.qty}</strong><button data-cart-plus="${escapeHtml(product.id)}">+</button></div>
          <strong>${money(product.price * item.qty)}</strong>
        </div>
      </article>
    `;
  }).join('');
  footer.innerHTML = `
    <div class="drawer-total-line"><span>Items</span><strong>${cartCount()}</strong></div>
    <div class="drawer-total-line total"><span>Total</span><strong>${money(cartTotal())}</strong></div>
    <button class="primary-button" id="cartCheckoutButton">Checkout</button>
    <button class="secondary-button" id="viewOrdersButton">View order history</button>
  `;
}

function openCart() {
  renderCart();
  $('#cartDrawer').classList.add('open');
  $('#cartDrawer').setAttribute('aria-hidden', 'false');
  $('#scrim').hidden = false;
  document.body.classList.add('modal-open');
}

function closeCart() {
  $('#cartDrawer').classList.remove('open');
  $('#cartDrawer').setAttribute('aria-hidden', 'true');
  $('#scrim').hidden = true;
  document.body.classList.remove('modal-open');
}

function openCheckout(items, mode) {
  const validItems = items.filter((item) => {
    const product = productById(item.id);
    return product && product.stock >= item.qty && item.qty > 0;
  });
  if (!validItems.length) return toast('No available items to checkout.');
  checkoutItems = validItems.map((item) => ({ ...item }));
  checkoutMode = mode;
  const form = $('#checkoutForm');
  Object.entries(appState.customer).forEach(([key, value]) => {
    if (form.elements[key]) form.elements[key].value = value || '';
  });
  renderCheckoutSummary();
  $('#checkoutModal').showModal();
}

function renderCheckoutSummary() {
  const total = cartTotal(checkoutItems);
  $('#checkoutSummary').innerHTML = `
    <span class="eyebrow">Order summary</span>
    <h3>${checkoutItems.reduce((sum, item) => sum + item.qty, 0)} item${checkoutItems.reduce((sum, item) => sum + item.qty, 0) === 1 ? '' : 's'}</h3>
    ${checkoutItems.map((item) => {
      const product = productById(item.id);
      return `<div class="checkout-item"><span>${escapeHtml(product.name)} × ${item.qty}</span><strong>${money(product.price * item.qty)}</strong></div>`;
    }).join('')}
    <div class="checkout-total"><span>Total</span><strong>${money(total)}</strong></div>
    <p>No real payment is processed in this portfolio demo.</p>
    <button type="submit" class="primary-button">Place order</button>
  `;
}

async function submitCheckout(event) {
  event.preventDefault();
  for (const item of checkoutItems) {
    const product = productById(item.id);
    if (!product || product.stock < item.qty) {
      toast('Stock changed. Please review your items.');
      await refreshProducts();
      renderAll();
      return;
    }
  }

  const formData = Object.fromEntries(new FormData(event.currentTarget).entries());
  appState.customer = {
    name: formData.name,
    phone: formData.phone,
    email: formData.email,
    address: formData.address,
    city: formData.city,
    postal: formData.postal,
  };

  for (const item of checkoutItems) {
    const product = productById(item.id);
    product.stock -= item.qty;
    await putProduct(product);
  }

  const order = {
    id: `GH-${Date.now().toString().slice(-7)}`,
    date: new Date().toLocaleString('en-US'),
    items: checkoutItems.map((item) => ({ ...item })),
    total: cartTotal(checkoutItems),
    customer: { ...appState.customer },
    payment: formData.payment,
  };
  appState.orders.unshift(order);
  if (checkoutMode === 'cart') appState.cart = [];
  saveAppState();
  await refreshProducts();
  $('#checkoutModal').close();
  closeCart();
  renderAll();
  toast(`Order ${order.id} placed successfully.`);
  openOrders();
}

function renderOrders() {
  $('#orderHistory').innerHTML = appState.orders.length ? `<div class="order-history-list">${appState.orders.map((order) => `
    <article class="order-card">
      <div class="order-card-head"><strong>${escapeHtml(order.id)}</strong><strong>${money(order.total)}</strong></div>
      <small>${escapeHtml(order.date)} · ${escapeHtml(order.payment)}</small>
      <p>${order.items.map((item) => {
        const product = productById(item.id);
        return `${escapeHtml(product ? product.name : 'Removed product')} × ${item.qty}`;
      }).join(', ')}</p>
    </article>
  `).join('')}</div>` : '<div class="empty-state">No orders have been placed yet.</div>';
}

function openOrders() {
  renderOrders();
  $('#ordersModal').showModal();
}

function openProductForm(id = null) {
  editingProductId = id;
  pendingImageData = null;
  const form = $('#productForm');
  form.reset();
  const product = id ? productById(id) : null;
  $('#productFormTitle').textContent = product ? 'Edit product' : 'Add new product';
  $('#productImagePreview').src = product?.image || 'assets/products/sidr-honey.png';
  if (product) {
    $('#productNameInput').value = product.name;
    $('#productCategoryInput').value = product.category;
    $('#productPriceInput').value = product.price;
    $('#productStockInput').value = product.stock;
    $('#productSizeInput').value = product.size;
    $('#productFlavorInput').value = product.flavor;
    $('#productShortInput').value = product.short;
    $('#productDescriptionInput').value = product.description;
    $('#productFeaturedInput').checked = Boolean(product.featured);
  } else {
    $('#productPriceInput').value = '18.00';
    $('#productStockInput').value = '10';
    $('#productSizeInput').value = '340g';
  }
  $('#productFormModal').showModal();
}

function closeProductForm() {
  $('#productFormModal').close();
  editingProductId = null;
  pendingImageData = null;
}

function readProductImage(file) {
  if (!file) return;
  if (!file.type.startsWith('image/')) return toast('Choose a valid image file.');
  if (file.size > 3.5 * 1024 * 1024) return toast('Please use an image smaller than 3.5 MB.');
  const reader = new FileReader();
  reader.onload = () => {
    pendingImageData = String(reader.result);
    $('#productImagePreview').src = pendingImageData;
  };
  reader.readAsDataURL(file);
}

async function saveProductFromForm(event) {
  event.preventDefault();
  const existing = editingProductId ? productById(editingProductId) : null;
  if (!existing && !pendingImageData) return toast('Please choose a product image.');
  const product = {
    id: existing?.id || `custom-${Date.now()}`,
    name: $('#productNameInput').value.trim(),
    category: $('#productCategoryInput').value,
    price: Number($('#productPriceInput').value),
    stock: Number($('#productStockInput').value),
    size: $('#productSizeInput').value.trim(),
    flavor: $('#productFlavorInput').value.trim(),
    short: $('#productShortInput').value.trim(),
    description: $('#productDescriptionInput').value.trim(),
    featured: $('#productFeaturedInput').checked,
    image: pendingImageData || existing?.image,
    createdAt: existing?.createdAt || Date.now(),
  };
  if (!product.name || !product.category || !product.description || !Number.isFinite(product.price) || !Number.isFinite(product.stock)) {
    return toast('Please complete all required product fields.');
  }
  await putProduct(product);
  await refreshProducts();
  closeProductForm();
  renderAll();
  toast(existing ? 'Product updated.' : 'New product added.');
}

async function deleteProduct(id) {
  const product = productById(id);
  if (!product) return;
  if (!confirm(`Delete “${product.name}”?`)) return;
  await removeProduct(id);
  await refreshProducts();
  renderAll();
  toast('Product deleted.');
}

async function resetCatalog() {
  if (!confirm('Reset all products to the original Golden Hive catalog? Custom products will be removed.')) return;
  await seedDefaultProducts(true);
  appState.cart = [];
  appState.favorites = [];
  saveAppState();
  await refreshProducts();
  activeCategory = 'All';
  searchQuery = '';
  renderAll();
  toast('Catalog reset successfully.');
}

function renderAll() {
  renderCartCount();
  if ($('#favoriteCount')) $('#favoriteCount').textContent = appState.favorites.length;
  renderCart();
  if (currentRoute === 'home') renderHome();
  if (currentRoute === 'favorites') renderFavorites();
  if (currentRoute === 'admin') renderAdmin();
  if (currentRoute === 'detail') renderProductDetail();
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
}

function escapeAttribute(value) {
  return escapeHtml(value);
}


function closeMobileSidebar() {
  const frame = $('.app-frame');
  if (!frame) return;
  frame.classList.remove('sidebar-mobile-open');
  const scrim = $('#sidebarScrim');
  if (scrim) scrim.hidden = true;
  const toggle = $('#menuButton');
  if (toggle && window.innerWidth <= 900) toggle.setAttribute('aria-expanded', 'false');
}

function toggleSidebar() {
  const frame = $('.app-frame');
  const toggle = $('#menuButton');
  if (!frame || !toggle) return;

  if (window.innerWidth <= 900) {
    frame.classList.remove('sidebar-closed');
    const willOpen = !frame.classList.contains('sidebar-mobile-open');
    frame.classList.toggle('sidebar-mobile-open', willOpen);
    $('#sidebarScrim').hidden = !willOpen;
    toggle.setAttribute('aria-expanded', String(willOpen));
    return;
  }

  const isClosed = frame.classList.toggle('sidebar-closed');
  toggle.setAttribute('aria-expanded', String(!isClosed));
  localStorage.setItem('golden_hive_sidebar_closed', String(isClosed));
}

function showHeroSlide(index) {
  const slides = $$('.hero-slide');
  const dots = $$('[data-hero-dot]');
  if (!slides.length) return;
  heroSlideIndex = (Number(index) + slides.length) % slides.length;
  slides.forEach((slide, slideIndex) => slide.classList.toggle('active', slideIndex === heroSlideIndex));
  dots.forEach((dot, dotIndex) => dot.classList.toggle('active', dotIndex === heroSlideIndex));
}

function startHeroCarousel() {
  const carousel = $('#heroCarousel');
  if (!carousel) return;
  const restart = () => {
    window.clearInterval(heroTimer);
    heroTimer = window.setInterval(() => showHeroSlide(heroSlideIndex + 1), 4600);
  };
  showHeroSlide(0);
  restart();
  carousel.addEventListener('mouseenter', () => window.clearInterval(heroTimer));
  carousel.addEventListener('mouseleave', restart);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) window.clearInterval(heroTimer);
    else restart();
  });
}

function bindStaticEvents() {
  document.addEventListener('click', async (event) => {
    const routeButton = event.target.closest('[data-route]');
    if (routeButton) {
      setRoute(routeButton.dataset.route);
      return;
    }

    const categoryButton = event.target.closest('[data-category]');
    if (categoryButton) {
      activeCategory = categoryButton.dataset.category;
      renderHome();
      return;
    }

    const favoriteButton = event.target.closest('[data-toggle-favorite]');
    if (favoriteButton) {
      event.stopPropagation();
      toggleFavorite(favoriteButton.dataset.toggleFavorite);
      return;
    }

    const quickAddButton = event.target.closest('[data-quick-add]');
    if (quickAddButton) {
      event.stopPropagation();
      addToCart(quickAddButton.dataset.quickAdd, 1);
      return;
    }

    const openProductButton = event.target.closest('[data-open-product]');
    if (openProductButton) {
      openProduct(openProductButton.dataset.openProduct);
      return;
    }

    if (event.target.closest('[data-detail-minus]')) {
      selectedQuantity = Math.max(1, selectedQuantity - 1);
      $('#detailQuantity').textContent = selectedQuantity;
      return;
    }
    if (event.target.closest('[data-detail-plus]')) {
      const product = productById(selectedProductId);
      selectedQuantity = Math.min(product.stock, selectedQuantity + 1);
      $('#detailQuantity').textContent = selectedQuantity;
      return;
    }
    if (event.target.closest('[data-detail-add]')) {
      addToCart(selectedProductId, selectedQuantity);
      return;
    }
    if (event.target.closest('[data-buy-now]')) {
      openCheckout([{ id: selectedProductId, qty: selectedQuantity }], 'buy');
      return;
    }

    const cartMinus = event.target.closest('[data-cart-minus]');
    if (cartMinus) {
      changeCartQuantity(cartMinus.dataset.cartMinus, -1);
      return;
    }
    const cartPlus = event.target.closest('[data-cart-plus]');
    if (cartPlus) {
      changeCartQuantity(cartPlus.dataset.cartPlus, 1);
      return;
    }
    const cartRemove = event.target.closest('[data-cart-remove]');
    if (cartRemove) {
      removeCartItem(cartRemove.dataset.cartRemove);
      return;
    }

    const editButton = event.target.closest('[data-admin-edit]');
    if (editButton) {
      openProductForm(editButton.dataset.adminEdit);
      return;
    }
    const deleteButton = event.target.closest('[data-admin-delete]');
    if (deleteButton) {
      await deleteProduct(deleteButton.dataset.adminDelete);
      return;
    }
    if (event.target.closest('[data-open-orders]')) openOrders();
  });

  $('#shopNowButton').addEventListener('click', () => $('#catalogSection').scrollIntoView({ behavior: 'smooth', block: 'start' }));
  $('#sortProducts').addEventListener('change', (event) => { sortMode = event.target.value; renderHome(); });
  $('#adminSearch').addEventListener('input', (event) => { adminSearchQuery = event.target.value; renderAdmin(); });

  $('#searchButton').addEventListener('click', () => {
    $('#searchPanel').hidden = false;
    $('#globalSearch').focus();
  });
  $('#closeSearch').addEventListener('click', () => { $('#searchPanel').hidden = true; });
  $('#globalSearch').addEventListener('input', (event) => {
    searchQuery = event.target.value;
    activeCategory = 'All';
    if (currentRoute !== 'home') setRoute('home');
    else renderHome();
  });

  $('#menuButton').addEventListener('click', toggleSidebar);
  $('#sidebarScrim').addEventListener('click', closeMobileSidebar);
  $$('[data-hero-dot]').forEach((button) => button.addEventListener('click', () => {
    showHeroSlide(Number(button.dataset.heroDot));
    window.clearInterval(heroTimer);
    heroTimer = window.setInterval(() => showHeroSlide(heroSlideIndex + 1), 4600);
  }));
  document.addEventListener('keydown', (event) => {
    const card = event.target.closest('.product-card[data-open-product]');
    if (card && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      openProduct(card.dataset.openProduct);
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) {
      closeMobileSidebar();
      if (localStorage.getItem('golden_hive_sidebar_closed') === 'true') $('.app-frame').classList.add('sidebar-closed');
    } else {
      $('.app-frame').classList.remove('sidebar-closed');
      closeMobileSidebar();
    }
  });
  $('#backToProducts').addEventListener('click', () => setRoute(previousRoute === 'favorites' ? 'favorites' : 'home'));

  $('#cartButton').addEventListener('click', openCart);
  $('#closeCart').addEventListener('click', closeCart);
  $('#scrim').addEventListener('click', closeCart);
  $('#cartItems').addEventListener('click', () => {});
  $('#cartFooter').addEventListener('click', (event) => {
    if (event.target.closest('#cartCheckoutButton')) openCheckout(appState.cart, 'cart');
    if (event.target.closest('#viewOrdersButton')) openOrders();
  });

  $('#addProductButton').addEventListener('click', () => openProductForm());
  $('#resetCatalogButton').addEventListener('click', resetCatalog);
  $('#productImageInput').addEventListener('change', (event) => readProductImage(event.target.files?.[0]));
  $('#productForm').addEventListener('submit', saveProductFromForm);
  $('#closeProductForm').addEventListener('click', closeProductForm);
  $('#cancelProductForm').addEventListener('click', closeProductForm);

  $('#checkoutForm').addEventListener('submit', submitCheckout);
  $('#closeCheckout').addEventListener('click', () => $('#checkoutModal').close());
  $('#closeOrders').addEventListener('click', () => $('#ordersModal').close());
}

async function init() {
  try {
    db = await openDatabase();
    await seedDefaultProducts();
    await refreshProducts();
    bindStaticEvents();
    if (window.innerWidth > 900 && localStorage.getItem('golden_hive_sidebar_closed') === 'true') {
      $('.app-frame').classList.add('sidebar-closed');
      $('#menuButton').setAttribute('aria-expanded', 'false');
    } else if (window.innerWidth <= 900) {
      $('#menuButton').setAttribute('aria-expanded', 'false');
    }
    renderAll();
    startHeroCarousel();
  } catch (error) {
    console.error(error);
    document.body.innerHTML = '<main style="padding:40px;font-family:system-ui"><h1>Golden Hive could not start</h1><p>Please run this project through <strong>run.bat</strong> or a localhost server so browser storage is available.</p></main>';
  }
}

document.addEventListener('DOMContentLoaded', init);
