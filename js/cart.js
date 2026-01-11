// ==========================================
// AÇAÍ TROPICAL - GERENCIAMENTO DE CARRINHO
// ==========================================

class CartManager {
    constructor() {
        this.items = [];
        this.loadFromStorage();
    }
    
    // Adicionar item ao carrinho
    addItem(product, quantity = 1) {
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({
                ...product,
                quantity: quantity
            });
        }
        
        this.saveToStorage();
        this.notifyChange();
        return true;
    }
    
    // Remover item do carrinho
    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveToStorage();
        this.notifyChange();
    }
    
    // Atualizar quantidade
    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        
        if (item) {
            if (quantity <= 0) {
                this.removeItem(productId);
            } else {
                item.quantity = quantity;
                this.saveToStorage();
                this.notifyChange();
            }
        }
    }
    
    // Limpar carrinho
    clear() {
        this.items = [];
        this.saveToStorage();
        this.notifyChange();
    }
    
    // Obter total de itens
    getTotalItems() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }
    
    // Obter valor total
    getTotalPrice() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }
    
    // Obter itens
    getItems() {
        return this.items;
    }
    
    // Salvar no localStorage
    saveToStorage() {
        try {
            localStorage.setItem('acaiTropicalCart', JSON.stringify(this.items));
        } catch (e) {
            console.error('Erro ao salvar carrinho:', e);
        }
    }
    
    // Carregar do localStorage
    loadFromStorage() {
        try {
            const saved = localStorage.getItem('acaiTropicalCart');
            if (saved) {
                this.items = JSON.parse(saved);
            }
        } catch (e) {
            console.error('Erro ao carregar carrinho:', e);
            this.items = [];
        }
    }
    
    // Notificar mudanças (para atualizar UI)
    notifyChange() {
        const event = new CustomEvent('cartChanged', {
            detail: {
                items: this.items,
                totalItems: this.getTotalItems(),
                totalPrice: this.getTotalPrice()
            }
        });
        window.dispatchEvent(event);
    }
}

// Criar instância global do gerenciador de carrinho
const cart = new CartManager();

// Exportar para uso em outros scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CartManager;
}
