
const enterButton = document.getElementById("enterButton");
const welcome = document.getElementById("welcome");
const categories = document.getElementById("categories");

const categoryButtons = document.querySelectorAll(".category-card");
const categoryTitle = document.getElementById("categoryTitle");
const searchLabel = document.getElementById("searchLabel");
const searchInput = document.getElementById("searchInput");
const productList = document.getElementById("productList");

let selectedCategory = "Glowki";

// BAZA KATALOGU
const products = [
  {
    id: "001",
    name: "Gold Block",
    category: "Glowki",
    price: 5,
    purchased: 0,
    image: "gold-block.webp"
  },
  {
    id: "002",
    name: "TNT Block",
    category: "Glowki",
    price: 5,
    purchased: 0,
    image: "tnt-block.webp"
  },
  {
    id: "003",
    name: "Grass Block",
    category: "Glowki",
    price: 5,
    purchased: 0,
    image: "grass-block.webp"
  }
];

// WYŚWIETLANIE PRODUKTÓW
function renderProducts() {
  const search = searchInput.value.toLowerCase();

  const filtered = products.filter(product =>
    product.category === selectedCategory &&
    (
      product.name.toLowerCase().includes(search) ||
      product.id.includes(search)
    )
  );

  if (filtered.length === 0) {
    productList.innerHTML = `
      <div class="empty-products">
        <h3>BRAK PRODUKTÓW</h3>
        <p>Nie znaleziono produktów.</p>
      </div>
    `;
    return;
  }

  productList.innerHTML = filtered.map(product => `
    <article class="product-card">
      <img
        src="${product.image}"
        alt="${product.name}"
        class="product-image"
      >

      <div class="product-info">
        <p class="product-number">PRODUKT #${product.id}</p>
        <h3>${product.name}</h3>
        <p class="product-purchased">
          Kupiona przez: ${product.purchased}
        </p>

        <div class="product-bottom">
          <span class="product-price">${product.price}$</span>
        </div>
      </div>
    </article>
  `).join("");
}

// OTWIERANIE KATALOGU
enterButton.addEventListener("click", () => {
  welcome.hidden = true;
  categories.hidden = false;
  renderProducts();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// ZMIANA KATEGORII
categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;

    categoryButtons.forEach(item =>
      item.classList.remove("active")
    );

    button.classList.add("active");

    categoryTitle.textContent = selectedCategory.toUpperCase();
    searchLabel.textContent = "Szukaj w: " + selectedCategory;
    searchInput.placeholder = "Szukaj w: " + selectedCategory;

    searchInput.value = "";
    renderProducts();
  });
});

// WYSZUKIWARKA
searchInput.addEventListener("input", renderProducts);

