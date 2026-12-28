// ================================
// END SHOP - SCRIPT.JS
// ================================

// ELEMENTY STRONY
const welcome = document.getElementById("welcome");
const enterButton = document.getElementById("enterButton");
const shop = document.getElementById("categories");

const categoryTitle = document.getElementById("categoryTitle");
const productList = document.getElementById("productList");

const searchInput = document.getElementById("searchInput");
const filterButton = document.getElementById("filterButton");
const filterPanel = document.getElementById("filterPanel");
const subcategoryFilter = document.getElementById("subcategoryFilter");

// MODAL
const productModal = document.getElementById("productModal");
const closeModal = document.getElementById("closeModal");

const modalImage = document.getElementById("modalImage");
const modalNumber = document.getElementById("modalNumber");
const modalName = document.getElementById("modalName");
const modalPrice = document.getElementById("modalPrice");
const modalPurchased = document.getElementById("modalPurchased");
const modalGifted = document.getElementById("modalGifted");


// ================================
// KATEGORIE GLOWEK
// ================================

const headCategories = [
    "Alfabety",
    "Cyfry",
    "Inne znaki",
    "Owoce",
    "Warzywa",
    "Jedzenie",
    "Ogrod (krzaki / liscie)",
    "Ogrod (kwiaty)",
    "Ogrod (drewno)",
    "Zwierzeta (domowe)",
    "Zwierzeta (dzikie)",
    "Zwierzeta (dzungla)",
    "Zwierzeta (woda)",
    "Zwierzeta (pustynia)",
    "Zwierzeta (las, gory)",
    "Zwierzeta (powietrze)",
    "Zwierzeta (gory)",
    "Zwierzeta (zimowe)",
    "Bloki (redstone)",
    "Bloki (zwykle)",
    "Bloki (mody)",
    "Bloki (Nether)",
    "Bloki (End)",
    "Kraje (Europa)",
    "Kraje (Afryka)",
    "Kraje (Azja)",
    "Kraje (Ameryka Polnocna)",
    "Kraje (Ameryka Poludniowa)",
    "Kraje (Australia)",
    "Ludzie (Muzycy)",
    "Ludzie (Pracownicy)",
    "Ludzie (Straznicy)",
    "Horror",
    "Kino (wampiry itd.)",
    "Swieta Bozego Narodzenia",
    "Wielkanoc",
    "Halloween",
    "Nowy rok",
    "Geometry Dash",
    "Roblox",
    "FNAF",
    "FNF",
    "Fortnite",
    "Axolotle",
    "Kurczaki"
];


// ================================
// PRODUKTY
// ================================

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


// ================================
// AKTUALNA KATEGORIA
// ================================

let currentCategory = "Glowki";


// ================================
// WYPELNIANIE FILTRA
// ================================

function loadSubcategories() {
    subcategoryFilter.innerHTML = "";

    const allOption = document.createElement("option");
    allOption.value = "all";
    allOption.textContent = "Wszystkie kategorie";

    subcategoryFilter.appendChild(allOption);

    headCategories.forEach(category => {
        const option = document.createElement("option");

        option.value = category;
        option.textContent = category;

        subcategoryFilter.appendChild(option);
    });
}


// ================================
// OTWIERANIE SKLEPU
// ================================

enterButton.addEventListener("click", () => {
    welcome.hidden = true;
    shop.hidden = false;

    showCategory("Glowki");
});


// ================================
// ZMIANA KATEGORII
// ================================

document.querySelectorAll(".category-card").forEach(button => {
    button.addEventListener("click", () => {
        const category = button.dataset.category;

        showCategory(category);
    });
});


function showCategory(category) {
    currentCategory = category;

    categoryTitle.textContent = category;

    searchInput.value = "";
    subcategoryFilter.value = "all";

    if (category === "Glowki") {
        filterButton.style.display = "block";
    } else {
        filterButton.style.display = "none";
        filterPanel.hidden = true;
    }

    renderProducts();
}


// ================================
// FILTRY
// ================================

filterButton.addEventListener("click", () => {
    filterPanel.hidden = !filterPanel.hidden;
});

subcategoryFilter.addEventListener("change", () => {
    renderProducts();
});


// ================================
// WYSZUKIWARKA
// ================================

searchInput.addEventListener("input", () => {
    renderProducts();
});


// ================================
// WYSWIETLANIE PRODUKTOW
// ================================

function renderProducts() {
    productList.innerHTML = "";

    const searchText = searchInput.value.toLowerCase().trim();
    const selectedSubcategory = subcategoryFilter.value;

    let filteredProducts = products.filter(product => {
        return product.category === currentCategory;
    });

    if (currentCategory === "Glowki" && selectedSubcategory !== "all") {
        filteredProducts = filteredProducts.filter(product => {
            return product.subcategory === selectedSubcategory;
        });
    }

    if (searchText !== "") {
        filteredProducts = filteredProducts.filter(product => {
            return (
                product.name.toLowerCase().includes(searchText) ||
                product.id.toLowerCase().includes(searchText)
            );
        });
    }

    if (filteredProducts.length === 0) {
        const emptyMessage = document.createElement("p");

        emptyMessage.className = "empty-message";
        emptyMessage.textContent = "Brak produktow w tej kategorii.";

        productList.appendChild(emptyMessage);

        return;
    }

    filteredProducts.forEach(product => {
        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p>${product.price}</p>

            <button class="details-btn">
                Szczegoly
            </button>
        `;

        const detailsButton = card.querySelector(".details-btn");

        detailsButton.addEventListener("click", () => {
            openProduct(product);
        });

        productList.appendChild(card);
    });
}


// ================================
// OTWIERANIE SZCZEGOLOW PRODUKTU
// ================================

function openProduct(product) {
    modalImage.src = product.image;
    modalImage.alt = product.name;

    modalNumber.textContent = "#" + product.id;
    modalName.textContent = product.name;

    modalPrice.textContent = product.price;
    modalPurchased.textContent = product.purchased;
    modalGifted.textContent = product.gifted;

    productModal.hidden = false;
}


// ================================
// ZAMYKANIE OKNA PRODUKTU
// ================================

closeModal.addEventListener("click", () => {
    productModal.hidden = true;
});

productModal.addEventListener("click", event => {
    if (event.target === productModal) {
        productModal.hidden = true;
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        productModal.hidden = true;
        filterPanel.hidden = true;
    }
});


// ================================
// START
// ================================

loadSubcategories();
