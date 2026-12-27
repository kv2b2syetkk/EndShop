
const enterButton = document.getElementById("enterButton");
const welcome = document.getElementById("welcome");
const categories = document.getElementById("categories");

const categoryButtons = document.querySelectorAll(".category-card");
const categoryTitle = document.getElementById("categoryTitle");
const searchLabel = document.getElementById("searchLabel");
const searchInput = document.getElementById("searchInput");
const productList = document.getElementById("productList");

// OTWIERANIE SKLEPU
enterButton.addEventListener("click", () => {
  welcome.hidden = true;
  categories.hidden = false;

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// ZMIANA KATEGORII
categoryButtons.forEach(button => {
  button.addEventListener("click", () => {

    const category = button.dataset.category;

    categoryButtons.forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    categoryTitle.textContent = category.toUpperCase();
    searchLabel.textContent = "Szukaj w: " + category;
    searchInput.placeholder = "Szukaj w: " + category;

    searchInput.value = "";

    productList.innerHTML = `
      <div class="empty-products">
        <span>🛒</span>
        <h3>SKLEP JEST PUSTY</h3>
        <p>Produkty w kategorii ${category} pojawią się wkrótce!</p>
      </div>
    `;
  });
});
