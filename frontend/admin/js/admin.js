// Configuration
const API_BASE_URL = 'http://localhost:3000';

// Global variables
let currentSection = 'dashboard';
let products = [];
let orders = [];
let currentProduct = null;
let authToken = null;

// DOM Elements
const sidebar = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebar-toggle');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const pageTitle = document.getElementById('page-title');
const logoutBtn = document.getElementById('logout-btn');
const overlay = document.getElementById('overlay');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    setupEventListeners();
    loadDashboardData();
});

// Check authentication
function checkAuth() {
    authToken = localStorage.getItem('admin_token');
    const adminUser = localStorage.getItem('admin_user');
    
    if (!authToken) {
        window.location.href = 'login.html';
        return;
    }
    
    if (adminUser) {
        const user = JSON.parse(adminUser);
        document.getElementById('user-name').textContent = user.email;
    }
}

// Setup event listeners
function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = e.currentTarget.dataset.section;
            if (section) {
                switchSection(section);
            }
        });
    });

    // Mobile menu
    mobileMenuBtn.addEventListener('click', () => {
        sidebar.classList.toggle('open');
        overlay.classList.toggle('active');
    });

    sidebarToggle.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
    });

    // Logout
    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        logout();
    });

    // Product modal
    document.getElementById('add-product-btn').addEventListener('click', () => {
        openProductModal();
    });

    document.getElementById('close-modal').addEventListener('click', () => {
        closeProductModal();
    });

    document.getElementById('cancel-btn').addEventListener('click', () => {
        closeProductModal();
    });

    document.getElementById('product-form').addEventListener('submit', (e) => {
        e.preventDefault();
        saveProduct();
    });

    // Order modal
    document.getElementById('close-order-modal').addEventListener('click', () => {
        closeOrderModal();
    });

    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            const status = e.target.dataset.status;
            filterOrders(status);
        });
    });

    // Overlay
    overlay.addEventListener('click', () => {
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
        closeProductModal();
        closeOrderModal();
    });
}

// Switch sections
function switchSection(section) {
    // Update navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-section="${section}"]`).parentElement.classList.add('active');

    // Update content
    document.querySelectorAll('.content-section').forEach(sec => {
        sec.classList.remove('active');
    });
    document.getElementById(`${section}-section`).classList.add('active');

    // Update page title
    const titles = {
        dashboard: 'Dashboard',
        products: 'Products Management',
        orders: 'Orders Management'
    };
    pageTitle.textContent = titles[section];

    currentSection = section;

    // Load section data
    switch (section) {
        case 'dashboard':
            loadDashboardData();
            break;
        case 'products':
            loadProducts();
            break;
        case 'orders':
            loadOrders();
            break;
    }
}

