/* G.S.H Sports storefront
 * Static catalogue prototype. No server-side order storage or stock reservation.
 */

"use strict";

const BUSINESS_WHATSAPP_NUMBER = "254795554992"; // Temporary; replace when the shop confirms its permanent number.
const CART_STORAGE_KEY = "gshSportsCart";
const products = []; // Intentionally empty until the owner supplies real catalogue data.
const categories = [
  "Football Boots", "Football Jerseys", "Footballs", "Sportswear",
  "Goalkeeper Equipment", "Training Equipment", "Sports Accessories"
];

const elements = {
  productGrid: document.getElementById("product-grid"),
  cartItems: document.getElementById("cart-items"),
  cartCount: document.getElementById("cart-count"),
  cartTotal: document.getElementById("cart-total"),
  search: document.getElementById("product-search"),
  categoryFilters: document.getElementById("category-filters"),
  checkoutForm: document.getElementById("checkout-form"),
  checkoutItems: document.getElementById("checkout-items"),
  checkoutTotal: document.getElementById("checkout-total"),
  whatsappButton: document.getElementById("whatsapp-order-button")
};

function formatPrice(amount) {
  return "KSh " + Number(amount).toLocaleString("en-KE");
}

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY));
    if (!Array.isArray(saved)) return [];
    return saved.map(entry => {
      const product = products.find(item => item.id === Number(entry.id));
      const quantity = Number(entry.quantity);
      return product && Number.isSafeInteger(quantity) && quantity > 0
        ? { id: product.id, quantity }
        : null;
    }).filter(Boolean);
  } catch (error) {
    console.warn("Saved cart could not be read; starting with an empty cart.", error);
    return [];
  }
}

let cart = loadCart();
let selectedCategory = "All";

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    console.warn("Cart could not be saved in this browser.", error);
  }
}

function renderProducts() {
  elements.productGrid.replaceChildren();
  const empty = document.createElement("p");
  empty.className = "empty-products";
  empty.textContent = products.length
    ? "No products match your search."
    : "Our product catalogue is coming soon. Please check back later.";
  elements.productGrid.appendChild(empty);
  elements.whatsappButton.disabled = products.length === 0 || cart.length === 0;
}

function getCartLines() {
  return cart.map(line => {
    const product = products.find(item => item.id === line.id);
    return product ? { ...product, quantity: line.quantity } : null;
  }).filter(Boolean);
}

function renderCart() {
  const lines = getCartLines();
  elements.cartItems.replaceChildren();
  if (!lines.length) {
    const empty = document.createElement("p");
    empty.className = "empty-cart";
    empty.textContent = "Your shopping cart is currently empty.";
    elements.cartItems.appendChild(empty);
  }

  let total = 0;
  let count = 0;
  for (const item of lines) {
    const subtotal = item.price * item.quantity;
    total += subtotal;
    count += item.quantity;
    const row = document.createElement("div");
    row.className = "cart-item";
    const description = document.createElement("div");
    description.className = "cart-item-info";
    const name = document.createElement("h3");
    name.textContent = item.name;
    const price = document.createElement("p");
    price.textContent = formatPrice(item.price);
    description.append(name, price);
    const quantity = document.createElement("span");
    quantity.textContent = "Quantity: " + item.quantity;
    const subtotalText = document.createElement("strong");
    subtotalText.className = "cart-item-total";
    subtotalText.textContent = formatPrice(subtotal);
    row.append(description, quantity, subtotalText);
    elements.cartItems.appendChild(row);
  }
  elements.cartCount.textContent = String(count);
  elements.cartTotal.textContent = formatPrice(total);
  elements.checkoutTotal.textContent = formatPrice(total);
  elements.checkoutItems.textContent = lines.length
    ? lines.map(item => item.name + " × " + item.quantity).join(", ")
    : "Your order is currently empty.";
  elements.whatsappButton.disabled = lines.length === 0;
  saveCart();
}

function isValidKenyanPhone(phone) {
  return /^(?:0[17]\d{8}|254[17]\d{8})$/.test(phone);
}

function normalizeKenyanPhone(phone) {
  return phone.startsWith("0") ? "254" + phone.slice(1) : phone;
}

function generateOrderMessage(customer, lines) {
  const total = lines.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const message = [
    "*G.S.H SPORTS — ORDER ENQUIRY*",
    "",
    "*CUSTOMER DETAILS*",
    "Name: " + customer.name,
    "Phone: " + customer.phone,
    "",
    "*ORDER DETAILS*",
    ...lines.map((item, index) =>
      (index + 1) + ". " + item.name +
      " | Qty: " + item.quantity +
      " | Unit: " + formatPrice(item.price) +
      " | Subtotal: " + formatPrice(item.price * item.quantity)
    ),
    "",
    "*TOTAL: " + formatPrice(total) + "*",
    "",
    "Fulfilment: Collection at the G.S.H Sports shop in Garissa.",
    "Payment: Cash or M-Pesa at the shop. Full payment is required before goods are released.",
    customer.notes ? "Customer notes: " + customer.notes : "",
    "",
    "Please confirm the order details and collection arrangements. This message is an enquiry; it does not confirm stock, reserve items, or record a completed order."
  ].filter(Boolean);
  return message.join("\n");
}

elements.checkoutForm.addEventListener("submit", event => {
  event.preventDefault();
  const lines = getCartLines();
  if (!lines.length) {
    alert("The catalogue is currently empty. Orders cannot be submitted yet.");
    return;
  }
  const name = document.getElementById("customer-name").value.trim();
  const phone = document.getElementById("customer-phone").value.trim();
  const notes = document.getElementById("order-notes").value.trim();
  if (name.length < 2 || !isValidKenyanPhone(phone)) {
    alert("Please enter a valid name and Kenyan mobile number.");
    return;
  }
  if (!/^254[17]\d{8}$/.test(BUSINESS_WHATSAPP_NUMBER)) {
    alert("The shop WhatsApp number is not configured correctly.");
    return;
  }
  const message = generateOrderMessage({
    name,
    phone: normalizeKenyanPhone(phone),
    notes
  }, lines);
  const url = "https://wa.me/" + BUSINESS_WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
  window.open(url, "_blank", "noopener,noreferrer");
});

elements.search.addEventListener("input", renderProducts);
elements.categoryFilters.addEventListener("click", event => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  selectedCategory = button.dataset.category;
  elements.categoryFilters.querySelectorAll("button[data-category]").forEach(item => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  renderProducts();
});

renderProducts();
renderCart();
console.info("G.S.H Sports storefront initialized. Catalogue entries:", products.length);
