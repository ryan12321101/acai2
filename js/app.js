// ==========================================
// AÇAÍ TROPICAL - APLICAÇÃO PRINCIPAL
// ==========================================

// State da aplicação
const appState = {
    cart: [],
    currentFilter: 'all',
    isMenuOpen: false,
    isCartOpen: false,
    customerName: '',
    paymentMethod: ''
};

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    loadCategories();
    loadProducts();
    setupEventListeners();
    loadCartFromStorage();
    updateCartUI();
}

// ===== CATEGORIAS =====
function loadCategories() {
    const categoriesGrid = document.getElementById('categoriesGrid');
    if (!categoriesGrid) return;
    
    categoriesGrid.innerHTML = categories.map(category => `
        <div class="category-card" data-category="${category.id}">
            <div class="category-content">
                <div class="category-icon">${category.icon}</div>
                <div class="category-name">${category.name}</div>
            </div>
        </div>
    `).join('');
    
    // Event listeners para categorias
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            filterProducts(category);
            scrollToProducts();
        });
    });
}

// ===== PRODUTOS =====
function loadProducts(filter = 'all') {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);
    
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <p style="font-size: 1.25rem; color: var(--gray-600);">
                    Nenhum produto encontrado nesta categoria.
                </p>
            </div>
        `;
        return;
    }
    
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card ${product.available ? '' : 'unavailable'}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" 
                     onerror="this.src='img/placeholder-acai.jpg'">
                ${product.featured ? '<span class="product-badge">Destaque</span>' : ''}
            </div>
            <div class="product-content">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">R$ ${product.price.toFixed(2).replace('.', ',')}</span>
                    ${product.available 
                        ? `<div class="product-actions">
                            <div class="quantity-selector">
                                <button class="qty-btn" onclick="changeQuantity(${product.id}, -1)">-</button>
                                <input type="number" id="qty-${product.id}" class="qty-input" value="1" min="1" max="3" readonly>
                                <button class="qty-btn" onclick="changeQuantity(${product.id}, 1)">+</button>
                            </div>
                            <button class="btn-add-cart" data-product-id="${product.id}">
                                <i class="fas fa-shopping-cart"></i>
                            </button>
                          </div>`
                        : '<span style="color: var(--gray-500);">Indisponível</span>'
                    }
                </div>
            </div>
        </div>
    `).join('');
    
    // Event listeners para botões de adicionar ao carrinho
    document.querySelectorAll('.btn-add-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(e.currentTarget.dataset.productId);
            const qtyInput = document.getElementById(`qty-${productId}`);
            const quantity = qtyInput ? parseInt(qtyInput.value) : 1;
            addToCart(productId, quantity);
        });
    });
}

function filterProducts(category) {
    appState.currentFilter = category;
    loadProducts(category);
    
    // Atualizar tabs
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.classList.remove('active');
        if (tab.dataset.filter === category) {
            tab.classList.add('active');
        }
    });
}

