import { cart, removeFromCart, updateQuantity } from '../data/cart.js';
import { products } from '../data/products.js';
import { deliveryoptions } from '../data/deliveryoptions.js';
import { formatCurrency } from './money.js';

const orderSummary = document.querySelector('.js-order-summary');
const paymentSummary = document.querySelector('.payment-summary');

renderCheckout();

function renderCheckout() {
  orderSummary.innerHTML = '';

  cart.forEach(cartItem => {
    const product = products.find(p => p.id === cartItem.productId);
    if (!product) return;

    orderSummary.innerHTML += `
      <div class="cart-item-container js-cart-item-${cartItem.productId}">
        <div class="delivery-date">
          Delivery date: ${getDeliveryDate(cartItem.deliveryOptionId)}
        </div>

        <div class="cart-item-details-grid">
          <img class="product-image" src="${product.image}">

          <div class="cart-item-details">
            <div class="product-name">
              ${product.name}
            </div>

            <div class="product-price">
              ${formatCurrency(product.priceCents)}
            </div>

            <div class="product-quantity">
              <span>
                Quantity:
                <span class="quantity-label">
                  ${cartItem.quantity}
                </span>
              </span>

              <span class="update-quantity-link link-primary js-update"
                data-product-id="${cartItem.productId}">
                Update
              </span>

              <span class="delete-quantity-link link-primary js-delete"
                data-product-id="${cartItem.productId}">
                Delete
              </span>
            </div>

            <!-- UPDATED QUANTITY (1–10 ONLY) -->
            <div class="quantity-input-container js-quantity-input-${cartItem.productId}" style="display:none">
              <select class="quantity-input">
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

              <span class="save-quantity-link link-primary js-save"
                data-product-id="${cartItem.productId}">
                Save
              </span>
            </div>
          </div>

          <div class="delivery-options">
            ${deliveryOptionsHTML(cartItem)}
          </div>
        </div>
      </div>
    `;
  });

  addEventListeners();
  renderPaymentSummary();
}

function deliveryOptionsHTML(cartItem) {
  let html = '';

  deliveryoptions.forEach(option => {
    const price =
      option.priceCents === 0
        ? 'FREE'
        : formatCurrency(option.priceCents);

    html += `
      <div class="delivery-option">
        <input type="radio"
          name="delivery-${cartItem.productId}"
          value="${option.id}"
          ${option.id === cartItem.deliveryOptionId ? 'checked' : ''}>
        <div>
          <div class="delivery-option-date">${option.deliveryDate}</div>
          <div class="delivery-option-price">${price}</div>
        </div>
      </div>
    `;
  });

  return html;
}

function addEventListeners() {

  // DELETE
  document.querySelectorAll('.js-delete').forEach(link => {
    link.addEventListener('click', () => {
      removeFromCart(link.dataset.productId);
      renderCheckout();
    });
  });

  // UPDATE
  document.querySelectorAll('.js-update').forEach(link => {
    link.addEventListener('click', () => {
      const productId = link.dataset.productId;
      document.querySelector(`.js-quantity-input-${productId}`)
        .style.display = 'inline-block';
    });
  });

  // SAVE (1–10)
  document.querySelectorAll('.js-save').forEach(link => {
    link.addEventListener('click', () => {
      const productId = link.dataset.productId;
      const select = link
        .parentElement
        .querySelector('.quantity-input');

      updateQuantity(productId, Number(select.value));
      renderCheckout();
    });
  });

  // DELIVERY OPTION CHANGE
  document.querySelectorAll('.delivery-option input').forEach(input => {
    input.addEventListener('change', () => {
      const productId = input.name.replace('delivery-', '');

      cart.forEach(item => {
        if (item.productId === productId) {
          item.deliveryOptionId = input.value;
        }
      });

      localStorage.setItem('cart', JSON.stringify(cart));
      renderCheckout();
    });
  });
}

function getDeliveryDate(deliveryId) {
  const option = deliveryoptions.find(d => d.id === deliveryId);
  return option ? option.deliveryDate : '';
}

function renderPaymentSummary() {
  let itemsCents = 0;
  let shippingCents = 0;

  cart.forEach(cartItem => {
    const product = products.find(p => p.id === cartItem.productId);
    if (!product) return;

    itemsCents += product.priceCents * cartItem.quantity;

    const delivery = deliveryoptions.find(
      d => d.id === cartItem.deliveryOptionId
    );
    if (delivery) shippingCents += delivery.priceCents;
  });

  const taxCents = Math.round(itemsCents * 0.1);
  const totalCents = itemsCents + shippingCents + taxCents;

  paymentSummary.innerHTML = `
    <div class="payment-summary-title">Order Summary</div>

    <div class="payment-summary-row">
      <div>Items:</div>
      <div>${formatCurrency(itemsCents)}</div>
    </div>

    <div class="payment-summary-row">
      <div>Shipping:</div>
      <div>${formatCurrency(shippingCents)}</div>
    </div>

    <div class="payment-summary-row">
      <div>Tax (10%):</div>
      <div>${formatCurrency(taxCents)}</div>
    </div>

    <div class="payment-summary-row total-row">
      <strong>Total:</strong>
      <strong>${formatCurrency(totalCents)}</strong>
    </div>
  `;
}
