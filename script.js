const products = [
    {
        id: "001",
        name: "Zloty blok",
        image: "gold-block.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "EndShop",
        category: "Glowki"
    },
    {
        id: "002",
        name: "Blok TNT",
        image: "tnt-block.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "EndShop",
        category: "Glowki"
    },
    {
        id: "003",
        name: "Blok trawy",
        image: "grass-block.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "EndShop",
        category: "Glowki"
    },
    {
        id: "004",
        name: "Blok melona",
        image: "melon-full-block.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "EndShop",
        category: "Glowki"
    },
    {
        id: "005",
        name: "Bala debowa",
        image: "oak-log.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "EndShop",
        category: "Glowki"
    },
    {
        id: "006",
        name: "Dynia",
        image: "pumpkin.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "EndShop",
        category: "Glowki"
    },
    {
        id: "007",
        name: "Piec",
        image: "furnace.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "EndShop",
        category: "Glowki"
    },
    {
        id: "008",
        name: "Stol rzemieslniczy",
        image: "crafting-table.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "EndShop",
        category: "Glowki"
    },
    {
        id: "009",
        name: "Mala skrzynia",
        image: "normal-small-chest.webp",
        price: "5$",
        purchased: 0,
        giftedBy: "EndShop",
        category: "Glowki"
    }
];

document.addEventListener("DOMContentLoaded", function () {

    const enterButton = document.getElementById("enterButton");
    const welcome = document.getElementById("welcome");
    const shop = document.getElementById("categories");

    const categoryButtons = document.querySelectorAll(".category-card");
    const categoryTitle = document.getElementById("categoryTitle");

    const searchInput = document.getElementById("searchInput");
    const searchLabel = document.getElementById("searchLabel");

    const productList = document.getElementById("productList");

    const modal = document.getElementById("productModal");
    const closeModal = document.getElementById("closeModal");

    const modalImage = document.getElementById("modalImage");
    const modalName = document.getElementById("modalName");
    const modalNumber = document.getElementById("modalNumber");
    const modalPrice = document.getElementById("modalPrice");
    const modalPurchased = document.getElementById("modalPurchased");
    const modalGifted = document.getElementById("modalGifted");

    let selectedCategory = "Glowki";

    // OPEN SHOP

    enterButton.addEventListener("click", function () {
        welcome.hidden = true;
        shop.hidden = false;
        renderProducts();
    });

    // RENDER PRODUCTS

    function renderProducts() {

        const searchText = searchInput.value.toLowerCase().trim();

        const filteredProducts = products.filter(function (product) {

            const matchesCategory =
                product.category === selectedCategory;

            const matchesSearch =
                product.name.toLowerCase().includes(searchText) ||
                product.id.includes(searchText);

            return matchesCategory && matchesSearch;
        });

        productList.innerHTML = "";

        if (filteredProducts.length === 0) {

            productList.innerHTML = `
                <div class="empty-products">
                    <span>?</span>
                    <h3>Brak przedmiotow</h3>
                    <p>Nie znaleziono przedmiotow w tej kategorii.</p>
                </div>
            `;

            return;
        }

        filteredProducts.forEach(function (product) {

            const card = document.createElement("article");
            card.className = "product-card";

            card.innerHTML = `
                <img
                    src="${product.image}"
                    alt="${product.name}"
                    class="product-image"
                >

                <div class="product-info">
                    <span class="product-number">
                        #${product.id}
                    </span>

                    <h3>${product.name}</h3>

                    <p class="product-purchased">
                        Laczna ilosc kupien: ${product.purchased}
                    </p>

                    <div class="product-bottom">
                        <span class="product-price">
                            ${product.price}
                        </span>

                        <span class="product-details-label">
                            SZCZEGOŁY
                        </span>
                    </div>
                </div>
            `;

            card.addEventListener("click", function () {
                openProductModal(product);
            });

            productList.appendChild(card);
        });
    }

    // CATEGORY SELECTION

    categoryButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            categoryButtons.forEach(function (category) {
                category.classList.remove("active");
            });

            button.classList.add("active");

            selectedCategory = button.dataset.category;

            categoryTitle.textContent = selectedCategory;
            searchLabel.textContent =
                "Szukaj w kategorii: " + selectedCategory;

            searchInput.value = "";

            renderProducts();
        });
    });

    // SEARCH

    searchInput.addEventListener("input", function () {
        renderProducts();
    });

    // OPEN PRODUCT DETAILS

    function openProductModal(product) {

        modalImage.src = product.image;
        modalImage.alt = product.name;

        modalName.textContent = product.name;
        modalNumber.textContent = "#" + product.id;

        modalPrice.textContent = product.price;
        modalPurchased.textContent = product.purchased;
        modalGifted.textContent = product.giftedBy;

        modal.hidden = false;
    }

    // CLOSE MODAL

    function hideModal() {
        modal.hidden = true;
    }

    closeModal.addEventListener("click", hideModal);

    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            hideModal();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && !modal.hidden) {
            hideModal();
        }
    });

    // INITIAL VIEW

    renderProducts();

});
