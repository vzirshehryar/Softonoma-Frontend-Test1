(function () {
  const productSelector = 'a[href*="/products/"]';

  function createQuickViewButton(productLink) {
    const parent = productLink.closest("article") || productLink.parentElement;

    if (!parent || parent.querySelector(".quick-view-btn")) return;

    parent.classList.add("product-item");

    const btn = document.createElement("button");
    btn.className = "quick-view-btn";
    btn.textContent = "Quick View";

    btn.addEventListener("click", async (e) => {
      e.preventDefault();
      e.stopPropagation();

      const productUrl = productLink.href;
      const images = await fetchProductImages(productUrl);

      if (images.length) {
        openModal(images);
      }
    });

    parent.appendChild(btn);
  }

  async function fetchProductImages(url) {
    try {
      const response = await fetch(url);
      const html = await response.text();

      const parser = new DOMParser();
      const doc = parser.parseFromString(html, "text/html");

      const imgs = [...doc.querySelectorAll("img")]
        .map((img) => img.src)
        .filter((src) => src);

      return [...new Set(imgs)];
    } catch (error) {
      console.error("Error fetching product images:", error);
      return [];
    }
  }

  function openModal(images) {
    let currentIndex = 0;

    const overlay = document.createElement("div");
    overlay.className = "quick-view-overlay";

    const modal = document.createElement("div");
    modal.className = "quick-view-modal";

    const closeBtn = document.createElement("span");
    closeBtn.className = "quick-view-close";
    closeBtn.innerHTML = "&times;";

    const carousel = document.createElement("div");
    carousel.className = "carousel-container";

    images.forEach((src, index) => {
      const img = document.createElement("img");
      img.src = src;
      img.className = "carousel-image";
      if (index === 0) img.classList.add("active");
      carousel.appendChild(img);
    });

    const nav = document.createElement("div");
    nav.className = "carousel-nav";

    const prevBtn = document.createElement("button");
    prevBtn.textContent = "Prev";

    const nextBtn = document.createElement("button");
    nextBtn.textContent = "Next";

    nav.appendChild(prevBtn);
    nav.appendChild(nextBtn);

    modal.appendChild(closeBtn);
    modal.appendChild(carousel);
    modal.appendChild(nav);
    overlay.appendChild(modal);

    document.body.appendChild(overlay);

    const slides = modal.querySelectorAll(".carousel-image");

    function showSlide(index) {
      slides.forEach((slide) => slide.classList.remove("active"));
      slides[index].classList.add("active");
    }

    prevBtn.addEventListener("click", () => {
      currentIndex = currentIndex === 0 ? slides.length - 1 : currentIndex - 1;
      showSlide(currentIndex);
    });

    nextBtn.addEventListener("click", () => {
      currentIndex = currentIndex === slides.length - 1 ? 0 : currentIndex + 1;
      showSlide(currentIndex);
    });

    closeBtn.addEventListener("click", () => overlay.remove());

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        overlay.remove();
      }
    });
  }

  function init() {
    const productLinks = document.querySelectorAll(productSelector);
    console.log("shery: ", productLinks);
    productLinks.forEach(createQuickViewButton);
  }

  init();
})();
