
const products = [
    {
        id: 1,
        name: "Classic Watch",
        description: "A simple watch for everyday use.",
        price: 45,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
    },
    {
        id: 2,
        name: "Wireless Headphones",
        description: "Enjoy your favorite music.",
        price: 65,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
    },
    {
        id: 3,
        name: "Modern Backpack",
        description: "Carry your essentials with style.",
        price: 55,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62"
    },
    {
        id: 4,
        name: "Running Shoes",
        description: "Comfortable shoes for daily use.",
        price: 80,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
    },
    {
        id: 5,
        name: "Sunglasses",
        description: "A simple design for sunny days.",
        price: 30,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083"
    },
    {
        id: 6,
        name: "Camera",
        description: "Capture your favorite moments.",
        price: 120,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32"
    }
];

let cart = [];

const productsContainer = document.getElementById("products-container");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartButton = document.getElementById("cart-btn");

// Display products

function displayProducts() {
    productsContainer.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">

            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>

                <span class="product-price">$${product.price}</span>

                <button
                    class="add-to-cart"
                    onclick="addToCart(${product.id})"
                >
                    Add to Cart
                </button>
            </div>
        </div>
    `).join("");
}

// Add product to cart

function addToCart(productId) {
    const product = products.find(item => item.id === productId);

    cart.push(product);

    updateCart();
}

// Remove product from cart

function removeFromCart(index) {
    cart.splice(index, 1);

    updateCart();
}

// Update cart

function updateCart() {
    cartItems.innerHTML = "";

    cart.forEach((item, index) => {
        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${item.name} - $${item.price}</span>

                <button
                    class="remove-btn"
                    onclick="removeFromCart(${index})"
                >
                    Remove
                </button>
            </div>
        `;
    });

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    cartCount.textContent = cart.length;
    cartTotal.textContent = total;
}

// Scroll to cart

cartButton.addEventListener("click", () => {
    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });
});

// Start app

displayProducts();
updateCart();
