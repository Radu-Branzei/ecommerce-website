document.addEventListener("click", (event) => {
  const btn = event.target.closest(".add-to-cart-btn");
  if (!btn) return;

  const qty = parseInt(btn.dataset.qty) || 1;

  const product = {
    id: btn.dataset.id,
    name: btn.dataset.name,
    price: parseFloat(btn.dataset.price),
    image: btn.dataset.image || "",
  };
  for (let i = 0; i < qty; i++) {
    addToCart(product);
  }
  updateCartCounter();
});

async function openProductPage(productId) {
  const product = await getProductById(productId);
  if (!product) return;

  window.scrollTo(0, 0);

  const main = document.querySelector("main");
  main.innerHTML = "";

  const productPage = document.createElement("div");
  productPage.classList.add("product-page");

  let itemQuantity = 1;

  productPage.innerHTML = `
    <div class="product-details">
      <div class="product-image">
        <img src="${product.imageUrl}" alt="${product.name}" />
      </div>
      <div class="product-info">
        <h1 class="product-name">${product.name}</h1>
        <div class="product-rating">
          ${generateStars(product.rating)}
          <p class="rating-value">(1 Clients Review)</p>
        </div>

        <p class="price">$${product.price}</p>

        <p class="description">Crafted from durable materials, this suitcase is designed to withstand the rigors of travel while keeping your belongings safe and secure. Its lightweight construction ensures easy handling without compromising on strength.</p>
        <p class="description">With a spacious interior and smart compartments, this suitcase makes packing organized and hassle-free. Its sleek design combines style and functionality, making it the perfect travel companion for any journey.</p>

        <label for="product-size">Size</label>
        <select id="product-size">
          <option value="">Select size</option>
          <option value="S">S</option>
          <option value="M">M</option>
          <option value="L">L</option>
          <option value="XL">XL</option>
          <option value="S-L">S-L</option>
          <option value="S, M, XL">S, M, XL</option>
        </select>

        <label for="product-color">Color</label>
        <select id="product-color">
          <option value="">Select color</option>
          <option value="black">Black</option>
          <option value="blue">Blue</option>
          <option value="red">Red</option>
          <option value="green">Green</option>
          <option value="yellow">Yellow</option>
          <option value="grey">Grey</option>
          <option value="pink">Pink</option>
        </select>

        <label for="product-category">Category</label>
        <select id="product-category">
          <option value="">Select category</option>
          <option value="carry-ons">Carry-Ons</option>
          <option value="suitcases">Suitcases</option>
          <option value="luggage sets">Luggage Sets</option>
          <option value="kids' luggage">Kids' Luggage</option>
        </select>
      </div>
    </div>

    <div class="product-lower-row">
      <div class="lower-left">
        <img src="${product.imageUrl}" class="small-img" />
        <img src="${product.imageUrl}" class="small-img" />
        <img src="${product.imageUrl}" class="small-img" />
        <img src="${product.imageUrl}" class="small-img" />
      </div>
      <div class="lower-right">
        <div class="purchase-row">
          <div class="quantity-box">
            <button class="qty-btn decrease">-</button>
            <span class="qty">${itemQuantity}</span>
            <button class="qty-btn increase">+</button>
          </div>
          <button 
            class="btn btn-primary add-to-cart-btn"
            data-id="${product.id}"
            data-name="${product.name}"
            data-price="${product.price}"
            data-image="${product.imageUrl}">
            Add To Cart
          </button>
        </div>
        <div class="payment-row">
          <span>Payment:</span>
          <img src="/assets/images/product-details-images/visa.png" alt="Visa" class="payment-logo">
          <img src="/assets/images/product-details-images/amex.png" alt="Amex" class="payment-logo">
          <img src="/assets/images/product-details-images/mastercard.png" alt="Mastercard" class="payment-logo">
          <img src="/assets/images/product-details-images/paypal.png" alt="PayPal" class="payment-logo">
        </div>
      </div>
    </div>
    <div class="product-tabs">
      <div class="tabs-menu">
        <span class="tab-option active" data-tab="details">Details</span>
        <span class="tab-option" data-tab="reviews">Reviews</span>
        <span class="tab-option" data-tab="shipping">Shipping Policy</span>
      </div>

      <div class="tab-content" id="tab-content">
        <div class="details-content">
          <p>
            This suitcase is engineered with premium materials to ensure durability during all forms of travel. 
            Its scratch-resistant exterior and reinforced edges help protect your belongings.
          </p>
          <p>
            Inside, the well-organized compartments and elastic straps keep your items neatly secured. 
            Designed for comfort and practicality, it is an excellent choice for both short trips and extended journeys.
          </p>
          <p>
            With its blend of elegance and functionality, this suitcase complements any travel style while offering exceptional reliability.
          </p>
        </div>
      </div>
    </div>

    <div class="you-may-also-like">
      <div class="ymal-container">
        <h2>You May Also Like</h2>
        <div class="ymal-items"></div>
      </div>
    </div>
  `;

  fetch("/assets/data.json")
    .then((res) => res.json())
    .then((data) => {
      const matches = data.data.filter((item) =>
        item.blocks?.includes("You May Also Like")
      );

      const randomFour = matches.sort(() => Math.random() - 0.5).slice(0, 4);
      const container = document.querySelector(".ymal-items");

      randomFour.forEach((item) => {
        const card = document.createElement("div");
        card.classList.add("product-item");

        card.innerHTML = `
          ${item.salesStatus ? `<div class="sale-label">SALE</div>` : ""}
          <img src="${item.imageUrl}" alt="${item.name}">
          <h3 class="product-name" data-id="${item.id}">${item.name}</h3>
          <p class="price">$${item.price}</p>
          <button data-id="${item.id}" data-name="${item.name}" data-price="${
          item.price
        }" data-image="${
          item.imageUrl
        }" class="add-to-cart-btn">Add To Cart</button>
        `;
        container.appendChild(card);
      });
    });

  main.appendChild(productPage);

  setupTabs(product);

  const minusBtn = document.querySelector(".qty-btn.decrease");
  const plusBtn = document.querySelector(".qty-btn.increase");
  const qtyInput = document.querySelector(".qty");
  const addToCartBtn = productPage.querySelector(".add-to-cart-btn");

  minusBtn.addEventListener("click", () => {
    if (itemQuantity > 1) {
      itemQuantity = itemQuantity - 1;
      qtyInput.textContent = itemQuantity;
      addToCartBtn.dataset.qty = itemQuantity;
    }
  });

  plusBtn.addEventListener("click", () => {
    itemQuantity = itemQuantity + 1;
    qtyInput.textContent = itemQuantity;
    addToCartBtn.dataset.qty = itemQuantity;
  });
}

