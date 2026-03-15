// === PLAYROK CLONE - MAIN JAVASCRIPT FILE ===
// Senior JavaScript Developer Implementation

// === CONFIGURATION ===
const CONFIG = {
    BOT_TOKEN: 'YOUR_BOT_TOKEN_HERE', // Replace with your Telegram Bot Token
    CHAT_ID: 'YOUR_CHAT_ID_HERE',     // Replace with your Chat ID
    API_URL: `https://api.telegram.org/bot${CONFIG?.BOT_TOKEN}/sendMessage`
};

// === PRODUCT DATA ===
const PRODUCTS = [
    {
        id: 1,
        title: "PUBG Mobile Conqueror UC Account",
        price: "$49.99",
        category: "pubg",
        image: "https://images.unsplash.com/photo-1610797252146-9b7b4a1f49a9?w=400&h=200&fit=crop",
        level: "Conqueror",
        rating: 4.9
    },
    {
        id: 2,
        title: "Free Fire Diamond King Account",
        price: "$29.99",
        category: "freefire",
        image: "https://images.unsplash.com/photo-1570549717069-33bed1eb1528?w=400&h=200&fit=crop",
        level: "Grandmaster",
        rating: 4.8
    },
    {
        id: 3,
        title: "Roblox Supreme Account 10K Robux",
        price: "$79.99",
        category: "roblox",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=200&fit=crop",
        level: "Premium",
        rating: 5.0
    },
    {
        id: 4,
        title: "Steam CS:GO Global Elite Account",
        price: "$99.99",
        category: "steam",
        image: "https://images.unsplash.com/photo-1592879893374-bd82b8f6a938?w=400&h=200&fit=crop",
        level: "Global Elite",
        rating: 4.9
    },
    {
        id: 5,
        title: "PUBG Mobile Ace UC Max",
        price: "$39.99",
        category: "pubg",
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=200&fit=crop",
        level: "Ace",
        rating: 4.7
    },
    {
        id: 6,
        title: "Free Fire Heroic Account",
        price: "$24.99",
        category: "freefire",
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=200&fit=crop",
        level: "Heroic",
        rating: 4.8
    },
    {
        id: 7,
        title: "Roblox Limiteds Collection",
        price: "$59.99",
        category: "roblox",
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=200&fit=crop",
        level: "Legendary",
        rating: 4.9
    },
    {
        id: 8,
        title: "Steam Valorant Immortal",
        price: "$89.99",
        category: "steam",
        image: "https://images.unsplash.com/photo-1611606065821-9597d7ba946e?w=400&h=200&fit=crop",
        level: "Immortal",
        rating: 5.0
    }
];

// === DOM ELEMENTS ===
const DOM = {
    productsGrid: document.getElementById('productsGrid'),
    searchInput: document.getElementById('searchInput'),
    categoryBtns: document.querySelectorAll('.category-btn'),
    buyModal: document.getElementById('buyModal'),
    closeBtn: document.querySelector('.close-btn'),
    purchaseForm: document.getElementById('purchaseForm'),
    modalProductImg: document.getElementById('modalProductImg'),
    modalProductTitle: document.getElementById('modalProductTitle'),
    modalProductPrice: document.getElementById('modalProductPrice'),
    userName: document.getElementById('userName'),
    userContact: document.getElementById('userContact')
};

// === STATE MANAGEMENT ===
let currentFilter = 'all';
let searchQuery = '';

// === INITIALIZATION ===
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

function initApp() {
    renderProducts(PRODUCTS);
    setupEventListeners();
    animateStats();
}

// === EVENT LISTENERS ===
function setupEventListeners() {
    // Category filtering
    DOM.categoryBtns.forEach(btn => {
        btn.addEventListener('click', handleCategoryFilter);
    });

    // Search functionality
    DOM.searchInput.addEventListener('input', debounce(handleSearch, 300));

    // Modal controls
    DOM.closeBtn.addEventListener('click', closeModal);
    window.addEventListener('click', (e) => {
        if (e.target === DOM.buyModal) closeModal();
    });

    // Form submission
    DOM.purchaseForm.addEventListener('submit', sendOrderToTelegram);

    // Mobile menu
    document.querySelector('.hamburger')?.addEventListener('click', toggleMobileMenu);
}

// === MOBILE MENU ===
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

// === PRODUCT RENDERING ===
function renderProducts(products) {
    DOM.productsGrid.innerHTML = products.map(product => createProductCard(product)).join('');
    
    // Add click listeners to new buy buttons
    document.querySelectorAll('.buy-now-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const productId = this.dataset.productId;
            openModal(productId);
        });
    });
}

function createProductCard(product) {
    const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
    
    return `
        <div class="product-card" data-category="${product.category}" data-title="${product.title.toLowerCase()}">
            <img src="${product.image}" alt="${product.title}" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <div class="product-level">${product.level}</div>
                <div class="stars">${stars}</div>
                <div class="price">${product.price}</div>
                <button class="buy-now-btn" data-product-id="${product.id}">
                    <i class="fas fa-shopping-cart"></i> Buy Now
                </button>
            </div>
        </div>
    `;
}

// === FILTERING SYSTEM ===
function handleCategoryFilter(e) {
    const btn = e.currentTarget;
    const filter = btn.dataset.filter;

    // Update active button
    DOM.categoryBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    currentFilter = filter;
    filterProducts();
}

function handleSearch(e) {
    searchQuery = e.target.value.toLowerCase().trim();
    filterProducts();
}

// Optimized filtering with debouncing
function filterProducts() {
    const filtered = PRODUCTS.filter(product => {
        const matchesCategory = currentFilter === 'all' || product.category === currentFilter;
        const matchesSearch = product.title.toLowerCase().includes(searchQuery);
        return matchesCategory && matchesSearch;
    });

    renderProducts(filtered);
}

// === DEBOUNCE UTILITY ===
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// === MODAL MANAGEMENT ===
function openModal(productId) {
    const product = PRODUCTS.find(p => p.id == productId);
    if (!product) return;

    DOM.modalProductImg.src = product.image;
    DOM.modalProductImg.alt = product.title;
    DOM.modalProductTitle.textContent = product.title;
    DOM.modalProductPrice.textContent = product.price;
    
    DOM.buyModal.style.display = 'block';
    DOM.buyModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    DOM.buyModal.style.display = 'none';
    DOM.buyModal.classList.remove('active');
    DOM.purchaseForm.reset();
    document.body.style.overflow = 'auto';
}

// === TELEGRAM BOT INTEGRATION ===
async function sendOrderToTelegram(event) {
    event.preventDefault();
    
    const buyBtn = DOM.purchaseForm.querySelector('.buy-now-btn');
    const originalText = buyBtn.innerHTML;
    
    try {
        // Show loading state
        buyBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        buyBtn.disabled = true;

        const userName = DOM.userName.value.trim();
        const userContact = DOM.userContact.value.trim();
        const productTitle = DOM.modalProductTitle.textContent;
        const productPrice = DOM.modalProductPrice.textContent;

        if (!userName || !userContact) {
            throw new Error('Please fill all fields');
        }

        // Prepare message
        const message = `🛒 *NEW ORDER RECEIVED!*

👤 *Customer:* ${userName}
📱 *Contact:* ${userContact}

🎮 *Product:* ${productTitle}
💰 *Price:* ${productPrice}

⏰ *Time:* ${new Date().toLocaleString()}

⚡ *Instant Delivery Required!*`;

        const response