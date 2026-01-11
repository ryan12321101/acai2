// Dados dos produtos da Açaiteria

const products = [
    // Açaí na Tigela
    {
        id: 1,
        name: 'Açaí Tradicional',
        category: 'acai-tigela',
        description: 'Açaí batido cremoso na tigela, acompanha granola e banana',
        price: 15.90,
        image: 'img/acai-tradicional.jpg',
        available: true,
        featured: true
    },
    {
        id: 2,
        name: 'Açaí Completo',
        category: 'acai-tigela',
        description: 'Açaí batido com granola, banana, morango, leite condensado e leite em pó',
        price: 19.90,
        image: 'img/acai-completo.jpg',
        available: true,
        featured: true
    },
    {
        id: 3,
        name: 'Açaí Premium',
        category: 'acai-tigela',
        description: 'Açaí batido com frutas variadas, granola, mel, pasta de amendoim e castanhas',
        price: 24.90,
        image: 'img/acai-premium.jpg',
        available: true,
        featured: true
    },
    {
        id: 4,
        name: 'Açaí Fitness',
        category: 'acai-tigela',
        description: 'Açaí natural sem açúcar com frutas vermelhas, granola sem açúcar e whey protein',
        price: 22.90,
        image: 'img/acai-fitness.jpg',
        available: true,
        featured: false
    },
    
    // Açaí no Copo
    {
        id: 5,
        name: 'Açaí Copo 300ml',
        category: 'acai-copo',
        description: 'Açaí batido cremoso no copo com granola',
        price: 8.90,
        image: 'img/acai-copo-pequeno.jpg',
        available: true,
        featured: false
    },
    {
        id: 6,
        name: 'Açaí Copo 500ml',
        category: 'acai-copo',
        description: 'Açaí batido cremoso no copo com granola e frutas',
        price: 12.90,
        image: 'img/acai-copo-medio.jpg',
        available: true,
        featured: false
    },
    {
        id: 7,
        name: 'Açaí Copo 700ml',
        category: 'acai-copo',
        description: 'Açaí batido cremoso no copo grande com todos os acompanhamentos',
        price: 16.90,
        image: 'img/acai-copo-grande.jpg',
        available: true,
        featured: false
    },
    
    // Sorvetes
    {
        id: 8,
        name: 'Sorvete de Morango',
        category: 'sorvetes',
        description: 'Sorvete cremoso de morango natural com pedaços da fruta',
        price: 10.90,
        image: 'img/sorvete-morango.jpg',
        available: true,
        featured: true
    },
    {
        id: 9,
        name: 'Sorvete de Chocolate',
        category: 'sorvetes',
        description: 'Sorvete cremoso de chocolate belga',
        price: 10.90,
        image: 'img/sorvete-chocolate.jpg',
        available: true,
        featured: false
    },
    {
        id: 10,
        name: 'Sorvete de Creme',
        category: 'sorvetes',
        description: 'Sorvete cremoso tradicional de creme',
        price: 9.90,
        image: 'img/sorvete-creme.jpg',
        available: true,
        featured: false
    },
    {
        id: 11,
        name: 'Sorvete de Frutas Vermelhas',
        category: 'sorvetes',
        description: 'Mix de frutas vermelhas em sorvete cremoso',
        price: 12.90,
        image: 'img/sorvete-frutas-vermelhas.jpg',
        available: true,
        featured: true
    },
    
    // Milk-shakes
    {
        id: 12,
        name: 'Milk-shake de Morango',
        category: 'milkshakes',
        description: 'Milk-shake cremoso com morangos frescos e chantilly',
        price: 13.90,
        image: 'img/milkshake-morango.jpg',
        available: true,
        featured: true
    },
    {
        id: 13,
        name: 'Milk-shake de Chocolate',
        category: 'milkshakes',
        description: 'Milk-shake de chocolate com sorvete e cobertura',
        price: 13.90,
        image: 'img/milkshake-chocolate.jpg',
        available: true,
        featured: false
    },
    {
        id: 14,
        name: 'Milk-shake de Ovomaltine',
        category: 'milkshakes',
        description: 'Milk-shake especial com Ovomaltine e creme',
        price: 15.90,
        image: 'img/milkshake-ovomaltine.jpg',
        available: true,
        featured: true
    },
    {
        id: 15,
        name: 'Milk-shake de Açaí',
        category: 'milkshakes',
        description: 'Milk-shake exclusivo com açaí batido e creme',
        price: 16.90,
        image: 'img/milkshake-acai.jpg',
        available: true,
        featured: false
    }
];

// Categorias
const categories = [
    { id: 'acai-tigela', name: 'Açaí na Tigela', icon: '🍨' },
    { id: 'acai-copo', name: 'Açaí no Copo', icon: '🥤' },
    { id: 'sorvetes', name: 'Sorvetes', icon: '🍦' },
    { id: 'milkshakes', name: 'Milk-shakes', icon: '🥛' }
];

// Acompanhamentos extras
const extras = [
    { id: 'granola', name: 'Granola', price: 2.00 },
    { id: 'leite-po', name: 'Leite em Pó', price: 2.00 },
    { id: 'leite-condensado', name: 'Leite Condensado', price: 2.50 },
    { id: 'morango', name: 'Morango', price: 3.00 },
    { id: 'banana', name: 'Banana', price: 1.50 },
    { id: 'kiwi', name: 'Kiwi', price: 3.50 },
    { id: 'manga', name: 'Manga', price: 3.00 },
    { id: 'paçoca', name: 'Paçoca', price: 2.50 },
    { id: 'confete', name: 'Confete', price: 2.00 },
    { id: 'kit-kat', name: 'Kit Kat', price: 3.50 },
    { id: 'oreo', name: 'Oreo', price: 3.50 },
    { id: 'mel', name: 'Mel', price: 2.50 },
    { id: 'pasta-amendoim', name: 'Pasta de Amendoim', price: 3.00 },
    { id: 'nutella', name: 'Nutella', price: 4.00 },
    { id: 'castanhas', name: 'Mix de Castanhas', price: 4.00 }
];

// Exportar dados
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { products, categories, extras };
}
