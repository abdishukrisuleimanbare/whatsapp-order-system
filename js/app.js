
/* =====================================
   WHATSAPP ORDER SYSTEM
   LESSON 2: PRODUCTS AND SHOPPING CART
===================================== */


/* =====================================
   1. PRODUCT DATABASE
===================================== */

const products = [
    {
        id: 1,
        name: "Body Lotion",
        price: 850,
        category: "Beauty",
        description: "Moisturizing body lotion for everyday skincare.",
        image: "images/lotion.jpg"
    },
    {
        id: 2,
        name: "Premium Coffee",
        price: 650,
        category: "Food",
        description: "Quality coffee for a refreshing experience.",
        image: "images/coffee.jpg"
    },
    {
        id: 3,
        name: "Headphones",
        price: 1500,
        category: "Electronics",
        description: "Enjoy clear sound and comfortable listening.",
        image: "images/headphones.jpg"
    }
];


/* =====================================
   2. SHOPPING CART
===================================== */

// Stores products selected by customers.
function loadCart() {
    try {
        const savedCart = JSON.parse(
            localStorage.getItem("whatsappStoreCart")
        );

        if (!Array.isArray(savedCart)) {
            return [];
        }

        return savedCart.map(savedItem => {
            const product = products.find(
                item => item.id === Number(savedItem.id)
            );

            const quantity = Number(savedItem.quantity);

            if (!product || !Number.isInteger(quantity) || quantity < 1) {
                return null;
            }

            return {
                ...product,
                quantity: quantity
            };
        }).filter(item => item !== null);

    } catch (error) {
        console.error("Could not load saved cart:", error);
        return [];
    }
}

let cart = loadCart();


/* =====================================
   3. GET HTML ELEMENTS
===================================== */

const productGrid = document.getElementById("product-grid");

const cartItems = document.getElementById("cart-items");

const cartCount = document.getElementById("cart-count");

const cartTotal = document.getElementById("cart-total");

const productSearch = document.getElementById("product-search");


/* =====================================
   4. FORMAT CURRENCY
===================================== */

function formatPrice(amount) {

    return "KSh " + amount.toLocaleString("en-KE");

}
function saveCart() {
    localStorage.setItem(
        "whatsappStoreCart",
        JSON.stringify(cart)
    );
}

/* =====================================
   5. DISPLAY PRODUCTS
===================================== */

function displayProducts(productList = products) {

    productGrid.innerHTML = "";

    if (productList.length === 0) {
        productGrid.innerHTML =
            "<p class='empty-products'>No products found.</p>";
        return;
    }

    productList.forEach(product => {

        const productCard = document.createElement("article");

        productCard.className = "product-card";

        productCard.innerHTML = `
            <div class="product-image">
                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >
            </div>

            <div class="product-info">

                <span class="category">
                    ${product.category}
                </span>

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <div class="product-bottom">

                    <strong>
                        ${formatPrice(product.price)}
                    </strong>

                    <button
                        class="add-button"
                        data-action="add"
                        data-id="${product.id}">
                        + Add to Cart
                    </button>

                </div>

            </div>
        `;

        productGrid.appendChild(productCard);

    });
}


/* =====================================
   6. ADD PRODUCT TO CART
===================================== */

function addToCart(productId) {

    const product = products.find(
        item => item.id === productId
    );

    if (!product) return;

    const existingItem = cart.find(
        item => item.id === productId
    );

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    updateCart();

}


/* =====================================
   7. INCREASE QUANTITY
===================================== */

function increaseQuantity(productId) {

    const item = cart.find(
        product => product.id === productId
    );

    if (item) {

        item.quantity++;

    }

    updateCart();

}


/* =====================================
   8. DECREASE QUANTITY
===================================== */

function decreaseQuantity(productId) {

    const item = cart.find(
        product => product.id === productId
    );

    if (!item) return;

    item.quantity--;

    if (item.quantity <= 0) {

        removeFromCart(productId);

        return;

    }

    updateCart();

}