function scrollToProducts() {
    const productsSection = document.getElementById('products');
    if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
    // Menu toggle (mobile)
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.querySelector('.nav');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            appState.isMenuOpen = !appState.isMenuOpen;
            nav.classList.toggle('active');
        });
    }
    
    // Cart toggle
    const cartBtn = document.getElementById('cartBtn');
    const closeCart = document.getElementById('closeCart');
    const overlay = document.getElementById('overlay');
    
    if (cartBtn) {
        cartBtn.addEventListener('click', openCart);
    }
    
    if (closeCart) {
        closeCart.addEventListener('click', closeCartSidebar);
    }
    
    if (overlay) {
        overlay.addEventListener('click', closeCartSidebar);
    }
    
    // Filter tabs
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const filter = tab.dataset.filter;
            filterProducts(filter);
        });
    });
    
    // Smooth scroll para links de navegação
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                
                // Fechar menu mobile se estiver aberto
                if (appState.isMenuOpen) {
                    nav.classList.remove('active');
                    appState.isMenuOpen = false;
                }
            }
        });
    });
    
    // Atualizar link ativo na navegação ao rolar
    window.addEventListener('scroll', updateActiveNavLink);
    
    // Checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', openCheckoutModal);
    }
    
    // Checkout modal buttons
    const closeCheckoutModal = document.getElementById('closeCheckoutModal');
    if (closeCheckoutModal) {
        closeCheckoutModal.addEventListener('click', closeCheckoutModalFn);
    }
    
    const btnNextToPayment = document.getElementById('btnNextToPayment');
    if (btnNextToPayment) {
        btnNextToPayment.addEventListener('click', goToPaymentMethod);
    }
    
    const btnPaymentCash = document.getElementById('btnPaymentCash');
    if (btnPaymentCash) {
        btnPaymentCash.addEventListener('click', () => handlePaymentSelection('cash'));
    }
    
    const btnPaymentPix = document.getElementById('btnPaymentPix');
    if (btnPaymentPix) {
        btnPaymentPix.addEventListener('click', () => handlePaymentSelection('pix'));
    }
    
    const btnPixConfirm = document.getElementById('btnPixConfirm');
    if (btnPixConfirm) {
        btnPixConfirm.addEventListener('click', sendPixWhatsApp);
    }
    
    const btnBackToPayment = document.getElementById('btnBackToPayment');
    if (btnBackToPayment) {
        btnBackToPayment.addEventListener('click', backToPaymentMethod);
    }
    
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// ===== FUNÇÕES DO CARRINHO =====
function openCart() {
    appState.isCartOpen = true;
    document.getElementById('cartSidebar').classList.add('active');
    document.getElementById('overlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCartSidebar() {
    appState.isCartOpen = false;
    document.getElementById('cartSidebar').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
    document.body.style.overflow = '';
}

function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = appState.cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
        if (existingItem.quantity > 3) existingItem.quantity = 3;
    } else {
        appState.cart.push({
            ...product,
            quantity: Math.min(quantity, 3)
        });
    }
    
    saveCartToStorage();
    updateCartUI();
    showNotification('Produto adicionado ao carrinho!');
    
    // Reset quantity selector
    const qtyInput = document.getElementById(`qty-${productId}`);
    if (qtyInput) qtyInput.value = 1;
}

function removeFromCart(productId) {
    appState.cart = appState.cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartUI();
}

function updateCartQuantity(productId, delta) {
    const item = appState.cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += delta;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else if (item.quantity > 3) {
        item.quantity = 3;
        showNotification('Quantidade máxima por produto: 3', 'info');
    } else {
        saveCartToStorage();
        updateCartUI();
    }
}

function updateCartUI() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.querySelector('.cart-count');
    const totalPrice = document.querySelector('.total-price');
    
    // Atualizar contador
    const totalItems = appState.cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) {
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'block' : 'none';
    }
    
    // Atualizar total
    const total = appState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (totalPrice) {
        totalPrice.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
    }
    
    // Atualizar itens
    if (!cartItems) return;
    
    if (appState.cart.length === 0) {
        cartItems.innerHTML = `
            <div style="text-align: center; padding: 3rem 1rem; color: var(--gray-500);">
                <i class="fas fa-shopping-cart" style="font-size: 4rem; margin-bottom: 1rem; opacity: 0.3;"></i>
                <p style="font-size: 1.125rem;">Seu carrinho está vazio</p>
                <p style="font-size: 0.9rem; margin-top: 0.5rem;">Adicione produtos para começar</p>
            </div>
        `;
        return;
    }
    
    cartItems.innerHTML = appState.cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image" 
                 onerror="this.src='img/placeholder-acai.jpg'">
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">R$ ${item.price.toFixed(2).replace('.', ',')}</div>
                <div class="cart-item-quantity">
                    <button onclick="updateCartQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateCartQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <button onclick="removeFromCart(${item.id})" style="background: none; border: none; color: var(--gray-500); cursor: pointer; font-size: 1.25rem;">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
}

