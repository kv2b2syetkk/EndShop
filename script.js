
"use strict";

// ==============================
// ELEMENTY STRONY
// ==============================

const welcome = document.getElementById("welcome");
const enterButton = document.getElementById("enterButton");
const shop = document.getElementById("categories");

const categoryTitle = document.getElementById("categoryTitle");
const productList = document.getElementById("productList");

const searchInput = document.getElementById("searchInput");
const filterButton = document.getElementById("filterButton");
const filterPanel = document.getElementById("filterPanel");
const subcategoryFilter = document.getElementById("subcategoryFilter");

const productModal = document.getElementById("productModal");
const closeModal = document.getElementById("closeModal");

const modalImage = document.getElementById("modalImage");
const modalNumber = document.getElementById("modalNumber");
const modalName = document.getElementById("modalName");
const modalPrice = document.getElementById("modalPrice");
const modalPurchased = document.getElementById("modalPurchased");
const modalGifted = document.getElementById("modalGifted");

const premiumBenefits = document.getElementById("premiumBenefits");


// ==============================
// 45 KATEGORII GLOWEK
// ==============================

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


// ==============================
// PRODUKTY
// ==============================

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
    },
    {
        id: "PREMIUM",
        name: "PREMIUM",
        category: "PREMIUM",
        subcategory: "",
        price: "250$ / mies.",
        purchased: 0,
        gifted: "Brak",
        image: ""
    }
];


// ==============================
// STAN KATALOGU
// ==============================

let currentCategory = "Glowki";


// ==============================
// FILTR GLOWEK
// ==============================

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


// ==============================
// WEJSCIE DO SKLEPU
// ==============================

enterButton.addEventListener("click", () => {
    welcome.hidden = true;
    shop.hidden = false;

    showCategory("Glowki");
});


// ==============================
// ZMIANA KATEGORII
// ==============================

document.querySelectorAll(".category-card").forEach(button => {
    button.addEventListener("click", () => {
        showCategory(button.dataset.category);
    });
});

function showCategory(category) {
    currentCategory = category;

    categoryTitle.textContent = category;
    searchInput.value = "";
    subcategoryFilter.value = "all";
    filterPanel.hidden = true;

    filterButton.hidden = category !== "Glowki";

    renderProducts();
}


// ==============================
// FILTRY
// ==============================

filterButton.addEventListener("click", () => {
    filterPanel.hidden = !filterPanel.hidden;
});

subcategoryFilter.addEventListener("change", renderProducts);

searchInput.addEventListener("input", renderProducts);


// ==============================
// RENDEROWANIE PRODUKTOW
// ==============================

function renderProducts() {
    productList.innerHTML = "";

    let filteredProducts = products.filter(product =>
        product.category === currentCategory
    );

    const searchText = searchInput.value.toLowerCase().trim();

    if (currentCategory === "Glowki" && subcategoryFilter.value !== "all") {
        filteredProducts = filteredProducts.filter(product =>
            product.subcategory === subcategoryFilter.value
        );
    }

    if (searchText) {
        filteredProducts = filteredProducts.filter(product =>
            product.name.toLowerCase().includes(searchText) ||
            product.id.toLowerCase().includes(searchText)
        );
    }

    if (filteredProducts.length === 0) {
        const message = document.createElement("p");
        message.className = "empty-message";
        message.textContent = "Brak produktow w tej kategorii.";
        productList.appendChild(message);
        return;
    }

    filteredProducts.forEach(product => {
        const card = document.createElement("article");

        if (product.category === "PREMIUM") {
            card.className = "premium-card";

            card.innerHTML = `
                <h3>PREMIUM</h3>
                <div class="premium-price">250$ / mies.</div>
                <p>Dostep do wyjatkowych przywilejow!</p>
                <button type="button" class="details-btn">
                    ZOBACZ PRZYWILEJE
                </button>
            `;
        } else {
            card.className = "product-card";

            const img = document.createElement("img");
            img.src = product.image;
            img.alt = product.name;

            const title = document.createElement("h3");
            title.textContent = product.name;

            const price = document.createElement("p");
            price.textContent = product.price;

            const button = document.createElement("button");
            button.type = "button";
            button.className = "details-btn";
            button.textContent = "Szczegoly";

            card.append(img, title, price, button);
        }

        card.querySelector("button").addEventListener("click", () => {
            openProduct(product);
        });

        productList.appendChild(card);
    });
}


// ==============================
// OKNO SZCZEGOLOW
// ==============================

function openProduct(product) {
    modalNumber.textContent = product.category === "PREMIUM" ? "" : "#" + product.id;
    modalName.textContent = product.name;
    modalPrice.textContent = product.price;
    modalPurchased.textContent = product.purchased;
    modalGifted.textContent = product.gifted;

    if (product.category === "PREMIUM") {
        modalImage.hidden = true;
        premiumBenefits.hidden = false;
    } else {
        modalImage.hidden = false;
        modalImage.src = product.image;
        modalImage.alt = product.name;
        premiumBenefits.hidden = true;
    }

    productModal.hidden = false;
}

function closeProduct() {
    productModal.hidden = true;
}

closeModal.addEventListener("click", closeProduct);

productModal.addEventListener("click", event => {
    if (event.target === productModal) {
        closeProduct();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeProduct();
        filterPanel.hidden = true;
    }
});


// ==============================
// START
// ==============================

loadSubcategories();
