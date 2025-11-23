let allSuitcases = [];
let filteredSuitcases = [];
let currentPage = 1;
const itemsPerPage = 12;
let currentSort = "default";

const grid = document.querySelector(".catalog-grid");
const countText = document.querySelector(".catalog-count");
const pagesContainer = document.querySelector(".pagination-pages");
const prevBtn = document.querySelector(".pagination-prev");
const nextBtn = document.querySelector(".pagination-next");
const sortSelect = document.getElementById("sortSelect");

async function loadSuitcases() {
  try {
    const response = await fetch("/assets/data.json");
    allSuitcases = await response.json();
    allSuitcases = allSuitcases.data;

    applySorting();
    renderPage();
    setupEvents();
    loadRightSideContent();

    prevBtn.innerHTML = `
    <span class="arrow">&#x3c;</span>
    <span class="text">Previous</span>
    `;

    nextBtn.innerHTML = `
    <span class="text">Next</span>
    <span class="arrow">&#x3e;</span>
    `;
  } catch (err) {
    console.error("Failed to load data.json:", err);
  }
}

document.body.insertAdjacentHTML(
  "beforeend",
  `
  <div class="filter-modal" id="filterModal">
    <div class="filter-box">
      <div class="filter-grid">

        <div class="filter-group">
          <label>Size</label>
          <select id="filterSize">
            <option value="" disabled selected hidden>Choose an option</option>
            <option value="">Any</option>
            <option value="S">S</option>
            <option value="M">M</option>
            <option value="L">L</option>
            <option value="XL">XL</option>
            <option value="S-L">S-L</option>
            <option value="S, M, XL">S, M, XL</option>
          </select>
        </div>

        <div class="filter-group">
          <label>Color</label>
          <select id="filterColor">
            <option value="" disabled selected hidden>Choose an option</option>
            <option value="">Any</option>
            <option value="black">Black</option>
            <option value="blue">Blue</option>
            <option value="red">Red</option>
            <option value="green">Green</option>
            <option value="yellow">Yellow</option>
            <option value="grey">Grey</option>
            <option value="pink">Pink</option>
          </select>
        </div>

        <div class="filter-group">
          <label>Category</label>
          <select id="filterCategory">
            <option value="" disabled selected hidden>Choose an option</option>
            <option value="">Any</option>
            <option value="carry-ons">Carry-Ons</option>
            <option value="suitcases">Suitcases</option>
            <option value="luggage sets">Luggage Sets</option>
            <option value="kids' luggage">Kids' Luggage</option>
          </select>
        </div>

        <div class="filter-group">
          <label>Sales</label>
          <div class="sales-checkbox">
            <input type="checkbox" id="filterSales">
          </div>
        </div>

      </div>

      <div class="filter-actions">
        <button id="clearFiltersBtn" class="btn btn-primary filter-btn clear">Clear Filters</button>
        <button id="closeFiltersBtn" class="btn btn-primary filter-btn close">Hide Filters</button>
      </div>
    </div>
  </div>
  `
);

const filterModal = document.getElementById("filterModal");
const filterSize = document.getElementById("filterSize");
const filterColor = document.getElementById("filterColor");
const filterCategory = document.getElementById("filterCategory");
const filterSales = document.getElementById("filterSales");

filterSize.addEventListener("change", () => {
  currentPage = 1;
  applyFilters();
});
filterColor.addEventListener("change", () => {
  currentPage = 1;
  applyFilters();
});
filterCategory.addEventListener("change", () => {
  currentPage = 1;
  applyFilters();
});
filterSales.addEventListener("change", () => {
  currentPage = 1;
  applyFilters();
});

sortSelect.addEventListener("change", () => {
  currentSort = sortSelect.value;
  currentPage = 1;
  applyFilters();
});

function applyFilters() {
  filteredSuitcases = allSuitcases.filter((item) => {
    const sizeVal = filterSize.value;
    const colorVal = filterColor.value;
    const categoryVal = filterCategory.value;

    const passesSize =
      !sizeVal ||
      (item.size &&
        (sizeVal === item.size ||
          item.size
            .split(/[, -]+/)
            .map((s) => s.trim())
            .includes(sizeVal)));

    const passesColor = !colorVal || item.color === colorVal;
    const passesCategory = !categoryVal || item.category === categoryVal;
    const passesSales = !filterSales.checked || item.salesStatus;

    return passesSize && passesColor && passesCategory && passesSales;
  });

  applySorting();
  renderFilteredPage();
}

document.getElementById("closeFiltersBtn").addEventListener("click", () => {
  document.getElementById("filterModal").style.display = "none";
});

document.getElementById("clearFiltersBtn").addEventListener("click", () => {
  document.getElementById("filterSize").value = "";
  document.getElementById("filterColor").value = "";
  document.getElementById("filterCategory").value = "";
  document.getElementById("filterSales").checked = false;

  currentSort = "default";
  sortSelect.value = "default";

  renderPage();
});

