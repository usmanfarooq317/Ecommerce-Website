// Global variables
let cart = [];
let currentProduct = null;
let products = [];

// API Configuration
const API_BASE_URL = 'http://localhost:3000';

// Sample products with generated images (fallback when API is unavailable)
const sampleProducts = [
    {
        id: 1,
        name: "Classic Cotton T-Shirt",
        category: "t-shirt",
        description: "Premium 100% cotton t-shirt with a comfortable fit. Perfect for everyday wear with superior softness and durability.",
        price: 29.99,
        stock: 50,
        size: "M",
        color: "Navy Blue",
        image: "images/classic-cotton-tshirt.png",
        status: "active"
    },
    {
        id: 2,
        name: "Premium Polo Shirt",
        category: "t-shirt",
        description: "Elegant polo shirt made from high-quality cotton blend. Features a classic collar design and comfortable fit for both casual and semi-formal occasions.",
        price: 45.99,
        stock: 30,
        size: "L",
        color: "Charcoal Gray",
        image: "images/premium-polo-shirt.png",
        status: "active"
    },
    {
        id: 3,
        name: "Casual Chino Trousers",
        category: "trouser",
        description: "Versatile chino trousers crafted from premium cotton twill. Perfect for both office and weekend wear with a modern slim fit.",
        price: 69.99,
        stock: 25,
        size: "32",
        color: "Khaki",
        image: "images/casual-chino-trousers.png",
        status: "active"
    },
    {
        id: 4,
        name: "Slim Fit Denim Jeans",
        category: "trouser",
        description: "Contemporary slim-fit jeans made from premium denim with stretch comfort. Features classic five-pocket styling and modern tapered leg.",
        price: 79.99,
        stock: 40,
        size: "34",
        color: "Dark Blue",
        image: "images/slim-fit-jeans.png",
        status: "active"
    }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    updateCartCount();
    
    // Add smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Close modals when clicking outside
    window.addEventListener('click', function(event) {
        const productModal = document.getElementById('productModal');
        const loginModal = document.getElementById('loginModal');
        
        if (event.target === productModal) {
            closeModal();
        }
        if (event.target === loginModal) {
            closeLoginModal();
        }
    });

    // Handle login form submission
    const loginForm = document.querySelector('.login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Handle contact form submission
    const contactForm = document.querySelector('#contact form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
});

// Load products from API or use sample data
async function loadProducts() {
    try {
        const response = await fetch(`${API_BASE_URL}/products`);
        if (response.ok) {
            products = await response.json();
        } else {
            throw new Error('API not available');
        }
    } catch (error) {
        console.log('Using sample products (API not available)');
        products = sampleProducts;
    }
    
    displayProducts(products);
}

// Display products in the grid
function displayProducts(productsToShow) {
    const productsGrid = document.getElementById('productsGrid');
    
    if (!productsToShow || productsToShow.length === 0) {
        productsGrid.innerHTML = '<div class="loading">No products found</div>';
        return;
    }
    
    productsGrid.innerHTML = productsToShow.map(product => `
        <div class="product-card" onclick="openProductModal(${product.id})">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                <div class="product-image-placeholder" style="display: none;">
                    <i class="fas fa-tshirt"></i>
                </div>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category.replace('-', ' ')}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-meta">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <span class="product-stock">${product.stock} in stock</span>
                </div>
                <div class="product-details">
                    <span class="product-size">Size: ${product.size}</span>
                    <span class="product-color">Color: ${product.color}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Filter products by category
function filterProducts(category) {
    // Update active tab
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Filter and display products
    let filteredProducts;
    if (category === 'all') {
        filteredProducts = products;
    } else {
        filteredProducts = products.filter(product => product.category === category);
    }
    
    displayProducts(filteredProducts);
    
    // Scroll to products section
    document.getElementById('products').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Open product modal
function openProductModal(productId) {
    currentProduct = products.find(p => p.id === productId);
    if (!currentProduct) return;
    
    // Populate modal with product data
    document.getElementById('modalName').textContent = currentProduct.name;
    document.getElementById('modalPrice').textContent = `$${currentProduct.price.toFixed(2)}`;
    document.getElementById('modalDescription').textContent = currentProduct.description;
    document.getElementById('modalStock').textContent = `${currentProduct.stock} items in stock`;
    
    // Set product image
    const modalImage = document.getElementById('modalImage');
    modalImage.src = currentProduct.image;
    modalImage.alt = currentProduct.name;
    
    // Reset selections
    document.getElementById('modalSize').value = currentProduct.size;
    document.getElementById('modalColor').value = currentProduct.color;
    
    // Show modal
    document.getElementById('productModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close product modal
function closeModal() {
    document.getElementById('productModal').classList.remove('active');
    document.body.style.overflow = 'auto';
    currentProduct = null;
}

// Open login modal
function openLoginModal() {
    document.getElementById('loginModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close login modal
function closeLoginModal() {
    document.getElementById('loginModal').classList.remove('active');
    document.body.style.overflow = 'auto';
    
    // Reset form
    const form = document.querySelector('.login-form');
    if (form) {
        form.reset();
    }
}

// Handle login form submission
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Simple validation (in a real app, this would be handled by the backend)
    if (email && password) {
        // Simulate login success
        alert('Login functionality is for demonstration purposes. In a real application, this would authenticate with the backend.');
        closeLoginModal();
        
        // Update UI to show logged in state
        const loginBtn = document.querySelector('.login-btn');
        loginBtn.innerHTML = '<i class="fas fa-user-check"></i> Welcome!';
        loginBtn.onclick = null;
    } else {
        alert('Please fill in all fields');
    }
}

// Handle contact form submission
function handleContactForm(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    if (name && email && message) {
        alert('Thank you for your message! We will get back to you soon.');
        event.target.reset();
    } else {
        alert('Please fill in all fields');
    }
}

// Buy product via WhatsApp
function buyViaWhatsApp() {
    if (!currentProduct) return;
    
    const size = document.getElementById('modalSize').value;
    const color = document.getElementById('modalColor').value;
    
    if (!size || !color) {
        alert('Please select size and color before purchasing');
        return;
    }
    
    const message = `Hi! I'm interested in purchasing:

Product: ${currentProduct.name}
Price: $${currentProduct.price.toFixed(2)}
Size: ${size}
Color: ${color}
Category: ${currentProduct.category}

Please let me know how to proceed with the order.`;
    
    const whatsappUrl = `https://wa.me/1234567890?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Add product to cart
function addToCart(product, size, color) {
    const cartItem = {
        id: Date.now(),
        productId: product.id,
        name: product.name,
        price: product.price,
        size: size,
        color: color,
        image: product.image,
        quantity: 1
    };
    
    cart.push(cartItem);
    updateCartCount();
    updateCartDisplay();
    
    // Show success message
    showNotification('Product added to cart!');
}

// Toggle cart sidebar
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    cartSidebar.classList.toggle('active');
    
    if (cartSidebar.classList.contains('active')) {
        updateCartDisplay();
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
}

// Update cart count
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    cartCount.textContent = cart.length;
}

// Update cart display
function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<div style="padding: 2rem; text-align: center; color: var(--gray-500);">Your cart is empty</div>';
        cartTotal.textContent = '$0.00';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: var(--radius-md);">
            </div>
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-meta">Size: ${item.size}, Color: ${item.color}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            </div>
            <button onclick="removeFromCart(${item.id})" style="background: none; border: none; color: var(--error-color); cursor: pointer; font-size: 1.2rem;">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartTotal.textContent = `$${total.toFixed(2)}`;
}

// Remove item from cart
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCartCount();
    updateCartDisplay();
    showNotification('Item removed from cart');
}

