
// PRODOTTI
const products = [
    {id: 1, name: "Cuffie", price: 49.99, category: "tech", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"},
    {id: 2, name: "Orologio", price: 59.99, category: "accessories", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"},
    {id: 3, name: "Sneakers", price: 69.99, category: "fashion", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"},
    {id: 4, name: "Zaino", price: 39.99, category: "accessories", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"}
];

let cart = [];

const grid = document.getElementById("product-grid");
const cartItems = document.getElementById("cart-items");

// MOSTRA PRODOTTI
function displayProducts() {
    const search = document.getElementById("search").value.toLowerCase();
    const category = document.getElementById("category").value;

    grid.innerHTML = products.filter(p =>
        p.name.toLowerCase().includes(search) &&
        (category === "all" || p.category === category)
    ).map(p => `
        <div class="product">
            <img src="${p.image}" alt="${p.name}">
            <div class="product-info">
                <h3>${p.name}</h3>
                <p>${p.category}</p>
                <h4>€${p.price.toFixed(2)}</h4>
                <button onclick="addToCart(${p.id})">Aggiungi al carrello</button>
            </div>
        </div>
    `).join("");
}

// AGGIUNGI AL CARRELLO
function addToCart(id) {
    const item = cart.find(p => p.id === id);
    item ? item.quantity++ : cart.push({...products.find(p => p.id === id), quantity: 1});
    updateCart();
    document.getElementById("notification").innerText = "✓ Prodotto aggiunto!";
    document.getElementById("notification").style.display = "block";
    setTimeout(() => document.getElementById("notification").style.display = "none", 2000);
}

// AGGIORNA CARRELLO
function updateCart() {
    cartItems.innerHTML = cart.map(p => `
        <div class="cart-item">
            <div><strong>${p.name}</strong><p>€${p.price.toFixed(2)}</p></div>
            <div>
                <button onclick="changeQuantity(${p.id}, -1)">−</button>
                ${p.quantity}
                <button onclick="changeQuantity(${p.id}, 1)">+</button>
                <button onclick="removeItem(${p.id})">Rimuovi</button>
            </div>
        </div>
    `).join("") || '<p class="empty">Il carrello è vuoto.</p>';

    document.getElementById("total").innerText = "€" +
        cart.reduce((sum, p) => sum + p.price * p.quantity, 0).toFixed(2);

    document.getElementById("cart-count").innerText =
        cart.reduce((sum, p) => sum + p.quantity, 0);
}

// MODIFICA QUANTITA'
function changeQuantity(id, amount) {
    const item = cart.find(p => p.id === id);
    item.quantity += amount;
    if (item.quantity <= 0) removeItem(id);
    else updateCart();
}

// RIMUOVI PRODOTTO
function removeItem(id) {
    cart = cart.filter(p => p.id !== id);
    updateCart();
}

// RICERCA E FILTRI
document.getElementById("search").addEventListener("input", displayProducts);
document.getElementById("category").addEventListener("change", displayProducts);

// CHECKOUT DIMOSTRATIVO
document.getElementById("checkout").addEventListener("click", () => {
    alert(cart.length ? "Ordine dimostrativo completato!" : "Il carrello è vuoto!");
});

displayProducts();
updateCart();
