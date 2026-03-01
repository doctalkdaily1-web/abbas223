// ---------- DUMMY PRODUCT DATA ----------
const products = [
    { id: 1, name: "Premium Handfree", category: "audio", price: 1299, originalPrice: 1500, rating: 4.5, image: "https://images.unsplash.com/photo-1572536147248-cb59a2fd2d65?auto=format&fit=crop&q=80&w=400", badge: null, dateAdded: "2023-09-01" },
    { id: 2, name: "Wireless Earbuds Active Noise Cancelling", category: "audio", price: 2599, originalPrice: 3000, rating: 4.9, image: "https://images.unsplash.com/photo-1590658268037-6f11a5d734cf?auto=format&fit=crop&q=80&w=400", badge: "new", dateAdded: "2023-10-15" },
    { id: 3, name: "BassBoom Bluetooth Speaker", category: "audio", price: 3999, originalPrice: null, rating: 4.8, image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=400", badge: "sale", dateAdded: "2023-08-20" },
    { id: 4, name: "Durable Mobile Pouch", category: "protection", price: 499, originalPrice: null, rating: 4.2, image: "https://images.unsplash.com/photo-1621330396167-f39b6def6e69?auto=format&fit=crop&q=80&w=400", badge: null, dateAdded: "2023-09-10" },
    { id: 5, name: "Crystal Clear Slim Cover", category: "protection", price: 699, originalPrice: 999, rating: 4.6, image: "https://images.unsplash.com/photo-1541411516568-df9f3c75d4a9?auto=format&fit=crop&q=80&w=400", badge: "new", dateAdded: "2023-10-18" },
    { id: 6, name: "Tempered Screen Protector", category: "protection", price: 299, originalPrice: null, rating: 4.4, image: "https://images.unsplash.com/photo-1605901309584-818e25960b8f?auto=format&fit=crop&q=80&w=400", badge: null, dateAdded: "2023-07-22" },
    { id: 7, name: "Titanium Braided Data Cable", category: "cables", price: 399, originalPrice: null, rating: 4.7, image: "https://images.unsplash.com/photo-1610438250910-14efc6fc27dd?auto=format&fit=crop&q=80&w=400", badge: null, dateAdded: "2023-08-10" },
    { id: 8, name: "High-Capacity Power Bank", category: "chargers", price: 2499, originalPrice: 3200, rating: 4.9, image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&q=80&w=400", badge: "sale", dateAdded: "2023-10-01" },
    { id: 9, name: "OLED Mobile Panel", category: "parts", price: 15000, originalPrice: 18000, rating: 4.9, image: "https://images.unsplash.com/photo-1598000958189-94bcbf56133d?auto=format&fit=crop&q=80&w=400", badge: "new", dateAdded: "2023-10-20" },
    { id: 10, name: "Replacement Battery 5000mAh", category: "parts", price: 3200, originalPrice: null, rating: 4.3, image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&q=80&w=400", badge: "sale", dateAdded: "2023-06-15" },
    { id: 11, name: "Fast Wall Charger 30W", category: "chargers", price: 1499, originalPrice: 2000, rating: 4.8, image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&q=80&w=400", badge: "new", dateAdded: "2023-11-01" },
    { id: 12, name: "Wireless Charging Pad", category: "chargers", price: 2200, originalPrice: null, rating: 4.6, image: "https://images.unsplash.com/photo-1622445270947-3932be4327a3?auto=format&fit=crop&q=80&w=400", badge: "sale", dateAdded: "2023-09-25" },
    { id: 13, name: "Gaming Headset 7.1", category: "audio", price: 4500, originalPrice: 5500, rating: 4.7, image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=400", badge: null, dateAdded: "2023-05-12" },
    { id: 14, name: "Type-C to Type-C Cable", category: "cables", price: 599, originalPrice: null, rating: 4.9, image: "https://images.unsplash.com/photo-1544830113-d3c2eb1c863a?auto=format&fit=crop&q=80&w=400", badge: "new", dateAdded: "2023-11-10" },
    { id: 15, name: "Liquid Silicone Case", category: "protection", price: 899, originalPrice: 1200, rating: 4.5, image: "https://images.unsplash.com/photo-1586953208448-b95a79303f84?auto=format&fit=crop&q=80&w=400", badge: "sale", dateAdded: "2023-09-05" },
    { id: 16, name: "Camera Lens Protector", category: "protection", price: 199, originalPrice: null, rating: 4.1, image: "https://images.unsplash.com/photo-1596755490076-eb5552b0ae46?auto=format&fit=crop&q=80&w=400", badge: null, dateAdded: "2023-06-18" },
    { id: 17, name: "Magnetic Phone Car Mount", category: "protection", price: 1099, originalPrice: null, rating: 4.7, image: "https://images.unsplash.com/photo-1587397750106-4447ddb7a549?auto=format&fit=crop&q=80&w=400", badge: null, dateAdded: "2023-08-30" },
    { id: 18, name: "Lightning EarPods", category: "audio", price: 1500, originalPrice: null, rating: 4.6, image: "https://images.unsplash.com/photo-1606220838315-056192d5e927?auto=format&fit=crop&q=80&w=400", badge: null, dateAdded: "2023-04-10" }
];

// ---------- STATE ----------
let cart = [];
let wishlist = new Set();
let filteredProducts = [...products];
const formatCurrency = (amount) => `₨ ${amount.toLocaleString()} `;

// ---------- DOM ELEMENTS ----------
const el = {
    navbar: document.getElementById('navbar'),
    promoBanner: document.getElementById('promoBanner'),
    closePromo: document.getElementById('closePromo'),

    // Cart & Wishlist
    cartTrigger: document.getElementById('cartTrigger'),
    cartCount: document.getElementById('cartCount'),
    cartDrawer: document.getElementById('cartDrawer'),
    cartOverlay: document.getElementById('cartOverlay'),
    closeCart: document.getElementById('closeCart'),
    cartItemsContainer: document.getElementById('cartItemsContainer'),
    cartTotal: document.getElementById('cartTotal'),
    wishlistCount: document.getElementById('wishlistCount'),

    // Shop & Filters
    productGrid: document.getElementById('productGrid'),
    bestSellersGrid: document.getElementById('bestSellersGrid'),
    newArrivalsGrid: document.getElementById('newArrivalsGrid'),
    categoryFilterForm: document.getElementById('categoryFilter'),
    priceRange: document.getElementById('priceRange'),
    priceValue: document.getElementById('priceValue'),
    sortSelect: document.getElementById('sortSelect'),
    resultCount: document.getElementById('resultCount'),
    searchInput: document.getElementById('searchInput'),

    // Quick View
    quickViewModal: document.getElementById('quickViewModal'),
    closeQuickView: document.getElementById('closeQuickView'),
    quickViewContent: document.getElementById('quickViewContent'),

    // UI Tools
    toastContainer: document.getElementById('toastContainer'),
    countdownBlocks: document.querySelectorAll('#countdown .time-box span')
};

// ---------- INITIALIZATION ----------
document.addEventListener('DOMContentLoaded', () => {
    initScrollEffects();
    updateCategoryCounts();
    initFilters();
    renderProducts(filteredProducts);
    renderFeaturedSections();
    startCountdown();
    setupEventListeners();
});

function updateCategoryCounts() {
    const list = document.getElementById('categoryFilter');
    if (!list) return;

    // Calculate counts
    const counts = products.reduce((acc, p) => {
        acc[p.category] = (acc[p.category] || 0) + 1;
        acc['all'] = (acc['all'] || 0) + 1;
        return acc;
    }, {});

    // Update HTML dynamically
    list.innerHTML = `
    < li > <label><input type="checkbox" value="all" checked> <span>All Products (<span class="count">${counts['all'] || 0}</span>)</span></label></li >
        <li><label><input type="checkbox" value="chargers"> <span>Chargers (<span class="count">${counts['chargers'] || 0}</span>)</span></label></li>
        <li><label><input type="checkbox" value="audio"> <span>Audio (<span class="count">${counts['audio'] || 0}</span>)</span></label></li>
        <li><label><input type="checkbox" value="protection"> <span>Protection (<span class="count">${counts['protection'] || 0}</span>)</span></label></li>
        <li><label><input type="checkbox" value="cables"> <span>Cables (<span class="count">${counts['cables'] || 0}</span>)</span></label></li>
        <li><label><input type="checkbox" value="parts"> <span>Mobile Parts (<span class="count">${counts['parts'] || 0}</span>)</span></label></li>
`;
}

function renderFeaturedSections() {
    // Top 4 selling products
    if (el.bestSellersGrid) {
        const bestSellers = products.filter(p => [2, 3, 8, 11].includes(p.id));
        el.bestSellersGrid.innerHTML = bestSellers.map(p => generateProductCardHTML(p, 'slide-in-left')).join('');
    }

    // New Arrivals
    if (el.newArrivalsGrid) {
        const newArrivals = products.filter(p => p.badge === 'new' || [5, 14].includes(p.id)).slice(0, 4);
        el.newArrivalsGrid.innerHTML = newArrivals.map(p => generateProductCardHTML(p, 'scale-fade-in')).join('');
    }

    // Call observer on new items
    if (window.revealObserver) {
        setTimeout(observeDynamicallyAddedElements, 100);
    }
}

// ---------- SCROLL & ANIMATIONS ----------
function initScrollEffects() {
    // Sticky Navbar
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            el.navbar.classList.add('scrolled');
        } else {
            el.navbar.classList.remove('scrolled');
        }
    });

    // Reveal Animations using IntersectionObserver
    window.revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    observeDynamicallyAddedElements();
}

function observeDynamicallyAddedElements() {
    if (!window.revealObserver) return;
    document.querySelectorAll('.reveal-up:not(.active), .reveal-left:not(.active), .reveal-fade:not(.active), .slide-in-left:not(.active), .slide-in-right:not(.active), .scale-fade-in:not(.active)').forEach(el => {
        window.revealObserver.observe(el);
    });
}

// ---------- PRODUCT RENDERING ----------
function generateProductCardHTML(product, animClass = 'reveal-up') {
    const isWishlisted = wishlist.has(product.id);
    const badgeHTML = product.badge === 'new'
        ? `< span class="p-badge badge-new" > New</span > `
        : product.badge === 'sale'
            ? `< span class="p-badge badge-sale" > Sale</span > `
            : '';

    const priceHTML = product.originalPrice
        ? `< span class="price" > ${formatCurrency(product.price)}</span > <span class="price-del">${formatCurrency(product.originalPrice)}</span>`
        : `< span class="price" > ${formatCurrency(product.price)}</span > `;

    return `
    < div class="product-card ${animClass}" >
        ${badgeHTML}
            <div class="p-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <div class="p-actions">
                    <button class="action-btn ${isWishlisted ? 'active-wishlist' : ''}" onclick="toggleWishlist(${product.id}, this)">
                        <i class="${isWishlisted ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                    <button class="action-btn" onclick="openQuickView(${product.id})">
                        <i class="far fa-eye"></i>
                    </button>
                </div>
            </div>
            <div class="p-details">
                <span class="p-cat">${product.category}</span>
                <h3 class="p-name">${product.name}</h3>
                <div class="p-rating">
                    <i class="fas fa-star"></i> ${product.rating}
                </div>
                <div class="p-price-row">
                    <div>${priceHTML}</div>
                    <button class="add-cart-text" onclick="addToCart(${product.id}, this)">
                        <i class="fas fa-plus"></i> Add
                    </button>
                </div>
            </div>
        </div >
    `;
}

function renderProducts(productsToRender) {
    el.productGrid.innerHTML = productsToRender.length > 0
        ? productsToRender.map(p => generateProductCardHTML(p)).join('')
        : `< div class="reveal-up active" style = "grid-column: 1/-1; text-align: center; padding: 50px; color: var(--text-muted);" > No products found matching your criteria.</div > `;

    el.resultCount.textContent = `Showing ${productsToRender.length} Products`;

    // Observer for new grid items
    if (window.revealObserver) {
        setTimeout(observeDynamicallyAddedElements, 100);
    }
}

// ---------- FILTER & SORT LOGIC ----------
function initFilters() {
    // Price Slider
    el.priceRange.addEventListener('input', (e) => {
        el.priceValue.textContent = formatCurrency(parseInt(e.target.value));
        applyFilters();
    });

    // Category Checkboxes
    const categoryCheckboxes = el.categoryFilterForm.querySelectorAll('input[type="checkbox"]');
    categoryCheckboxes.forEach(cb => {
        cb.addEventListener('change', (e) => {
            if (e.target.value === 'all') {
                if (e.target.checked) {
                    categoryCheckboxes.forEach(c => { if (c !== e.target) c.checked = false; });
                }
            } else {
                if (e.target.checked) {
                    categoryCheckboxes[0].checked = false;
                }
            }
            applyFilters();
        });
    });

    // Sort Dropdown
    el.sortSelect.addEventListener('change', applyFilters);

    // Search
    el.searchInput.addEventListener('input', applyFilters);
}

function applyFilters() {
    let result = [...products];

    // 1. Search Filter
    const searchTerm = el.searchInput.value.toLowerCase().trim();
    if (searchTerm) {
        result = result.filter(p => p.name.toLowerCase().includes(searchTerm) || p.category.toLowerCase().includes(searchTerm));
    }

    // 2. Category Filter
    const selectedCats = Array.from(el.categoryFilterForm.querySelectorAll('input[type="checkbox"]:checked'))
        .map(cb => cb.value);

    if (selectedCats.length > 0 && !selectedCats.includes('all')) {
        result = result.filter(p => selectedCats.includes(p.category) || selectedCats.includes(p.category.split(' ')[0]));
    }

    // 3. Price Filter
    const maxPrice = parseInt(el.priceRange.value);
    result = result.filter(p => p.price <= maxPrice);

    // 4. Sorting
    const sortVal = el.sortSelect.value;
    if (sortVal === 'price-low') {
        result.sort((a, b) => a.price - b.price);
    } else if (sortVal === 'price-high') {
        result.sort((a, b) => b.price - a.price);
    } else if (sortVal === 'newest') {
        result.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
    }

    filteredProducts = result;
    renderProducts(filteredProducts);
}

// ---------- CART LOGIC ----------
function addToCart(productId, btnElement) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.product.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ product, quantity: 1 });
    }

    updateCartUI();
    showToast(`${product.name} added to cart!`, 'success');

    // Micro-animation on badge
    el.cartCount.classList.remove('cart-bounce');
    void el.cartCount.offsetWidth; // trigger reflow
    el.cartCount.classList.add('cart-bounce');

    // Button animation
    if (btnElement) {
        const originalHtml = btnElement.innerHTML;
        btnElement.innerHTML = '<i class="fas fa-check"></i> Added';
        btnElement.style.background = 'var(--gradient-primary)';
        setTimeout(() => {
            btnElement.innerHTML = originalHtml;
            btnElement.style.background = '';
        }, 1500);
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.product.id !== productId);
    updateCartUI();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.product.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
}