// Checkout via WhatsApp
function checkoutViaWhatsApp() {
    if (cart.length === 0) {
        alert('Your cart is empty');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    let message = `Hi! I would like to place an order:

ORDER DETAILS:
`;
    
    cart.forEach((item, index) => {
        message += `
${index + 1}. ${item.name}
   Size: ${item.size}, Color: ${item.color}
   Price: $${item.price.toFixed(2)}`;
    });
    
    message += `

TOTAL: $${total.toFixed(2)}

Please confirm the order and provide payment details.`;
    
    const whatsappUrl = `https://wa.me/1234567890?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--success-color);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: var(--radius-md);
        box-shadow: var(--shadow-lg);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Utility function to format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

// Handle window resize for responsive behavior
window.addEventListener('resize', function() {
    const cartSidebar = document.getElementById('cartSidebar');
    if (window.innerWidth <= 768 && cartSidebar.classList.contains('active')) {
        cartSidebar.style.width = '100%';
    } else if (window.innerWidth > 768) {
        cartSidebar.style.width = '400px';
    }
});

// Add loading state management
function showLoading(element) {
    element.innerHTML = '<div class="loading">Loading...</div>';
}

function hideLoading() {
    const loadingElements = document.querySelectorAll('.loading');
    loadingElements.forEach(el => el.remove());
}

// Error handling for images
function handleImageError(img) {
    img.style.display = 'none';
    const placeholder = img.nextElementSibling;
    if (placeholder && placeholder.classList.contains('product-image-placeholder')) {
        placeholder.style.display = 'flex';
    }
}

// Add keyboard navigation support
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const productModal = document.getElementById('productModal');
        const loginModal = document.getElementById('loginModal');
        const cartSidebar = document.getElementById('cartSidebar');
        
        if (productModal.classList.contains('active')) {
            closeModal();
        }
        if (loginModal.classList.contains('active')) {
            closeLoginModal();
        }
        if (cartSidebar.classList.contains('active')) {
            toggleCart();
        }
    }
});

// Initialize tooltips and other interactive elements
function initializeInteractiveElements() {
    // Add hover effects to product cards
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Call initialization functions
document.addEventListener('DOMContentLoaded', function() {
    initializeInteractiveElements();
});

