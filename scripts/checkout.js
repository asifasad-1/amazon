import {cart, removeFromCart, updateQuantity} from '../data/cart.js';
import {products} from '../data/products.js';

let cartSummaryHTML = '';

// Define the formatCurrency function
function formatCurrency(amount) {
    return '$' + parseFloat(amount).toFixed(2);
}

cart.forEach((cartItem) => {
    const productId = cartItem.productId;

    let matchingProduct;
    products.forEach((product) => {
        if(product.id === productId){
            matchingProduct = product;
        }
    });
     
    cartSummaryHTML +=  `
<div class="cart-item-container 
js-cart-item-container-${matchingProduct.id}">
            <div class="delivery-date">
              Delivery date: Wednesday, June 15
            </div>

            <div class="cart-item-details-grid">
              <img class="product-image"
                src="${matchingProduct.image}">

              <div class="cart-item-details">
                <div class="product-name">
                  ${matchingProduct.name}
                </div>
                <div class="product-price">
                    ${formatCurrency(matchingProduct.priceCents / 100)}
                </div>
                <div class="product-quantity">
                  <span>Quantity: <span class="quantity-label">${cartItem.quantity}</span></span>
                  <select class="js-quantity-select" data-product-id="${matchingProduct.id}" style="display: none;">
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                    <option value="8">8</option>
                    <option value="9">9</option>
                    <option value="10">10</option>
                  </select>
                  <span class="update-quantity-link link-primary js-update-link" data-product-id="${matchingProduct.id}">
                    Update
                  </span>
                  <span class="delete-quantity-link link-primary js-delete-link" data-product-id="${matchingProduct.id}">
                    Delete
                  </span>
                </div>
              </div>

              <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>

                <div class="delivery-option">
                  <input type="radio" class="delivery-option-input"
                    name="delivery-option-${matchingProduct.id}">
                  <div>
                    <div class="delivery-option-date">
                      Tuesday, June 21
                    </div>
                    <div class="delivery-option-price">
                      FREE Shipping
                    </div>
                  </div>
                </div>
                <div class="delivery-option">
                  <input type="radio" checked class="delivery-option-input"
                    name="delivery-option-${matchingProduct.id}">
                  <div>
                    <div class="delivery-option-date">
                      Wednesday, June 15
                    </div>
                    <div class="delivery-option-price">
                      $4.99 - Shipping
                    </div>
                  </div>
                </div>
                <div class="delivery-option">
                  <input type="radio" class="delivery-option-input"
                    name="delivery-option-${matchingProduct.id}">
                  <div>
                    <div class="delivery-option-date">
                      Monday, June 13
                    </div>
                    <div class="delivery-option-price">
                      $9.99 - Shipping
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
`;
});

document.querySelector('.js-order-summary').innerHTML = cartSummaryHTML;

document.querySelectorAll('.js-delete-link')
.forEach((link) => {
    link.addEventListener('click', () => {
        const productId = link.dataset.productId;
        removeFromCart(productId);
        const container = document.querySelector(`.js-cart-item-container-${productId}`);
        container.remove();
    });
});

// Event listener for Update links
document.querySelectorAll('.js-update-link')
.forEach((link) => {
    link.addEventListener('click', () => {
        const productId = link.dataset.productId;
        const quantityDiv = link.closest('.product-quantity');
        const label = quantityDiv.querySelector('.quantity-label');
        const select = quantityDiv.querySelector('.js-quantity-select');
        
        // Hide label, show select
        label.style.display = 'none';
        select.style.display = 'inline';
        select.value = label.textContent; // Set current value
        
        // Handle select change
        const handleChange = () => {
            const newQuantity = parseInt(select.value);
            updateQuantity(productId, newQuantity);
            label.textContent = newQuantity;
            select.style.display = 'none';
            label.style.display = 'inline';
            select.removeEventListener('change', handleChange); // Clean up
        };
        select.addEventListener('change', handleChange);
    });
});