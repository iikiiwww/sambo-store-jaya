const weapons = [
    { name: 'THE VANQUISHER', price: 92000, icon: '⚔️', desc: 'Ultimate weapon for fishing' },
    { name: 'BAN HAMMER', price: 120098, icon: '🔨', desc: 'Powerful tool' },
    { name: 'BINARY EDGE', price: 88498, icon: '💻', desc: 'Tech edge weapon' },
    { name: 'CORRUPTION EDGE', price: 88498, icon: '🌑', desc: 'Dark corrupted blade' },
    { name: 'VIP', price: 48398, icon: '👑', desc: 'VIP access & benefits' },
    { name: 'MUTATION', price: 34090, icon: '🧬', desc: 'Genetic enhancement' },
    { name: 'ADV LUCK', price: 58590, icon: '🍀', desc: 'Advanced luck boost' },
    { name: 'EXTRA LUCK', price: 27990, icon: '✨', desc: 'Extra lucky strikes' },
    { name: '2X XP', price: 23890, icon: '🚀', desc: 'Double XP multiplier' },
    { name: 'PERAHU MELAYANG MINI', price: 23950, icon: '⛵', desc: 'Mini floating boat' },
    { name: 'SEEL ANYWHERE', price: 35130, icon: '🐟', desc: 'Universal seal' },
    { name: 'SMALL LUCK', price: 8100, icon: '🌟', desc: 'Small luck boost' },
    { name: 'HYPER BOAT', price: 110898, icon: '🚤', desc: 'Super fast boat' }
];

const crates = [
    { name: 'LUXURY', price: 12098, icon: '💎', desc: 'Luxury rewards crate' },
    { name: 'MEMESONA', price: 12098, icon: '😂', desc: 'Meme treasures' },
    { name: 'LAUTAN', price: 10078, icon: '🌊', desc: 'Ocean treasures' },
    { name: 'ELDERWEID', price: 12098, icon: '🏛️', desc: 'Ancient mysterious crate' }
];

let cart = [];

function renderProducts() {
    const weaponsGrid = document.getElementById('weaponsGrid');
    const cratesGrid = document.getElementById('cratesGrid');

    weaponsGrid.innerHTML = weapons.map((product, idx) => createProductCard(product, idx, 'weapon')).join('');
    cratesGrid.innerHTML = crates.map((product, idx) => createProductCard(product, idx, 'crate')).join('');
}

function createProductCard(product, idx, type) {
    return `
        <div class="product-card" style="animation-delay: ${idx * 0.1}s">
            <div class="product-icon">${product.icon}</div>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.desc}</p>
            <div class="product-price">${product.price.toLocaleString('id-ID')} Rp</div>
            <button class="add-to-cart" onclick="addToCart('${product.name}', ${product.price}, '${product.icon}')">
                Add to Cart 🛒
            </button>
        </div>
    `;
}

function addToCart(name, price, icon) {
    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name, price, icon, quantity: 1 });
    }

    updateCart();
    showNotification(`${name} added to cart!`);
}

function removeFromCart(name) {
    cart = cart.filter(item => item.name !== name);
    updateCart();
}

function updateCart() {
    const cartCount = document.getElementById('cartCount');
    const cartItemsContainer = document.getElementById('cartItems');
    const totalPrice = document.getElementById('totalPrice');

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        totalPrice.textContent = '0 Rp';
        return;
    }

    const cartHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${item.icon} ${item.name}</h4>
                <p>x${item.quantity}</p>
            </div>
            <div>
                <div class="cart-item-price">${(item.price * item.quantity).toLocaleString('id-ID')} Rp</div>
                <button class="remove-btn" onclick="removeFromCart('${item.name}')">Remove</button>
            </div>
        </div>
    `).join('');

    cartItemsContainer.innerHTML = cartHTML;

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalPrice.textContent = total.toLocaleString('id-ID') + ' Rp';
}

function toggleCart() {
    const modal = document.getElementById('cartModal');
    modal.classList.toggle('active');
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #00a8ff, #0088cc);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 50px;
        box-shadow: 0 5px 15px rgba(0, 168, 255, 0.4);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        font-weight: 600;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);

// Close cart modal when clicking outside
document.addEventListener('click', (e) => {
    const modal = document.getElementById('cartModal');
    const modalContent = modal.querySelector('.modal-content');

    if (modal.classList.contains('active') && !modalContent.contains(e.target) && !e.target.closest('.cart-btn')) {
        toggleCart();
    }
});

// Initialize
renderProducts();
updateCart();