function updateCartUI() {
    // Update Badge
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    el.cartCount.textContent = totalItems;

    // Update Drawer Items
    if (cart.length === 0) {
        el.cartItemsContainer.innerHTML = '<div class="empty-cart-msg">Your cart is empty</div>';
        el.cartTotal.textContent = formatCurrency(0);
        return;
    }

    let itemsHTML = '';
    let totalCost = 0;

    cart.forEach(item => {
        const itemTotal = item.product.price * item.quantity;
        totalCost += itemTotal;

        itemsHTML += `
    < div style = "display: flex; gap: 15px; border-bottom: 1px solid var(--glass-border); padding-bottom: 15px;" >
        <img src="${item.product.image}" alt="${item.product.name}" style="width: 70px; height: 70px; object-fit: cover; border-radius: 8px;">
            <div style="flex: 1;">
                <h4 style="font-size: 0.9rem; margin-bottom: 5px;">${item.product.name}</h4>
                <div style="color: var(--neon-cyan); font-weight: bold; margin-bottom: 10px;">${formatCurrency(item.product.price)}</div>
                <div style="display: flex; align-items: center; justify-content: space-between;">
                    <div style="display: flex; align-items: center; gap: 10px; background: rgba(0,0,0,0.5); padding: 5px; border-radius: 5px;">
                        <button onclick="updateQuantity(${item.product.id}, -1)" style="color: white; width: 20px;"><i class="fas fa-minus" style="font-size:0.7rem"></i></button>
                        <span style="font-size: 0.9rem;">${item.quantity}</span>
                        <button onclick="updateQuantity(${item.product.id}, 1)" style="color: white; width: 20px;"><i class="fas fa-plus" style="font-size:0.7rem"></i></button>
                    </div>
                    <button onclick="removeFromCart(${item.product.id})" style="color: var(--neon-pink);"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        </div>
`;
    });

    el.cartItemsContainer.innerHTML = itemsHTML;
    el.cartTotal.textContent = formatCurrency(totalCost);
}

