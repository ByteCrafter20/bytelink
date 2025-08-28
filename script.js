const menuItems = [
  {
    id: 1,
    name: "Beef Burger",
    description: "Juicy beef patty with cheese, lettuce, and tomato.",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1606756792951-27f769c8e81e"
  },
  {
    id: 2,
    name: "Chicken Alfredo",
    description: "Creamy pasta with grilled chicken breast.",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1589923188900-94d4b1e3381b"
  },
  {
    id: 3,
    name: "Vegetable Pizza",
    description: "Topped with fresh vegetables and cheese.",
    price: 229.99,
    image: "https://images.unsplash.com/photo-1601925260703-763733a1a4d7"
  },
  {
    id: 4,
    name: "Fruit Salad",
    description: "Refreshing mix of seasonal fruits.",
    price: 99.99,
    image: "https://images.unsplash.com/photo-1604917869286-c0f6fa17c4f5"
  }
];

const cart = [];

function renderMenu() {
  const container = document.querySelector('.menu-items');
  menuItems.forEach(item => {
    const div = document.createElement('div');
    div.classList.add('menu-item');
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p>${item.description}</p>
      <p class="price">₱${item.price.toFixed(2)}</p>
      <button class="btn" onclick="addToCart(${item.id})">Add to Cart</button>
    `;
    container.appendChild(div);
  });
}

function addToCart(itemId) {
  const item = menuItems.find(i => i.id === itemId);
  const existing = cart.find(i => i.id === itemId);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...item, quantity: 1 });
  }
  renderCart();
}

function renderCart() {
  const cartContainer = document.querySelector('.cart-items');
  const totalDisplay = document.getElementById('cart-total');
  cartContainer.innerHTML = '';
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;
    const div = document.createElement('div');
    div.classList.add('cart-item');
    div.innerHTML = `
      <span>${item.name} x${item.quantity}</span>
      <span>₱${(item.price * item.quantity).toFixed(2)}</span>
    `;
    cartContainer.appendChild(div);
  });

  totalDisplay.textContent = total.toFixed(2);
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  // Optional: Save cart to localStorage
  localStorage.setItem('lastOrder', JSON.stringify(cart));

  // Clear cart
  cart.length = 0;
  renderCart();

  // Redirect to confirmation page
  window.location.href = 'orderconfirmation.html';
}

document.addEventListener('DOMContentLoaded', () => {
  renderMenu();
});