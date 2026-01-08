// ==============================
// CART DATA (FIXED & SAFE)
// ==============================

export let cart = JSON.parse(localStorage.getItem('cart'));

// ✅ DEFAULT CART (ONLY IF localStorage EMPTY)
if (!cart) {
  cart = [
    {
      // Socks product (correct ID from products.js)
      productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      quantity: 2,
      deliveryOptionId: '2'
    },
    {
      // T-Shirt product (correct ID from products.js)
      productId: "83d4ca15-0f35-48f5-b7a3-1ea210004f2e",
      quantity: 1,
      deliveryOptionId: '2'
    }
  ];
}

// ==============================
// SAVE TO LOCAL STORAGE
// ==============================
function saveToStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// ==============================
// ADD TO CART
// ==============================
export function addToCart(productId) {
  let matchingItem;

  cart.forEach((cartItem) => {
    if (cartItem.productId === productId) {
      matchingItem = cartItem;
    }
  });

  if (matchingItem) {
    matchingItem.quantity += 1;
  } else {
    cart.push({
      productId: productId,
      quantity: 1,
      deliveryOptionId: '2'
    });
  }

  saveToStorage();
}

// ==============================
// REMOVE FROM CART
// ==============================
export function removeFromCart(productId) {
  cart = cart.filter((cartItem) => {
    return cartItem.productId !== productId;
  });

  saveToStorage();
}

// ==============================
// UPDATE QUANTITY
// ==============================
export function updateQuantity(productId, newQuantity) {
  cart.forEach((cartItem) => {
    if (cartItem.productId === productId) {
      cartItem.quantity = newQuantity;
    }
  });

  saveToStorage();
}

