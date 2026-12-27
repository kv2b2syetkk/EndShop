const products = [
    // GLOWKI
    {
        id: "001",
        name: "Zloty blok",
        image: "gold-block.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "Brak",
        category: "Glowki"
    },
    {
        id: "002",
        name: "Blok TNT",
        image: "tnt-block.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "Brak",
        category: "Glowki"
    },
    {
        id: "003",
        name: "Blok trawy",
        image: "grass-block.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "Brak",
        category: "Glowki"
    },
    {
        id: "004",
        name: "Blok melona",
        image: "melon-full-block.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "Brak",
        category: "Glowki"
    },
    {
        id: "005",
        name: "Bala debowa",
        image: "oak-log.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "Brak",
        category: "Glowki"
    },
    {
        id: "006",
        name: "Dynia",
        image: "pumpkin.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "Brak",
        category: "Glowki"
    },
    {
        id: "007",
        name: "Piec",
        image: "furnace.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "Brak",
        category: "Glowki"
    },
    {
        id: "008",
        name: "Stol rzemieslniczy",
        image: "crafting-table.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "Brak",
        category: "Glowki"
    },
    {
        id: "009",
        name: "Mala skrzynia",
        image: "normal-small-chest.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "Brak",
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
    }
];

const categoryButtons = document.querySelectorAll(".category-btn");
const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");

const productModal = document.getElementById("productModal");
const closeModal = document.getElementById("closeModal");

const modalImage = document.getElementById("modalImage");
const modalNumber = document.getElementById("modalNumber");
const modalName = document.getElementById("modalName");
const modalPrice = document.getElementById("modalPrice");
const modalPurchased = document.getElementById("modalPurchased");
const modalGifted = document.getElementById("modalGifted");

let activeCategory = "Glowki";

function renderProducts() {
    productList.innerHTML = "";

    const searchText = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const filteredProducts = products.filter(product => {
        const matchesCategory = product.category === activeCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchText) ||
            product.id.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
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
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.price}</p>
            <span>${product.id}</span>
            <button class="details-btn">SZCZEGOLY</button>
        `;

        card.addEventListener("click", () => {
            openProductModal(product);
        });

        productList.appendChild(card);
    });
}

function openProductModal(product) {
    modalImage.src = product.image;
    modalImage.alt = product.name;

    modalNumber.textContent = product.id;
    modalName.textContent = product.name;
    modalPrice.textContent = product.price;
    modalPurchased.textContent = product.purchased;
    modalGifted.textContent = product.giftedBy;

    productModal.classList.add("active");
}

function hideProductModal() {
    productModal.classList.remove("active");
}

categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        activeCategory = button.dataset.category;

        if (searchInput) {
            searchInput.value = "";
        }

        renderProducts();
    });
});

if (searchInput) {
    searchInput.addEventListener("input", renderProducts);
}

if (closeModal) {
    closeModal.addEventListener("click", hideProductModal);
}

if (productModal) {
    productModal.addEventListener("click", event => {
        if (event.target === productModal) {
            hideProductModal();
        }
    });
}

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        hideProductModal();
    }
});

renderProducts();
