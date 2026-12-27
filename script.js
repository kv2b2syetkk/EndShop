
document.addEventListener("DOMContentLoaded", function () {

    // PRODUCT DATABASE

    const products = [
        {
            id: "001",
            name: "Gold Block",
            image: "gold-block.webp",
            category: "Glowki",
            price: "5$",
            purchased: 0,
            giftedBy: "EndShop"
        },
        {
            id: "002",
            name: "TNT Block",
            image: "tnt-block.webp",
            category: "Glowki",
            price: "5$",
            purchased: 0,
            giftedBy: "EndShop"
        },
        {
            id: "003",
            name: "Grass Block",
            image: "grass-block.webp",
            category: "Glowki",
            price: "5$",
            purchased: 0,
            giftedBy: "EndShop"
        },
        {
            id: "004",
            name: "Melon Full Block",
            image: "melon-full-block.webp",
            category: "Glowki",
            price: "5$",
            purchased: 0,
            giftedBy: "EndShop"
        },
        {
            id: "005",
            name: "Oak Log",
            image: "oak-log.webp",
            category: "Glowki",
            price: "5$",
            purchased: 0,
            giftedBy: "EndShop"
        },
        {
            id: "006",
            name: "Pumpkin",
            image: "pumpkin.webp",
            category: "Glowki",
            price: "5$",
            purchased: 0,
            giftedBy: "EndShop"
        },
        {
            id: "007",
            name: "Furnace",
            image: "furnace.webp",
            category: "Glowki",
            price: "5$",
            purchased: 0,
            giftedBy: "EndShop"
        },
        {
            id: "008",
            name: "Crafting Table",
            image: "crafting-table.webp",
            category: "Glowki",
            price: "5$",
            purchased: 0,
            giftedBy: "EndShop"
        },
        {
            id: "009",
            name: "Normal Small Chest",
            image: "normal-small-chest.webp",
            category: "Glowki",
            price: "5$",
            purchased: 0,
            giftedBy: "EndShop"
        }
    ];

    // ELEMENTS

    const welcome = document.getElementById("welcome");
    const enterButton = document.getElementById("enterButton");
    const shop = document.getElementById("categories");

    const productList = document.getElementById("productList");
    const categoryTitle = document.getElementById("categoryTitle");
    const searchInput = document.getElementById("searchInput");
    const searchLabel = document.getElementById("searchLabel");

    const modal = document.getElementById("productModal");
    const closeModalButton = document.getElementById("closeModal");

    let currentCategory = "Glowki";

    // ENTER SHOP

    enterButton.addEventListener("click", function () {
        welcome.hidden = true;
        shop.hidden = false;

        renderProducts();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    // RENDER PRODUCTS

    function renderProducts() {
        const query = searchInput.value.trim().toLowerCase();

        const filteredProducts = products.filter(function (product) {
            const correctCategory = product.category === currentCategory;

            const correctSearch =
                product.name.toLowerCase().includes(query) ||
                product.id.includes(query);

            return correctCategory && correctSearch;
        });

        productList.innerHTML = "";

        if (filteredProducts.length === 0) {
            productList.innerHTML = `
                <div class="empty-products">
                    <span>📦</span>
                    <h3>NO PRODUCTS FOUND</h3>
                    <p>There are no items in this category yet.</p>
                </div>
            `;
            return;
        }

        filteredProducts.forEach(function (product) {

            const card = document.createElement("article");
            card.className = "product-card";

            card.innerHTML = `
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
                        Total purchases: ${product.purchased}
                    </p>

                    <div class="product-bottom">
                        <span class="product-price">
                            ${product.price}
                        </span>

                        <span class="product-details-label">
                            DETAILS ↗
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

    // CATEGORY BUTTONS

    const categoryButtons = document.querySelectorAll(".category-card");

    categoryButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            categoryButtons.forEach(function (item) {
                item.classList.remove("active");
            });

            button.classList.add("active");

            currentCategory = button.dataset.category;

            categoryTitle.textContent = button.textContent.trim();
            searchLabel.textContent = "Search in: " + currentCategory;

            searchInput.value = "";

            renderProducts();
        });

    });

    // SEARCH

    searchInput.addEventListener("input", function () {
        renderProducts();
    });

    // OPEN PRODUCT MODAL

    function openProductModal(product) {

        document.getElementById("modalImage").src = product.image;
        document.getElementById("modalImage").alt = product.name;

        document.getElementById("modalName").textContent = product.name;
        document.getElementById("modalNumber").textContent = "Number: " + product.id;

        document.getElementById("modalPrice").textContent = product.price;
        document.getElementById("modalPurchased").textContent = product.purchased;
        document.getElementById("modalGifted").textContent = product.giftedBy;

        modal.hidden = false;
    }

    // CLOSE PRODUCT MODAL

    function closeProductModal() {
        modal.hidden = true;
    }

    closeModalButton.addEventListener("click", closeProductModal);

    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            closeProductModal();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeProductModal();
        }
    });

    // INITIAL RENDER

    renderProducts();

});
