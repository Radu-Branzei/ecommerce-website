document.addEventListener("DOMContentLoaded", () => {
  const viewAllBtn = document.querySelector(".view-all-models-btn");
  if (viewAllBtn) {
    viewAllBtn.addEventListener("click", () => {
      window.location.href = "/html/catalog.html";
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector("main");
  if (container) {
    container.insertAdjacentHTML("beforeend", bannerSection);
  }
});
