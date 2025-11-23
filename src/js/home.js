document.addEventListener("DOMContentLoaded", async () => {
  const data = await fetchData();
  const items = Array.isArray(data) ? data : data.data;

  if (!items) return console.error("No items found in JSON");

  const selectedProducts = items.filter((item) =>
    item.blocks.includes("Selected Products")
  );

  const newArrivalProducts = items.filter((item) =>
    item.blocks.includes("New Products Arrival")
  );

  const carousels = document.querySelectorAll(".product-carousel");

  carousels.forEach((carousel) => {
    const track = carousel.querySelector(".carousel-track");
    const prevBtn = carousel.querySelector(".carousel-arrow.left");
    const nextBtn = carousel.querySelector(".carousel-arrow.right");

    if (!track || !prevBtn || !nextBtn) return;

    let productsToRender = [];
    if (carousel.classList.contains("selected-products")) {
      productsToRender = selectedProducts;
    } else {
      productsToRender = newArrivalProducts;
    }

    productsToRender.forEach((product) => {
      const itemEl = document.createElement("div");
      itemEl.classList.add("product-item");
      itemEl.innerHTML = `
      ${product.salesStatus ? `<div class="sale-label">SALE</div>` : ""}
      <img class="product-image" src="${product.imageUrl}" alt="${
        product.name
      }" data-id="${product.id}">
      <h3 class="product-name" data-id="${product.id}">${product.name}</h3>
      <p class="price">$${product.price}</p>
      <button data-id="${product.id}" data-name="${product.name}" data-price="${
        product.price
      }" data-image="${
        product.imageUrl
      }" class="add-to-cart-btn">Add To Cart</button>
    `;
      track.appendChild(itemEl);
    });

    const trackContainer = carousel.querySelector(".carousel-track-container");
    const itemsPerView = 4;
    const gap = 16;

    const itemWidth =
      trackContainer.offsetWidth / itemsPerView -
      gap * ((itemsPerView - 1) / itemsPerView);

    nextBtn.addEventListener("click", () => {
      trackContainer.scrollBy({ left: itemWidth + gap, behavior: "smooth" });
    });

    prevBtn.addEventListener("click", () => {
      trackContainer.scrollBy({ left: -(itemWidth + gap), behavior: "smooth" });
    });
  });

  const selectedProductsSection = document.querySelector(".selected-products");
  if (selectedProductsSection) {
    selectedProductsSection.insertAdjacentHTML(
      "afterend",
      window.bannerSection
    );
  }

  const viewAllItemsBtn = document.querySelector(".view-all-items-btn");
  if (viewAllItemsBtn) {
    viewAllItemsBtn.addEventListener("click", () => {
      window.location.href = "/html/catalog.html";
    });
  }
});