function applySorting() {
  const list = filteredSuitcases.length ? filteredSuitcases : allSuitcases;

  switch (currentSort) {
    case "priceAsc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "priceDesc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "popularity":
      list.sort((a, b) => b.popularity - a.popularity);
      break;
    case "rating":
      list.sort((a, b) => b.rating - a.rating);
      break;
    default:
      list.sort((a, b) => a.name.localeCompare(b.name));
  }
}

function renderPage() {
  grid.innerHTML = "";

  const start = (currentPage - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const items = allSuitcases.slice(start, end);

  items.forEach((product) => {
    const card = document.createElement("div");
    card.classList.add("product-item");

    card.innerHTML = `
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

    grid.appendChild(card);
  });

  const list = filteredSuitcases.length ? filteredSuitcases : allSuitcases;
  updateCount(list);
  renderPagination(list);

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

function renderFilteredPage() {
  grid.innerHTML = "";

  const list = filteredSuitcases.length ? filteredSuitcases : allSuitcases;

  const start = (currentPage - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const items = list.slice(start, end);

  items.forEach((product) => {
    const card = document.createElement("div");
    card.classList.add("product-item");

    card.innerHTML = `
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

    grid.appendChild(card);
  });

  updateCount(list);
  renderPagination(list);
}

function updateCount(list) {
  const total = list.length;
  const start = (currentPage - 1) * itemsPerPage + 1;
  let end = currentPage * itemsPerPage;
  if (end > total) end = total;

  countText.textContent = `Showing ${start}-${end} Of ${total} Results`;
}

function renderPagination(list) {
  pagesContainer.innerHTML = "";
  const totalPages = Math.ceil(list.length / itemsPerPage);

  prevBtn.style.display = currentPage > 1 ? "block" : "none";
  nextBtn.style.display = currentPage < totalPages ? "block" : "none";

  for (let i = 1; i <= totalPages; i++) {
    const span = document.createElement("span");
    span.classList.add("page");
    if (i === currentPage) span.classList.add("active");
    span.textContent = i;

    span.addEventListener("click", () => {
      currentPage = i;
      renderFilteredPage();
    });

    pagesContainer.appendChild(span);
  }
}

function setupEvents() {
  prevBtn.addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage--;
      renderFilteredPage();
    }
  });

  nextBtn.addEventListener("click", () => {
    const totalPages = Math.ceil(allSuitcases.length / itemsPerPage);
    if (currentPage < totalPages) {
      currentPage++;
      renderFilteredPage();
    }
  });

  sortSelect.addEventListener("click", () => {
    document.getElementById("filterModal").style.display = "flex";
  });

  sortSelect.addEventListener("mousedown", (e) => {
    e.preventDefault();
  });
}

async function searchProduct(searchInput) {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) return;

  try {
    const response = await fetch("/assets/data.json");
    const data = await response.json();
    const product = data.data.find((p) => p.name.toLowerCase() === query);

    if (product) {
      openProductPage(product.id);
    } else {
      alert("Item doesn't exist");
    }
  } catch (err) {
    console.error("Error fetching products:", err);
  }
}

function loadRightSideContent() {
  const right = document.querySelector(".catalog-right");
  if (!right) return;

  right.innerHTML = `
    <div class="right-search">
        <div class="search-wrapper">
          <input type="text" placeholder="Search...">
          <span class="search-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="#888" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
          </span>
        </div>
    </div>

    <p class="right-title">Top Best Sets</p>

    <div class="right-best-list"></div>
    `;

  const searchInput = document.querySelector(".right-search input");
  const searchIcon = document.querySelector(".right-search .search-icon");

  searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      searchProduct(searchInput);
    }
  });

  searchIcon.addEventListener("click", () => {
    searchProduct(searchInput);
  });

  const listContainer = right?.querySelector(".right-best-list");

  const sets = allSuitcases.filter(
    (suit) =>
      suit.category && suit.category.toLowerCase().includes("luggage set")
  );

  const randomFive = sets.toSorted(() => Math.random() - 0.5).slice(0, 5);

  randomFive.forEach((item) => {
    const div = document.createElement("div");
    div.classList.add("best-item");

    div.innerHTML = `
        <img class="product-image" src="${item.imageUrl}" alt="${
      item.name
    }" data-id="${item.id}">
        <div class="best-info">
            <span class="name top-set-name" data-id="${item.id}">${
      item.name
    }</span>
            <div class="bottom-info">
                <span class="rating">${generateStars(item.rating)}</span>
                <span class="price">$${item.price}</span>
            </div>
        </div>
        `;

    listContainer.appendChild(div);
  });
}

loadSuitcases();