/* =====================================
   9. REMOVE PRODUCT
===================================== */

function removeFromCart(productId) {

    cart = cart.filter(
        item => item.id !== productId
    );

    updateCart();

}


/* =====================================
   10. UPDATE SHOPPING CART
===================================== */

function updateCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Your shopping cart is currently empty.
            </p>
        `;

    }

    let total = 0;

    let totalItems = 0;

    cart.forEach(item => {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        totalItems += item.quantity;

        const cartCard = document.createElement("div");

        cartCard.className = "cart-item";

        cartCard.innerHTML = `

            <div class="cart-item-info">

                <h3>${item.name}</h3>

                <p>${formatPrice(item.price)}</p>

            </div>

            <div class="quantity-controls">

                <button
                    data-action="decrease"
                    data-id="${item.id}"
                    aria-label="Decrease ${item.name} quantity">
                    −
                </button>

                <span>${item.quantity}</span>

                <button
                    data-action="increase"
                    data-id="${item.id}"
                    aria-label="Increase ${item.name} quantity">
                    +
                </button>

            </div>

            <div class="cart-item-total">
                ${formatPrice(itemTotal)}
            </div>

            <button
                class="remove-button"
                data-action="remove"
                data-id="${item.id}">
                Remove
            </button>

        `;

        cartItems.appendChild(cartCard);

    });

    cartCount.textContent = totalItems;
cartTotal.textContent = formatPrice(total);

// Save the latest cart in browser Local Storage
saveCart();
}


/* =====================================
   11. PRODUCT BUTTON EVENTS
===================================== */

productGrid.addEventListener("click", function(event) {

    const button = event.target.closest(
        'button[data-action="add"]'
    );

    if (!button) return;

    const productId = Number(button.dataset.id);

    addToCart(productId);

});


/* =====================================
   12. CART BUTTON EVENTS
===================================== */

cartItems.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const productId = Number(button.dataset.id);

    const action = button.dataset.action;

    if (action === "increase") {

        increaseQuantity(productId);

    }

    if (action === "decrease") {

        decreaseQuantity(productId);

    }

    if (action === "remove") {

        removeFromCart(productId);

    }

});


/* =====================================
   13. SEARCH PRODUCTS
===================================== */

let selectedCategory = "All";

const categoryFilters =
    document.getElementById("category-filters");

function filterProducts() {

    const searchTerm =
        productSearch.value.trim().toLowerCase();

    const filteredProducts = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    displayProducts(filteredProducts);
}

productSearch.addEventListener("input", filterProducts);

categoryFilters.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-category]");

    if (!button) return;

    selectedCategory = button.dataset.category;

    document.querySelectorAll(".category-filter").forEach(item => {
        item.classList.remove("active");
    });

    button.classList.add("active");

    filterProducts();

});


/* =====================================
   14. START APPLICATION
===================================== */

displayProducts();

updateCart();

console.log("WhatsApp Order System is running!");

console.log("Products loaded:", products.length);


/* =====================================
   LESSON 3: CHECKOUT AND WHATSAPP
===================================== */


/* =====================================
   1. BUSINESS CONFIGURATION
===================================== */

// Replace this with the real business number.
// Use country code 254, without + or leading 0.

const BUSINESS_WHATSAPP_NUMBER = "254795554992";


/* =====================================
   2. GET CHECKOUT ELEMENTS
===================================== */

const checkoutForm =
    document.getElementById("checkout-form");

const checkoutItems =
    document.getElementById("checkout-items");

const checkoutTotal =
    document.getElementById("checkout-total");


/* =====================================
   3. DISPLAY ORDER SUMMARY
===================================== */

function updateCheckoutSummary() {

    checkoutItems.innerHTML = "";

    if (cart.length === 0) {

        checkoutItems.textContent =
            "Your order is currently empty.";

    }

    let total = 0;

    cart.forEach(item => {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        const summaryItem = document.createElement("div");

        summaryItem.className = "checkout-summary-item";

        const productName = document.createElement("span");

        productName.textContent =
            `${item.name} × ${item.quantity}`;

        const productPrice = document.createElement("strong");

        productPrice.textContent =
            formatPrice(itemTotal);

        summaryItem.appendChild(productName);

        summaryItem.appendChild(productPrice);

        checkoutItems.appendChild(summaryItem);

    });

    checkoutTotal.textContent = formatPrice(total);

}


/* =====================================
   4. VALIDATE CUSTOMER PHONE
===================================== */

function isValidKenyanPhone(phone) {

    return /^(?:0[17]\d{8}|254[17]\d{8})$/.test(phone);

}


/* =====================================
   5. FORMAT CUSTOMER PHONE
===================================== */

function formatKenyanPhone(phone) {

    if (phone.startsWith("0")) {

        return "254" + phone.slice(1);

    }

    return phone;

}


/* =====================================
   6. GENERATE WHATSAPP ORDER MESSAGE
===================================== */

function generateOrderMessage(customer) {
    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    let message = "";

    message += "🛍️ *NEW CUSTOMER ORDER*\n";
    message += "========================\n\n";

    message += "*CUSTOMER DETAILS*\n";
    message += `Name: ${customer.name}\n`;
    message += `Phone: ${customer.phone}\n`;
    message += `Delivery Location: ${customer.location}\n\n`;

    message += "*ORDER DETAILS*\n";

    cart.forEach((item, index) => {
        const subtotal = item.price * item.quantity;

        message += `${index + 1}. ${item.name}\n`;
        message += `   Quantity: ${item.quantity}\n`;
        message += `   Unit Price: ${formatPrice(item.price)}\n`;
        message += `   Subtotal: ${formatPrice(subtotal)}\n\n`;
    });

    message += "========================\n";
    message += `*TOTAL: ${formatPrice(total)}*\n\n`;

    if (customer.notes) {
        message += "*ADDITIONAL INSTRUCTIONS*\n";
        message += `${customer.notes}\n\n`;
    }

    message += "Please confirm availability and delivery arrangements.\n";
    message += "Thank you!";

    return message;
}


/* =====================================
   7. HANDLE CUSTOMER CHECKOUT
===================================== */

checkoutForm.addEventListener("submit", function(event) {
    event.preventDefault();

    // 1. Check whether the cart contains products
    if (cart.length === 0) {
        alert("Your shopping cart is empty. Please add products first.");
        return;
    }

    // 2. Get the customer's information
    const customerName = document
        .getElementById("customer-name")
        .value.trim();

    const customerPhone = document
        .getElementById("customer-phone")
        .value.trim();

    const deliveryLocation = document
        .getElementById("delivery-location")
        .value.trim();

    const orderNotes = document
        .getElementById("order-notes")
        .value.trim();

    // 3. Validate customer details
    if (customerName.length < 2 || deliveryLocation.length < 2) {
        alert("Please enter valid customer information.");
        return;
    }

    if (!isValidKenyanPhone(customerPhone)) {
        alert("Please enter a valid Kenyan mobile number.");
        return;
    }

    // 4. Prepare customer information
    const customer = {
        name: customerName,
        phone: formatKenyanPhone(customerPhone),
        location: deliveryLocation,
        notes: orderNotes
    };

    // 5. Generate the WhatsApp order message
    const message = generateOrderMessage(customer);

    // 6. Create the WhatsApp Click-to-Chat URL
    const whatsappURL =
        `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    // 7. Open WhatsApp
    window.open(
        whatsappURL,
        "_blank",
        "noopener,noreferrer"
    );

    console.log("WhatsApp order message generated successfully.");
});

/* =====================================
   8. EXTEND CART UPDATE FUNCTION
===================================== */

// Keep the original updateCart function.
// Wrap it so the checkout summary also updates.

const originalUpdateCart = updateCart;

updateCart = function() {

    originalUpdateCart();

    updateCheckoutSummary();

};


/* =====================================
   9. INITIALIZE CHECKOUT
===================================== */

updateCheckoutSummary();

console.log("Checkout and WhatsApp integration ready!");
