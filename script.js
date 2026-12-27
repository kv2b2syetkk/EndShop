
const products = [
    // GLOWKI
    {
        id: "001",
        name: "Zloty blok",
        image: "gold-block.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "-",
        category: "Glowki"
    },
    {
        id: "002",
        name: "Blok TNT",
        image: "tnt-block.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "-",
        category: "Glowki"
    },
    {
        id: "003",
        name: "Blok trawy",
        image: "grass-block.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "-",
        category: "Glowki"
    },
    {
        id: "004",
        name: "Blok melona",
        image: "melon-full-block.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "-",
        category: "Glowki"
    },
    {
        id: "005",
        name: "Bala debowa",
        image: "oak-log.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "-",
        category: "Glowki"
    },
    {
        id: "006",
        name: "Dynia",
        image: "pumpkin.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "-",
        category: "Glowki"
    },
    {
        id: "007",
        name: "Piec",
        image: "furnace.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "-",
        category: "Glowki"
    },
    {
        id: "008",
        name: "Stol rzemieslniczy",
        image: "crafting-table.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "-",
        category: "Glowki"
    },
    {
        id: "009",
        name: "Mala skrzynia",
        image: "normal-small-chest.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "-",
        category: "Glowki"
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
    },
       {
        id: "K002",
        name: "Skull Guy",
        image: "skull-guy2.webp",
        price: "7$",
        purchased: 0,
        giftedBy: "Antek0905",
        category: "Kostiumy"
    }
    
];

// ELEMENTY STRONY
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

let activeCategory = "Glowki";

// WEJSCIE DO SKLEPU
enterButton.addEventListener("click", () => {
    welcome.hidden = true;
    categoriesSection.hidden = false;

    renderProducts();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// RENDEROWANIE PRODUKTOW
function renderProducts() {
    productList.innerHTML = "";

    const searchText = searchInput.value
        .toLowerCase()
        .trim();

    const filteredProducts = products.filter(product => {
        const correctCategory =
            product.category === activeCategory;

        const correctSearch =
            product.name.toLowerCase().includes(searchText) ||
            product.id.toLowerCase().includes(searchText);

        return correctCategory && correctSearch;
    });

    if (filteredProducts.length === 0) {
        productList.innerHTML = `
            <p class="empty-message">
                Brak produktow w tej kategorii.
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

        image.addEventListener("error", () => {
            image.alt = "Nie znaleziono zdjecia";
        }, { once: true });

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.textContent = product.price;

        const number = document.createElement("span");
        number.textContent = product.id;

        const detailsButton = document.createElement("button");
        detailsButton.className = "details-btn";
        detailsButton.type = "button";
        detailsButton.textContent = "SZCZEGOLY";

        detailsButton.addEventListener("click", () => {
            openProductModal(product);
        });

        card.appendChild(image);
        card.appendChild(name);
        card.appendChild(price);
        card.appendChild(number);
        card.appendChild(detailsButton);

        productList.appendChild(card);
    });
}

// ZMIANA KATEGORII
categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        categoryButtons.forEach(categoryButton => {
            categoryButton.classList.remove("active");
        });

        button.classList.add("active");

        activeCategory = button.dataset.category;

        categoryTitle.textContent = activeCategory;
        searchLabel.textContent =
            "Szukaj w kategorii: " + activeCategory;

        searchInput.value = "";

        renderProducts();
    });
});

// WYSZUKIWARKA
searchInput.addEventListener("input", renderProducts);

// OTWIERANIE SZCZEGOLOW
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

// ZAMYKANIE SZCZEGOLOW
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

// START
renderProducts();
