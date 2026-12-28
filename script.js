
const products = [
    {
        id: "001",
        name: "Zloty blok",
        category: "Glowki",
        subcategory: "Bloki (zwykle)",
        price: "5$",
        purchased: 0,
        gifted: "Brak",
        image: "gold-block.webp"
    },
    {
        id: "002",
        name: "Blok TNT",
        category: "Glowki",
        subcategory: "Bloki (zwykle)",
        price: "5$",
        purchased: 0,
        gifted: "Brak",
        image: "tnt-block.webp"
    },
    {
        id: "003",
        name: "Blok trawy",
        category: "Glowki",
        subcategory: "Bloki (zwykle)",
        price: "5$",
        purchased: 0,
        gifted: "Brak",
        image: "grass-block.webp"
    },
    {
        id: "004",
        name: "Blok melona",
        category: "Glowki",
        subcategory: "Owoce",
        price: "5$",
        purchased: 0,
        gifted: "Brak",
        image: "melon-full-block.webp"
    },
    {
        id: "005",
        name: "Bala debowa",
        category: "Glowki",
        subcategory: "Ogrod (drewno)",
        price: "5$",
        purchased: 0,
        gifted: "Brak",
        image: "oak-log.webp"
    },
    {
        id: "006",
        name: "Dynia",
        category: "Glowki",
        subcategory: "Warzywa",
        price: "5$",
        purchased: 0,
        gifted: "Brak",
        image: "pumpkin.webp"
    },
    {
        id: "007",
        name: "Piec",
        category: "Glowki",
        subcategory: "Bloki (zwykle)",
        price: "5$",
        purchased: 0,
        gifted: "Brak",
        image: "furnace.webp"
    },
    {
        id: "008",
        name: "Stol rzemieslniczy",
        category: "Glowki",
        subcategory: "Bloki (zwykle)",
        price: "5$",
        purchased: 0,
        gifted: "Brak",
        image: "crafting-table.webp"
    },
    {
        id: "009",
        name: "Mala skrzynia",
        category: "Glowki",
        subcategory: "Bloki (zwykle)",
        price: "5$",
        purchased: 0,
        gifted: "Brak",
        image: "normal-small-chest.webp"
    },
    {
        id: "K001",
        name: "Blue Bear",
        category: "Kostiumy",
        subcategory: "",
        price: "7$",
        purchased: 0,
        gifted: "Antek0905",
        image: "blue-bear.webp"
    }
];

let currentCategory = "Glowki";
let currentFilter = "Wszystkie";

const welcome = document.getElementById("welcome");
const shop = document.getElementById("categories");
const enterButton = document.getElementById("enterButton");

const categoryTitle = document.getElementById("categoryTitle");
const categoryDescription = document.getElementById("categoryDescription");

const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");
const emptyMessage = document.getElementById("emptyMessage");

const filterButton = document.getElementById("filterButton");
const filterPanel = document.getElementById("filterPanel");

const premiumButton = document.getElementById("premiumButton");
const premiumDetails = document.getElementById("premiumDetails");

const modal = document.getElementById("productModal");
const closeModal = document.getElementById("closeModal");

const modalImage = document.getElementById("modalImage");
const modalNumber = document.getElementById("modalNumber");
const modalName = document.getElementById("modalName");
const modalPrice = document.getElementById("modalPrice");
const modalPurchased = document.getElementById("modalPurchased");
const modalGifted = document.getElementById("modalGifted");
const modalCategory = document.getElementById("modalCategory");


// WEJSCIE DO SKLEPU

enterButton.addEventListener("click", () => {
    welcome.hidden = true;
    shop.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
});


// KATEGORIE

document.querySelectorAll(".category-card").forEach(button => {
    button.addEventListener("click", () => {
        currentCategory = button.dataset.category;
        currentFilter = "Wszystkie";

        document.querySelectorAll(".category-card").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        document.querySelectorAll(".filter-option").forEach(item => {
            item.classList.toggle(
                "active",
                item.dataset.filter === "Wszystkie"
            );
        });

        categoryTitle.textContent = currentCategory;
        categoryDescription.textContent =
            "Przegladaj dostepne przedmioty w kategorii " + currentCategory + ".";

        searchInput.value = "";

        renderProducts();
    });
});


// WYSZUKIWANIE

searchInput.addEventListener("input", renderProducts);


// FILTRY

filterButton.addEventListener("click", () => {
    filterPanel.hidden = !filterPanel.hidden;
});

document.querySelectorAll(".filter-option").forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;

        document.querySelectorAll(".filter-option").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");
        filterPanel.hidden = true;

        renderProducts();
    });
});


// RENDEROWANIE PRODUKTOW

function renderProducts() {
    const searchText = searchInput.value.toLowerCase().trim();

    let filteredProducts = products.filter(product => {
        const matchesCategory = product.category === currentCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchText) ||
            product.id.toLowerCase().includes(searchText);

        const matchesFilter =
            currentFilter === "Wszystkie" ||
            product.subcategory === currentFilter;

        return matchesCategory && matchesSearch && matchesFilter;
    });

    productList.innerHTML = "";

    filteredProducts.forEach(product => {
        const card = document.createElement("article");
        card.className = "product-card";

        const image = document.createElement("img");
        image.className = "product-image";
        image.src = product.image;
        image.alt = product.name;

        image.onerror = () => {
            image.style.display = "none";
        };

        const name = document.createElement("h3");
        name.className = "product-name";
        name.textContent = product.name;

        const number = document.createElement("p");
        number.className = "product-number";
        number.textContent = "NR " + product.id;

        const price = document.createElement("p");
        price.className = "product-price";
        price.textContent = product.price;

        const details = document.createElement("button");
        details.className = "details-btn";
        details.textContent = "SZCZEGOLY";

        details.addEventListener("click", () => {
            openProduct(product);
        });

        card.append(image, name, number, price, details);
        productList.appendChild(card);
    });

    emptyMessage.hidden = filteredProducts.length !== 0;
}


// SZCZEGOLY PRODUKTU

function openProduct(product) {
    modalImage.src = product.image;
    modalImage.alt = product.name;

    modalNumber.textContent = "NR " + product.id;
    modalName.textContent = product.name;
    modalPrice.textContent = product.price;
    modalPurchased.textContent = product.purchased;
    modalGifted.textContent = product.gifted;
    modalCategory.textContent = product.category;

    modal.hidden = false;
}

closeModal.addEventListener("click", () => {
    modal.hidden = true;
});

modal.addEventListener("click", event => {
    if (event.target === modal) {
        modal.hidden = true;
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        modal.hidden = true;
        filterPanel.hidden = true;
    }
});


// PREMIUM

premiumButton.addEventListener("click", () => {
    premiumDetails.hidden = !premiumDetails.hidden;

    const isOpen = !premiumDetails.hidden;

    premiumButton.querySelector(".premium-cta").textContent =
        isOpen ? "UKRYJ PRZYWILEJE ↑" : "ZOBACZ PRZYWILEJE ↓";

    if (isOpen) {
        premiumDetails.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });
    }
});


// START

renderProducts();
