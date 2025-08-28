function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  // Save cart to localStorage (optional)
  localStorage.setItem('lastOrder', JSON.stringify(cart));

  // Clear cart
  cart.length = 0;
  renderCart();

  // Redirect to thank-you page
  window.location.href = 'order-confirmation.html';
}