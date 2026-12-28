
const products = [
    // GLOWKI
    {
        id: "001",
        name: "Zloty blok",
        image: "gold-block.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "Brak",
        category: "Glowki",
        subcategory: "Bloki (zwykle)"
    },
    {
        id: "002",
        name: "Blok TNT",
        image: "tnt-block.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "Brak",
        category: "Glowki",
        subcategory: "Bloki (zwykle)"
    },
    {
        id: "003",
        name: "Blok trawy",
        image: "grass-block.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "Brak",
        category: "Glowki",
        subcategory: "Bloki (zwykle)"
    },
    {
        id: "004",
        name: "Blok melona",
        image: "melon-full-block.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "Brak",
        category: "Glowki",
        subcategory: "Owoce"
    },
    {
        id: "005",
        name: "Bala debowa",
        image: "oak-log.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "Brak",
        category: "Glowki",
        subcategory: "Ogród (drewno)"
    },
    {
        id: "006",
        name: "Dynia",
        image: "pumpkin.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "Brak",
        category: "Glowki",
        subcategory: "Owoce"
    },
    {
        id: "007",
        name: "Piec",
        image: "furnace.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "Brak",
        category: "Glowki",
        subcategory: "Bloki (zwykle)"
    },
    {
        id: "008",
        name: "Stol rzemieslniczy",
        image: "crafting-table.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "Brak",
        category: "Glowki",
        subcategory: "Bloki (zwykle)"
    },
    {
        id: "009",
        name: "Mala skrzynia",
        image: "normal-small-chest.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "Brak",
        category: "Glowki",
        subcategory: "Bloki (zwykle)"
    },

    // KOSTIUMY
    {
        id: "K001",
        name: "Blue Bear",
        image: "blue-bear.webp",
        price: "7$",
        purchased: 0,
        giftedBy: "Antek0905",
        category: "Kostiumy"
    }
];

// 45 PODKATEGORII GLOWEK
const headSubcategories = [
    "Alfabety",
    "Cyfry",
    "Inne znaki",
    "Owoce",
    "Warzywa",
    "Jedzenie",

    "Ogród (krzaki / liście)",
    "Ogród (kwiaty)",
    "Ogród (drewno)",

    "Zwierzęta (domowe)",
    "Zwierzęta (dzikie)",
    "Zwierzęta (dżungla)",
    "Zwierzęta (woda)",
    "Zwierzęta (pustynia)",
    "Zwierzęta (las, góry)",
    "Zwierzęta (powietrze)",
    "Zwierzęta (osa)",
    "Zwierzęta (zimowe)",

    "Bloki (redstone)",
    "Bloki (zwykłe)",
    "Bloki (mody)",
    "Bloki (Nether)",
    "Bloki (End)",

    "Kraje (Europa)",
    "Kraje (Afryka)",
    "Kraje (Azja)",
    "Kraje (Ameryka Północna)",
    "Kraje (Ameryka Południowa)",
    "Kraje (Australia)",

    "Ludzie (Muzycy)",
    "Ludzie (Pracownicy)",
    "Ludzie (Strażnicy)",

    "Horror",
    "Kino (wampiry itd.)",
    "Święta Bożego Narodzenia",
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

// ELEMENTY HTML
const enterButton = document.getElementById("enterButton");
const welcome = document.getElementById("welcome");
const categoriesSection = document.getElementById("categories");

const categoryButtons = document.querySelectorAll(".category-card");
const categoryTitle = document.getElementById("categoryTitle");
const searchLabel = document.getElementById("searchLabel");
const searchInput = document.getElementById("searchInput");
const productList = document.getElementById("productList");

const productModal = document.getElementById("productModal");
const closeModal = document.getElementById("closeModal");

const modalImage = document.getElementById("modalImage");
const modalNumber = document.getElementById("modalNumber");
const modalName = document.getElementById("modalName");
const modalPrice = document.getElementById("modalPrice");
const modalPurchased = document.getElementById("modalPurchased");
const modalGifted = document.getElementById("modalGifted");

// STAN
let activeCategory = "Glowki";
let activeSubcategory = null;

// TWORZENIE MIEJSCA NA PODKATEGORIE
const subcategoryList = document.createElement("div");
subcategoryList.id = "subcategoryList";

productList.before(subcategoryList);

// STYLE PODKATEGORII
const subcategoryStyles = document.createElement("style");

subcategoryStyles.textContent = `
    #subcategoryList {
        display: none;
        grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
        gap: 12px;
        margin: 25px 0;
    }

    .subcategory-btn {
        min-height: 65px;
        padding: 15px;
        border: 1px solid rgba(190, 130, 255, 0.3);
        border-radius: 10px;
        background: rgba(130, 65, 190, 0.2);
        color: white;
        font-family: inherit;
        font-size: 10px;
        text-align: center;
        transition: 0.2s;
    }

    .subcategory-btn:hover,
    .subcategory-btn.active {
        background: #783bb0;
        border-color: #d8a7ff;
        box-shadow: 0 0 15px rgba(168, 85, 247, 0.3);
        transform: translateY(-2px);
    }

    .back-subcategories {
        margin: 20px 0;
        padding: 12px 17px;
        border: 1px solid #a855f7;
        border-radius: 8px;
        background: transparent;
        color: white;
        font-family: inherit;
        font-size: 10px;
        cursor: pointer;
    }

    .back-subcategories:hover {
        background: #7434ad;
    }
`;

document.head.appendChild(subcategoryStyles);

// WEJSCIE DO SKLEPU
enterButton.addEventListener("click", () => {
    welcome.hidden = true;
    categoriesSection.hidden = false;

    showCategory("Glowki");
});

// PODKATEGORIE
function renderSubcategories() {
    subcategoryList.innerHTML = "";
    subcategoryList.style.display = "grid";

    headSubcategories.forEach(subcategory => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "subcategory-btn";
        button.textContent = subcategory;

        if (activeSubcategory === subcategory) {
            button.classList.add("active");
        }

        button.addEventListener("click", () => {
            activeSubcategory = subcategory;

            categoryTitle.textContent = subcategory;
            searchLabel.textContent = "Szukaj w kategorii: " + subcategory;

            searchInput.value = "";

            renderProducts();
        });

        subcategoryList.appendChild(button);
    });
}