// ---------- WISHLIST LOGIC ----------
function toggleWishlist(productId, btnElement) {
    if (wishlist.has(productId)) {
        wishlist.delete(productId);
        showToast('Removed from wishlist', 'info');
        if (btnElement) {
            btnElement.classList.remove('active-wishlist');
            btnElement.querySelector('i').className = 'far fa-heart';
        }
    } else {
        wishlist.add(productId);
        showToast('Added to wishlist!', 'success');
        if (btnElement) {
            btnElement.classList.add('active-wishlist');
            btnElement.querySelector('i').className = 'fas fa-heart';
            // Heart pop animation
            btnElement.style.transform = 'scale(1.3)';
            setTimeout(() => btnElement.style.transform = '', 200);
        }
    }
    el.wishlistCount.textContent = wishlist.size;
}

// ---------- QUICK VIEW MODAL ----------
function openQuickView(productId) {
    const p = products.find(prod => prod.id === productId);
    if (!p) return;

    el.quickViewContent.innerHTML = `
    < div style = "display: flex; gap: 30px; flex-wrap: wrap;" >
            <div style="flex: 1; min-width: 300px; background: rgba(0,0,0,0.5); border-radius: 12px; padding: 20px; display:flex; align-items:center; justify-content:center;">
                <img src="${p.image}" alt="${p.name}" style="max-height: 300px; animation: float 4s ease-in-out infinite;">
            </div>
            <div style="flex: 1; min-width: 300px; display: flex; flex-direction: column; justify-content: center;">
                <span class="p-cat">${p.category}</span>
                <h2 style="font-size: 2rem; margin-bottom: 10px;">${p.name}</h2>
                <div class="p-rating" style="margin-bottom: 20px;"><i class="fas fa-star"></i> ${p.rating} (124 Reviews)</div>
                <div style="font-size: 2rem; color: var(--neon-cyan); font-weight: bold; margin-bottom: 30px; font-family: var(--font-heading);">
                    ${formatCurrency(p.price)}
                    ${p.originalPrice ? `<span style="font-size: 1.2rem; color: var(--text-muted); text-decoration: line-through; margin-left: 10px;">${formatCurrency(p.originalPrice)}</span>` : ''}
                </div>
                <p style="color: var(--text-muted); margin-bottom: 30px; line-height: 1.6;">Experience premium quality with the ${p.name}. Designed for maximum performance and durability to match your fast-paced digital lifestyle.</p>
                <button class="primary-btn glow-btn" onclick="addToCart(${p.id}, this); setTimeout(closeQuickViewModal, 1000)" style="align-self: flex-start;">
                    <i class="fas fa-shopping-bag"></i> Add to Cart
                </button>
            </div>
        </div >
    `;

    el.quickViewModal.classList.add('active');
}