// API helper function
async function apiCall(endpoint, options = {}) {
    const config = {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${authToken}`,
            ...options.headers
        },
        ...options
    };

    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
        
        if (response.status === 401) {
            logout();
            return;
        }
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('API call failed:', error);
        showNotification('An error occurred. Please try again.', 'error');
        throw error;
    }
}

// Load dashboard data
async function loadDashboardData() {
    try {
        // Load products and orders for statistics
        const [productsData, ordersData] = await Promise.all([
            apiCall('/products/admin'),
            apiCall('/orders')
        ]);

        products = productsData;
        orders = ordersData;

        updateDashboardStats();
        updateRecentOrders();
    } catch (error) {
        console.error('Error loading dashboard data:', error);
    }
}

// Update dashboard statistics
function updateDashboardStats() {
    const totalProducts = products.length;
    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);
    const pendingOrders = orders.filter(order => order.status === 'pending').length;

    document.getElementById('total-products').textContent = totalProducts;
    document.getElementById('total-orders').textContent = totalOrders;
    document.getElementById('total-revenue').textContent = `$${totalRevenue.toFixed(2)}`;
    document.getElementById('pending-orders').textContent = pendingOrders;
}

// Update recent orders table
function updateRecentOrders() {
    const recentOrders = orders.slice(0, 5);
    const tableBody = document.getElementById('recent-orders-table');

    if (recentOrders.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="5" class="loading">No orders found</td></tr>';
        return;
    }

    tableBody.innerHTML = recentOrders.map(order => `
        <tr>
            <td>#${order.id}</td>
            <td>${order.customerName}</td>
            <td>$${order.totalAmount.toFixed(2)}</td>
            <td><span class="status-badge status-${order.status}">${order.status}</span></td>
            <td>${new Date(order.createdAt).toLocaleDateString()}</td>
        </tr>
    `).join('');
}

// Load products
async function loadProducts() {
    try {
        products = await apiCall('/products/admin');
        updateProductsTable();
    } catch (error) {
        console.error('Error loading products:', error);
    }
}

// Update products table
function updateProductsTable() {
    const tableBody = document.getElementById('products-table');

    if (products.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="7" class="loading">No products found</td></tr>';
        return;
    }

    tableBody.innerHTML = products.map(product => `
        <tr>
            <td>#${product.id}</td>
            <td>${product.name}</td>
            <td class="text-capitalize">${product.category}</td>
            <td>$${product.price.toFixed(2)}</td>
            <td>${product.stock}</td>
            <td><span class="status-badge status-${product.isActive ? 'active' : 'inactive'}">${product.isActive ? 'Active' : 'Inactive'}</span></td>
            <td>
                <button class="btn btn-sm btn-warning" onclick="editProduct(${product.id})">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteProduct(${product.id})">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </td>
        </tr>
    `).join('');
}

// Load orders
async function loadOrders() {
    try {
        orders = await apiCall('/orders');
        updateOrdersTable(orders);
    } catch (error) {
        console.error('Error loading orders:', error);
    }
}

// Update orders table
function updateOrdersTable(ordersToShow) {
    const tableBody = document.getElementById('orders-table');

    if (ordersToShow.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="8" class="loading">No orders found</td></tr>';
        return;
    }

    tableBody.innerHTML = ordersToShow.map(order => `
        <tr>
            <td>#${order.id}</td>
            <td>${order.customerName}</td>
            <td>${order.customerEmail}</td>
            <td>${order.customerPhone}</td>
            <td>$${order.totalAmount.toFixed(2)}</td>
            <td><span class="status-badge status-${order.status}">${order.status}</span></td>
            <td>${new Date(order.createdAt).toLocaleDateString()}</td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="viewOrder(${order.id})">
                    <i class="fas fa-eye"></i> View
                </button>
                <select class="btn btn-sm" onchange="updateOrderStatus(${order.id}, this.value)">
                    <option value="">Update Status</option>
                    <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>Pending</option>
                    <option value="confirmed" ${order.status === 'confirmed' ? 'selected' : ''}>Confirmed</option>
                    <option value="shipped" ${order.status === 'shipped' ? 'selected' : ''}>Shipped</option>
                    <option value="delivered" ${order.status === 'delivered' ? 'selected' : ''}>Delivered</option>
                    <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                </select>
            </td>
        </tr>
    `).join('');
}

// Filter orders
function filterOrders(status) {
    const filteredOrders = status === 'all' ? orders : orders.filter(order => order.status === status);
    updateOrdersTable(filteredOrders);
}

// Product management functions
function openProductModal(product = null) {
    currentProduct = product;
    const modal = document.getElementById('product-modal');
    const form = document.getElementById('product-form');
    const title = document.getElementById('modal-title');

    if (product) {
        title.textContent = 'Edit Product';
        // Fill form with product data
        document.getElementById('product-name').value = product.name;
        document.getElementById('product-category').value = product.category;
        document.getElementById('product-description').value = product.description || '';
        document.getElementById('product-price').value = product.price;
        document.getElementById('product-stock').value = product.stock;
        document.getElementById('product-size').value = product.size;
        document.getElementById('product-color').value = product.color;
        document.getElementById('product-image').value = product.imageUrl || '';
    } else {
        title.textContent = 'Add Product';
        form.reset();
    }

    modal.style.display = 'block';
    overlay.classList.add('active');
}

function closeProductModal() {
    document.getElementById('product-modal').style.display = 'none';
    overlay.classList.remove('active');
    currentProduct = null;
}

async function saveProduct() {
    const form = document.getElementById('product-form');
    const formData = new FormData(form);
    
    const productData = {
        name: formData.get('name'),
        category: formData.get('category'),
        description: formData.get('description'),
        price: parseFloat(formData.get('price')),
        stock: parseInt(formData.get('stock')),
        size: formData.get('size'),
        color: formData.get('color'),
        imageUrl: formData.get('imageUrl') || null,
        isActive: true
    };

    try {
        if (currentProduct) {
            // Update existing product
            await apiCall(`/products/${currentProduct.id}`, {
                method: 'PATCH',
                body: JSON.stringify(productData)
            });
            showNotification('Product updated successfully!', 'success');
        } else {
            // Create new product
            await apiCall('/products', {
                method: 'POST',
                body: JSON.stringify(productData)
            });
            showNotification('Product created successfully!', 'success');
        }

        closeProductModal();
        loadProducts();
    } catch (error) {
        console.error('Error saving product:', error);
        showNotification('Error saving product. Please try again.', 'error');
    }
}

function editProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        openProductModal(product);
    }
}

async function deleteProduct(productId) {
    if (!confirm('Are you sure you want to delete this product?')) {
        return;
    }

    try {
        await apiCall(`/products/${productId}`, {
            method: 'DELETE'
        });
        showNotification('Product deleted successfully!', 'success');
        loadProducts();
    } catch (error) {
        console.error('Error deleting product:', error);
        showNotification('Error deleting product. Please try again.', 'error');
    }
}

// Order management functions
async function viewOrder(orderId) {
    try {
        const order = await apiCall(`/orders/${orderId}`);
        showOrderDetails(order);
    } catch (error) {
        console.error('Error loading order details:', error);
    }
}

function showOrderDetails(order) {
    const modal = document.getElementById('order-modal');
    const detailsContainer = document.getElementById('order-details');

    detailsContainer.innerHTML = `
        <div class="order-info">
            <h4>Order #${order.id}</h4>
            <div class="order-meta">
                <p><strong>Customer:</strong> ${order.customerName}</p>
                <p><strong>Email:</strong> ${order.customerEmail}</p>
                <p><strong>Phone:</strong> ${order.customerPhone}</p>
                <p><strong>Status:</strong> <span class="status-badge status-${order.status}">${order.status}</span></p>
                <p><strong>Date:</strong> ${new Date(order.createdAt).toLocaleString()}</p>
                <p><strong>Total:</strong> $${order.totalAmount.toFixed(2)}</p>
            </div>
        </div>
        
        <div class="order-items">
            <h4>Order Items</h4>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Size</th>
                        <th>Color</th>
                        <th>Quantity</th>
                        <th>Price</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    ${order.orderItems.map(item => `
                        <tr>
                            <td>${item.product.name}</td>
                            <td>${item.product.size}</td>
                            <td>${item.product.color}</td>
                            <td>${item.quantity}</td>
                            <td>$${item.price.toFixed(2)}</td>
                            <td>$${(item.price * item.quantity).toFixed(2)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;

    modal.style.display = 'block';
    overlay.classList.add('active');
}

function closeOrderModal() {
    document.getElementById('order-modal').style.display = 'none';
    overlay.classList.remove('active');
}

async function updateOrderStatus(orderId, newStatus) {
    if (!newStatus) return;

    try {
        await apiCall(`/orders/${orderId}`, {
            method: 'PATCH',
            body: JSON.stringify({ status: newStatus })
        });
        showNotification('Order status updated successfully!', 'success');
        loadOrders();
    } catch (error) {
        console.error('Error updating order status:', error);
        showNotification('Error updating order status. Please try again.', 'error');
    }
}

// Utility functions
function logout() {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    window.location.href = 'login.html';
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-triangle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;

    const colors = {
        success: '#28a745',
        error: '#dc3545',
        info: '#17a2b8'
    };

    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${colors[type]};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 3000;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Add CSS for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

