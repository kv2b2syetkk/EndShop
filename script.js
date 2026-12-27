
document.addEventListener("DOMContentLoaded", () => {

  // ELEMENTY STRONY

  const enterButton = document.getElementById("enterButton");
  const welcome = document.getElementById("welcome");
  const categories = document.getElementById("categories");

  const categoryButtons = document.querySelectorAll(".category-card");
  const categoryTitle = document.getElementById("categoryTitle");
  const searchLabel = document.getElementById("searchLabel");
  const searchInput = document.getElementById("searchInput");
  const productList = document.getElementById("productList");

  const productModal = document.getElementById("productModal");
  const closeModal = document.getElementById("closeModal");

  // PRODUKTY

  const products = [
    {
      id: "001",
      name: "Gold Block",
      category: "Glowki",
      price: 5,
      purchased: 0,
      giftedBy: "EndShop",
      image: "gold-block.webp"
    },
    {
      id: "002",
      name: "TNT Block",
      category: "Glowki",
      price: 5,
      purchased: 0,
      giftedBy: "EndShop",
      image: "tnt-block.webp"
    },
    {
      id: "003",
      name: "Grass Block",
      category: "Glowki",
      price: 5,
      purchased: 0,
      giftedBy: "EndShop",
      image: "grass-block.webp"
    },
    {
      id: "004",
      name: "Melon Full Block",
      category: "Glowki",
      price: 5,
      purchased: 0,
      giftedBy: "EndShop",
      image: "melon-full-block.webp"
    },
    {
      id: "005",
      name: "Oak Log",
      category: "Glowki",
      price: 5,
      purchased: 0,
      giftedBy: "EndShop",
      image: "oak-log.webp"
    },
    {
      id: "006",
      name: "Pumpkin",
      category: "Glowki",
      price: 5,
      purchased: 0,
      giftedBy: "EndShop",
      image: "pumpkin.webp"
    },
    {
      id: "007",
      name: "Furnace",
      category: "Glowki",
      price: 5,
      purchased: 0,
      giftedBy: "EndShop",
      image: "furnace.webp"
    },
    {
      id: "008",
      name: "Crafting Table",
      category: "Glowki",
      price: 5,
      purchased: 0,
      giftedBy: "EndShop",
      image: "crafting-table.webp"
    },
    {
      id: "009",
      name: "Normal Small Chest",
      category: "Glowki",
      price: 5,
      purchased: 0,
      giftedBy: "EndShop",
      image: "normal-small-chest.webp"
    }
  ];

  let selectedCategory = "Glowki";


  // OTWIERANIE KATALOGU

  enterButton.addEventListener("click", () => {
    welcome.hidden = true;
    categories.hidden = false;
    renderProducts();
  });


  // WYŚWIETLANIE PRODUKTÓW

  function renderProducts() {

    const searchValue = searchInput.value
      .toLowerCase()
      .trim();

    const filteredProducts = products.filter(product => {

      const matchesCategory =
        product.category === selectedCategory;

      const matchesSearch =
        product.name.toLowerCase().includes(searchValue) ||
        product.id.includes(searchValue);

      return matchesCategory && matchesSearch;

    });

    if (filteredProducts.length === 0) {

      productList.innerHTML = `
        <div class="empty-products">
          <span>🔍</span>
          <h3>BRAK PRODUKTÓW</h3>
          <p>W tej kategorii nie znaleziono produktów.</p>
        </div>
      `;

      return;
    }

    productList.innerHTML = filteredProducts.map(product => `

      <div class="product-card" data-product-id="${product.id}">

        <img
          class="product-image"
          src="${product.image}"
          alt="${product.name}"
        >

        <div class="product-info">

          <span class="product-number">
            #${product.id}
          </span>

          <h3>${product.name}</h3>

          <p class="product-purchased">
            Kupione: ${product.purchased}
          </p>

          <div class="product-bottom">
            <span class="product-price">
              ${product.price}$
            </span>
          </div>

        </div>

      </div>

    `).join("");

  }


  // ZMIANA KATEGORII

  categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

      selectedCategory = button.dataset.category;

      categoryButtons.forEach(btn => {
        btn.classList.remove("active");
      });

      button.classList.add("active");

      categoryTitle.textContent =
        selectedCategory.toUpperCase();

      searchLabel.textContent =
        "Szukaj w: " + selectedCategory;

      searchInput.placeholder =
        "Szukaj w: " + selectedCategory + "...";

      searchInput.value = "";

      renderProducts();

    });

  });


  // WYSZUKIWARKA

  searchInput.addEventListener("input", renderProducts);


  // OTWIERANIE SZCZEGÓŁÓW PRODUKTU

  productList.addEventListener("click", event => {

    const card = event.target.closest(".product-card");

    if (!card) return;

    const product = products.find(item => {
      return item.id === card.dataset.productId;
    });

    if (!product) return;

    document.getElementById("modalImage").src =
      product.image;

    document.getElementById("modalImage").alt =
      product.name;

    document.getElementById("modalName").textContent =
      product.name;

    document.getElementById("modalNumber").textContent =
      "#" + product.id;

    document.getElementById("modalPrice").textContent =
      product.price + "$";

    document.getElementById("modalPurchased").textContent =
      product.purchased;

    document.getElementById("modalGifted").textContent =
      product.giftedBy;

    productModal.classList.add("open");
    productModal.setAttribute("aria-hidden", "false");

  });


  // ZAMYKANIE OKNA

  function hideModal() {

    productModal.classList.remove("open");

    productModal.setAttribute("aria-hidden", "true");

  }

  closeModal.addEventListener("click", hideModal);

  productModal.addEventListener("click", event => {

    if (event.target === productModal) {
      hideModal();
    }

  });

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
      hideModal();
    }

  });

});