function closeQuickViewModal() {
    el.quickViewModal.classList.remove('active');
}

// ---------- TOAST NOTIFICATIONS ----------
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = 'toast';
    const icon = type === 'success' ? 'fa-check-circle' : 'fa-info-circle';
    const color = type === 'success' ? 'var(--neon-cyan)' : 'var(--neon-purple)';

    toast.innerHTML = `< i class="fas ${icon}" style = "color: ${color}" ></i > <span>${message}</span>`;

    el.toastContainer.appendChild(toast);

    // Trigger entrance
    setTimeout(() => toast.classList.add('show'), 10);

    // Remove after 3s
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ---------- UTILS & UI EVENTS ----------
function setupEventListeners() {
    // Promo Banner Close
    el.closePromo.addEventListener('click', () => {
        el.promoBanner.style.display = 'none';
    });

    // Cart Drawer Toggle
    const toggleCart = () => {
        el.cartDrawer.classList.toggle('active');
        el.cartOverlay.classList.toggle('active');
    };
    el.cartTrigger.addEventListener('click', (e) => { e.preventDefault(); toggleCart(); });
    el.closeCart.addEventListener('click', toggleCart);
    el.cartOverlay.addEventListener('click', toggleCart);

    // Quick View Close
    el.closeQuickView.addEventListener('click', closeQuickViewModal);
    el.quickViewModal.addEventListener('click', (e) => {
        if (e.target === el.quickViewModal) closeQuickViewModal();
    });

    // Newsletter Form
    document.getElementById('newsletterForm').addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Successfully subscribed to Newsletter!', 'success');
        e.target.reset();
    });
}

function startCountdown() {
    if (!el.countdownBlocks.length) return;

    let hours = 12, mins = 45, secs = 30;

    setInterval(() => {
        secs--;
        if (secs < 0) { secs = 59; mins--; }
        if (mins < 0) { mins = 59; hours--; }
        if (hours < 0) { hours = 24; }

        el.countdownBlocks[0].textContent = hours.toString().padStart(2, '0');
        el.countdownBlocks[1].textContent = mins.toString().padStart(2, '0');
        el.countdownBlocks[2].textContent = secs.toString().padStart(2, '0');
    }, 1000);
}