function saveCartToStorage() {
    localStorage.setItem('acaiTropicalCart', JSON.stringify(appState.cart));
}

function loadCartFromStorage() {
    const saved = localStorage.getItem('acaiTropicalCart');
    if (saved) {
        try {
            appState.cart = JSON.parse(saved);
        } catch (e) {
            console.error('Erro ao carregar carrinho:', e);
            appState.cart = [];
        }
    }
}

// Função para mudar quantidade no card do produto
function changeQuantity(productId, delta) {
    const qtyInput = document.getElementById(`qty-${productId}`);
    if (!qtyInput) return;
    
    let currentValue = parseInt(qtyInput.value);
    let newValue = currentValue + delta;
    
    if (newValue < 1) newValue = 1;
    if (newValue > 3) {
        newValue = 3;
        showNotification('Quantidade máxima: 3 unidades por item', 'info');
    }
    
    qtyInput.value = newValue;
}

// ===== CHECKOUT MODAL =====
function openCheckoutModal() {
    if (appState.cart.length === 0) {
        showNotification('Seu carrinho está vazio!', 'error');
        return;
    }
    
    const modal = document.getElementById('checkoutModal');
    const overlay = document.getElementById('overlay');
    
    // Reset modal
    document.getElementById('stepCustomerName').style.display = 'block';
    document.getElementById('stepPaymentMethod').style.display = 'none';
    document.getElementById('stepPixPayment').style.display = 'none';
    document.getElementById('customerName').value = appState.customerName || '';
    
    modal.style.display = 'flex';
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCheckoutModalFn() {
    const modal = document.getElementById('checkoutModal');
    const overlay = document.getElementById('overlay');
    
    modal.style.display = 'none';
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

function goToPaymentMethod() {
    const nameInput = document.getElementById('customerName');
    const name = nameInput.value.trim();
    
    if (!name) {
        showNotification('Por favor, informe seu nome', 'error');
        nameInput.focus();
        return;
    }
    
    appState.customerName = name;
    
    document.getElementById('stepCustomerName').style.display = 'none';
    document.getElementById('stepPaymentMethod').style.display = 'block';
}

function handlePaymentSelection(method) {
    appState.paymentMethod = method;
    
    if (method === 'cash') {
        sendCashWhatsApp();
    } else if (method === 'pix') {
        showPixPayment();
    }
}

function sendCashWhatsApp() {
    const total = appState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const items = appState.cart.map(item => 
        `${item.quantity}x ${item.name} - R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}`
    ).join('%0A');
    
    const message = `🛒 *Novo Pedido - Açaí Tropical*%0A%0A` +
                   `👤 *Cliente:* ${appState.customerName}%0A%0A` +
                   `📋 *Pedido:*%0A${items}%0A%0A` +
                   `💰 *Valor Total:* R$ ${total.toFixed(2).replace('.', ',')}%0A%0A` +
                   `💵 *Forma de Pagamento:* Dinheiro`;
    
    const phone = '5511987654321'; // Alterar para número real
    const whatsappUrl = `https://wa.me/${phone}?text=${message}`;
    
    window.open(whatsappUrl, '_blank');
    
    // Limpar carrinho e fechar modal
    appState.cart = [];
    saveCartToStorage();
    updateCartUI();
    closeCheckoutModalFn();
    closeCartSidebar();
    
    showNotification('Redirecionando para o WhatsApp...');
}

function showPixPayment() {
    document.getElementById('stepPaymentMethod').style.display = 'none';
    document.getElementById('stepPixPayment').style.display = 'block';
    
    const total = appState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('pixAmount').textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
    
    // Gerar QR Code Pix
    generatePixQRCode(total);
    
    // Mostrar instruções por 5 segundos
    const btnConfirm = document.getElementById('btnPixConfirm');
    const instructions = document.getElementById('pixInstructions');
    
    btnConfirm.disabled = true;
    instructions.style.display = 'block';
    
    setTimeout(() => {
        btnConfirm.disabled = false;
        instructions.style.opacity = '0.7';
    }, 5000);
}

function generatePixQRCode(amount) {
    const qrcodeContainer = document.getElementById('qrcodeDisplay');
    qrcodeContainer.innerHTML = ''; // Limpar QR Code anterior
    
    // Chave Pix
    const pixKey = '08437526299';
    
    // Gerar payload Pix simplificado (para produção, usar biblioteca oficial)
    const pixPayload = `00020126360014BR.GOV.BCB.PIX0114${pixKey}52040000530398654${amount.toFixed(2)}5802BR5925ACAI TROPICAL LTDA6009SAO PAULO62070503***6304`;
    
    // Gerar QR Code
    QRCode.toCanvas(pixPayload, {
        width: 250,
        margin: 2,
        color: {
            dark: '#7B2CBF',
            light: '#FFFFFF'
        }
    }, (error, canvas) => {
        if (error) {
            console.error('Erro ao gerar QR Code:', error);
            qrcodeContainer.innerHTML = '<p style="color: var(--secondary-color);">Erro ao gerar QR Code</p>';
            return;
        }
        qrcodeContainer.appendChild(canvas);
    });
}

function sendPixWhatsApp() {
    const total = appState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const items = appState.cart.map(item => 
        `${item.quantity}x ${item.name} - R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}`
    ).join('%0A');
    
    const message = `🛒 *Novo Pedido - Açaí Tropical*%0A%0A` +
                   `👤 *Cliente:* ${appState.customerName}%0A%0A` +
                   `📋 *Pedido:*%0A${items}%0A%0A` +
                   `💰 *Valor Total:* R$ ${total.toFixed(2).replace('.', ',')}%0A%0A` +
                   `💳 *Forma de Pagamento:* Pix%0A` +
                   `📸 *Comprovante em anexo*`;
    
    const phone = '5511987654321'; // Alterar para número real
    const whatsappUrl = `https://wa.me/${phone}?text=${message}`;
    
    window.open(whatsappUrl, '_blank');
    
    // Limpar carrinho e fechar modal
    appState.cart = [];
    saveCartToStorage();
    updateCartUI();
    closeCheckoutModalFn();
    closeCartSidebar();
    
    showNotification('Redirecionando para o WhatsApp...');
}

function backToPaymentMethod() {
    document.getElementById('stepPixPayment').style.display = 'none';
    document.getElementById('stepPaymentMethod').style.display = 'block';
}

// ===== NOTIFICAÇÕES =====
function showNotification(message, type = 'success') {
    // Remover notificações anteriores
    const oldNotifications = document.querySelectorAll('.notification');
    oldNotifications.forEach(n => n.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    const bgColor = type === 'success' ? 'var(--accent-color)' : 
                    type === 'error' ? 'var(--secondary-color)' : 
                    'var(--primary-color)';
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: var(--shadow-xl);
        z-index: 9999;
        animation: slideInRight 0.3s ease;
        max-width: 90%;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Adicionar estilos de animação
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== FORMULÁRIO DE CONTATO =====
function handleContactSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    
    console.log('Formulário enviado:', data);
    
    showNotification('Mensagem enviada com sucesso! Entraremos em contato em breve.');
    e.target.reset();
}

// ===== SEARCH (placeholder para funcionalidade futura) =====
const searchBtn = document.getElementById('searchBtn');
if (searchBtn) {
    searchBtn.addEventListener('click', () => {
        showNotification('Função de busca em desenvolvimento!', 'info');
    });
}

// Expor funções globalmente para uso inline
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateCartQuantity = updateCartQuantity;
window.changeQuantity = changeQuantity;
