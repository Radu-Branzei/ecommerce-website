document.addEventListener("DOMContentLoaded", () => {
  if (!document.querySelector(".cart-page")) return;

  const cartContainer = document.querySelector(".cart-container");
  const continueBtn = document.querySelector(".continue-shopping");
  const clearCartBtn = document.querySelector(".clear-cart");
  const checkoutBtn = document.querySelector(".checkout-btn");

  continueBtn.addEventListener("click", () => {
    window.location.href = "/html/catalog.html";
  });

  clearCartBtn.addEventListener("click", () => {
    saveCart([]);
    renderCart();
    updateCartFooter();
  });

  checkoutBtn.addEventListener("click", () => {
    saveCart([]);
    renderCart();
    updateCartFooter();
    alert("Thank you for your purchase.");
  });

  function renderCart() {
    cartContainer.innerHTML = "";

    const cart = getCart();

    if (cart.length === 0) {
      const emptyMsg = document.createElement("div");
      emptyMsg.className = "empty-message";
      emptyMsg.textContent =
        "Your cart is empty. Use the catalog to add new items.";
      cartContainer.appendChild(emptyMsg);
      return;
    }

    const headerRow = document.createElement("div");
    headerRow.className = "cart-header-row";
    headerRow.innerHTML = `
      <div class="cart-col image-col">IMAGE</div>
      <div class="cart-col name-col">PRODUCT NAME</div>
      <div class="cart-col price-col">PRICE</div>
      <div class="cart-col quantity-col">QUANTITY</div>
      <div class="cart-col total-col">TOTAL</div>
      <div class="cart-col delete-col">DELETE</div>
    `;
    cartContainer.appendChild(headerRow);

    cart.forEach((item) => {
      const row = document.createElement("div");
      row.className = "cart-item-row";
      row.dataset.id = item.id;

      const totalPrice = item.price * item.quantity;

      console.log(item);

      row.innerHTML = `
        <div class="cart-col image-col">
          <img class="product-image" src="${item.image}" alt="${item.name}" data-id="${item.id}"/>
        </div>
        <div class="product-name cart-col name-col" data-id="${item.id}">${item.name}</div>
        <div class="cart-col price-col">$${item.price}</div>
        <div class="cart-col quantity-col">
          <button class="qty-btn decrease">-</button>
          <span class="qty">${item.quantity}</span>
          <button class="qty-btn increase">+</button>
        </div>
        <div class="cart-col total-col">$${totalPrice}</div>
        <div class="cart-col delete-col">
          <button class="delete-btn"><i class="fa-solid fa-trash"></i></button>
        </div>
      `;

      const increaseBtn = row.querySelector(".increase");
      const decreaseBtn = row.querySelector(".decrease");
      const deleteBtn = row.querySelector(".delete-btn");

      increaseBtn.addEventListener("click", () => {
        updateQuantity(item.id, item.quantity + 1);
        renderCart();
      });

      decreaseBtn.addEventListener("click", () => {
        updateQuantity(item.id, item.quantity - 1);
        renderCart();
      });

      deleteBtn.addEventListener("click", () => {
        removeFromCart(item.id);
        renderCart();
      });

      cartContainer.appendChild(row);
    });
  }

  function updateCartFooter() {
    const cart = getCart();

    const cartFooter = document.querySelector(".cart-footer-row");
    const cartWrapper = document.querySelector(".cart-content-wrapper");

    if (cart.length === 0) {
      cartFooter.style.display = "none";
      cartWrapper.style = "margin: 10rem auto";
      return;
    }
    const subtotalEl = document.querySelector(".subtotal-value");
    const discountEl = document.querySelector(".discount-row");
    const discountValueEl = document.querySelector(".discount-value");
    const totalEl = document.querySelector(".total-value");
    const shipping = 30;

    const subtotal = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    if (subtotalEl) subtotalEl.textContent = `$${subtotal}`;

    let discount = 0;
    if (subtotal >= 3000) {
      discount = subtotal * 0.3;
      if (discountEl) discountEl.style.display = "flex";
      if (discountValueEl) discountValueEl.textContent = `-$${discount}`;
    } else if (discountEl) {
      discountEl.style.display = "none";
    }

    const total = subtotal + shipping - discount;
    if (totalEl) totalEl.textContent = `$${total}`;
  }

  renderCart();

  const observer = new MutationObserver(() => updateCartFooter());
  observer.observe(cartContainer, { childList: true, subtree: true });

  updateCartFooter();
});

function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCounter();
}

function addToCart(product) {
  const cart = getCart();

  const existing = cart.find((item) => item.id === product.id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      ...product,
      quantity: 1,
    });
  }

  saveCart(cart);
}

function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter((item) => item.id !== productId);
  saveCart(cart);
}

function updateQuantity(productId, newQty) {
  const cart = getCart();
  const item = cart.find((item) => item.id === productId);

  if (!item) return;

  if (newQty <= 0) {
    removeFromCart(productId);
    return;
  }

  item.quantity = newQty;
  saveCart(cart);
}

function updateCartCounter() {
  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + item.quantity, 0);

  const cartCounter = document.querySelector(".cart-counter");

  if (cartCounter) {
    cartCounter.textContent = total;
    cartCounter.style.display = total > 0 ? "flex" : "none";
  }
}

window.updateCartCounter = updateCartCounter;
window.addToCart = addToCart;
window.getCart = getCart;
window.saveCart = saveCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