// WYBOR KATEGORII
function showCategory(category) {
    activeCategory = category;
    activeSubcategory = null;

    categoryButtons.forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.category === category
        );
    });

    categoryTitle.textContent = category;
    searchLabel.textContent = "Szukaj w kategorii: " + category;

    searchInput.value = "";

    if (category === "Glowki") {
        renderSubcategories();

        productList.innerHTML = `
            <p class="empty-message">
                Wybierz podkategorie, aby zobaczyc produkty.
            </p>
        `;
    } else {
        subcategoryList.style.display = "none";
        subcategoryList.innerHTML = "";

        renderProducts();
    }
}

// KLIKANIE GLOWNYCH KATEGORII
categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        showCategory(button.dataset.category);
    });
});

// PRODUKTY
function renderProducts() {
    productList.innerHTML = "";

    const searchText = searchInput.value.toLowerCase().trim();

    let filteredProducts = products.filter(product => {
        if (product.category !== activeCategory) {
            return false;
        }

        if (activeCategory === "Glowki" && activeSubcategory) {
            if (product.subcategory !== activeSubcategory) {
                return false;
            }
        }

        if (activeCategory === "Glowki" && !activeSubcategory && !searchText) {
            return false;
        }

        return (
            product.name.toLowerCase().includes(searchText) ||
            product.id.toLowerCase().includes(searchText)
        );
    });

    if (filteredProducts.length === 0) {
        productList.innerHTML = `
            <p class="empty-message">
                Brak produktow w tej podkategorii.
            </p>
        `;
        return;
    }

    filteredProducts.forEach(product => {
        const card = document.createElement("article");
        card.className = "product-card";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.textContent = product.price;

        const number = document.createElement("span");
        number.textContent = product.id;

        const detailsButton = document.createElement("button");
        detailsButton.type = "button";
        detailsButton.className = "details-btn";
        detailsButton.textContent = "SZCZEGOLY";

        detailsButton.addEventListener("click", () => {
            openProductModal(product);
        });

        card.append(image, name, price, number, detailsButton);
        productList.appendChild(card);
    });
}

// WYSZUKIWARKA
searchInput.addEventListener("input", () => {
    if (activeCategory === "Glowki" && !activeSubcategory) {
        if (searchInput.value.trim()) {
            renderProducts();
        } else {
            productList.innerHTML = `
                <p class="empty-message">
                    Wybierz podkategorie, aby zobaczyc produkty.
                </p>
            `;
        }
    } else {
        renderProducts();
    }
});

// POWROT DO PODKATEGORII
const backButton = document.createElement("button");

backButton.type = "button";
backButton.className = "back-subcategories";
backButton.textContent = "← WSZYSTKIE PODKATEGORIE";
backButton.hidden = true;

productList.before(backButton);

function updateBackButton() {
    backButton.hidden = !(
        activeCategory === "Glowki" && activeSubcategory
    );
}

backButton.addEventListener("click", () => {
    activeSubcategory = null;
    searchInput.value = "";

    categoryTitle.textContent = "Glowki";
    searchLabel.textContent = "Szukaj w kategorii: Glowki";

    renderSubcategories();

    productList.innerHTML = `
        <p class="empty-message">
            Wybierz podkategorie, aby zobaczyc produkty.
        </p>
    `;

    updateBackButton();
});

// OKNO SZCZEGOLOW
function openProductModal(product) {
    modalImage.src = product.image;
    modalImage.alt = product.name;

    modalNumber.textContent = "#" + product.id;
    modalName.textContent = product.name;
    modalPrice.textContent = product.price;
    modalPurchased.textContent = product.purchased;
    modalGifted.textContent = product.giftedBy;

    productModal.hidden = false;
    productModal.classList.add("active");

    document.body.style.overflow = "hidden";
}

function hideProductModal() {
    productModal.classList.remove("active");
    productModal.hidden = true;

    document.body.style.overflow = "";
}

closeModal.addEventListener("click", hideProductModal);

productModal.addEventListener("click", event => {
    if (event.target === productModal) {
        hideProductModal();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !productModal.hidden) {
        hideProductModal();
    }
});

// AKTUALIZACJA PRZYCISKU POWROTU
const originalRenderProducts = renderProducts;

renderProducts = function () {
    originalRenderProducts();
    updateBackButton();
};

// START
showCategory("Glowki");