function updateStarsDisplay(stars, limit) {
  stars.forEach((s, i) => {
    s.textContent = i < limit ? "★" : "☆";
    s.classList.toggle("filled", i < limit);
  });
}

function setupStarRating(stars) {
  let selectedRating = 0;

  stars.forEach((star) => {
    const val = parseInt(star.dataset.star, 10);

    const handleMouseEnter = () => updateStarsDisplay(stars, val);
    const handleClick = () => {
      selectedRating = val;
      updateStarsDisplay(stars, selectedRating);
    };
    const handleMouseLeave = () => updateStarsDisplay(stars, selectedRating);

    star.addEventListener("mouseenter", handleMouseEnter);
    star.addEventListener("click", handleClick);
    star.addEventListener("mouseleave", handleMouseLeave);
  });
}

function attachInputResetHandlers(inputs, msgEl) {
  inputs.forEach((input) => {
    input.addEventListener("input", () => {
      input.style.border = "1px solid #ccc";
      msgEl.textContent = "";
      msgEl.style.display = "none";
    });
  });
}

function setupTabs(product) {
  const tabs = document.querySelectorAll(".tab-option");
  const content = document.getElementById("tab-content");

  if (!tabs.length || !content) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));

      tab.classList.add("active");

      const type = tab.dataset.tab;

      if (type === "details") {
        content.innerHTML = `
          <div class="details-content">
            <p>This suitcase is engineered with premium materials to ensure durability during all forms of travel.
            Its scratch-resistant exterior and reinforced edges help protect your belongings.</p>

            <p>Inside, the well-organized compartments and elastic straps keep your items neatly secured.
            Designed for comfort and practicality, it is an excellent choice for both short trips and extended journeys.</p>

            <p>With its blend of elegance and functionality, this suitcase complements any travel style while offering exceptional reliability.</p>
          </div>
        `;
      }

      if (type === "reviews") {
        content.innerHTML = `
          <div class="reviews-section">
            <div class="reviews-left">
              <h3>1 review for ${product.name}</h3>

              <div class="review-card">
                <img
                  src="/assets/images/client-review-img.png"
                  alt="Client Img"
                  class="review-avatar"
                />

                <div class="review-info">
                  <div class="review-row-1">
                    <span class="user-name">Ella Harper</span>
                    <span class="review-date">/June 21, 2025</span>
                    <span class="review-stars"> ${generateStars(5)} </span>
                  </div>

                  <p class="review-text">
                    This product exceeded my expectations! Build quality is amazing
                    and delivery was super quick. Highly recommend!
                  </p>
                </div>
              </div>
            </div>

            <div class="reviews-right">
              <h3>Add Review</h3>
              <p>
                Your email address won't be shared with anybody. Required fields have
                the symbol <span>*</span>
              </p>

              <div class="rating-row">
                <span>Rate Product</span>
                <div class="star-rating" id="starRating">
                  <span data-star="1">☆</span>
                  <span data-star="2">☆</span>
                  <span data-star="3">☆</span>
                  <span data-star="4">☆</span>
                  <span data-star="5">☆</span>
                </div>
              </div>

              <div class="form">
                <div class="form-group">
                  <textarea
                    id="reviewText"
                    class="review-textarea"
                    placeholder="Your Review*"
                  ></textarea>
                </div>

                <div class="review-input-row">
                  <div class="form-group">
                    <input type="text" id="reviewName" placeholder="Your Name*" />
                  </div>
                  <div class="form-group">
                    <input type="email" id="reviewEmail" placeholder="Your Email*" />
                  </div>
                </div>

                <div class="remember-row form-group">
                  <input type="checkbox" id="rememberMe" />
                  <label for="rememberMe"
                    >Save my name, email, and website in this browser for when I leave
                    another comment.</label
                  >
                </div>
              </div>

              <div class="send-row">
                <button id="sendReviewBtn" class="btn btn-primary">Send</button>
                <span id="successMsg" class="success-message">Review submitted!</span>
              </div>
            </div>
          </div>
        `;

        const stars = document.querySelectorAll("#starRating span");
        setupStarRating(stars);

        document
          .getElementById("sendReviewBtn")
          .addEventListener("click", () => {
            const textEl = document.getElementById("reviewText");
            const nameEl = document.getElementById("reviewName");
            const emailEl = document.getElementById("reviewEmail");
            const msg = document.getElementById("successMsg");

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            attachInputResetHandlers([textEl, nameEl, emailEl], msg);

            const textVal = textEl.value.trim();
            const nameVal = nameEl.value.trim();
            const emailVal = emailEl.value.trim();

            let isValid = true;

            if (!textVal) {
              textEl.style.border = "2px solid #b92770";
              isValid = false;
            }
            if (!nameVal) {
              nameEl.style.border = "2px solid #b92770";
              isValid = false;
            }
            if (!emailVal) {
              emailEl.style.border = "2px solid #b92770";
              isValid = false;
            }

            if (!isValid) {
              msg.textContent = "Please fill out all fields.";
              msg.style.color = "red";
              msg.style.display = "inline";
              return;
            }

            if (!emailRegex.test(emailVal)) {
              emailEl.style.border = "2px solid #b92770";
              msg.textContent = "Please enter a valid email.";
              msg.style.color = "red";
              msg.style.display = "inline";
              return;
            }

            msg.textContent = "Review submitted!";
            msg.style.color = "green";
            msg.style.display = "inline";
          });
      }

      if (type === "shipping") {
        content.innerHTML = `
          <div class="shipping-content">
            <p>Shipping policy information will be available soon.</p>
          </div>
        `;
      }
    });
  });
}

async function getProductById(productId) {
  try {
    const response = await fetch("/assets/data.json");
    const data = await response.json();
    const allProducts = data.data;
    return allProducts.find((product) => product.id === productId);
  } catch (err) {
    console.error("Failed to fetch product:", err);
    return null;
  }
}

window.openProductPage = openProductPage;
