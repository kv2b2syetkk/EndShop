
document.addEventListener("DOMContentLoaded", function () {

    const products = [
        { id: "001", name: "Gold Block", image: "gold-block.webp", price: "5$", purchased: 0, giftedBy: "EndShop" },
        { id: "002", name: "TNT Block", image: "tnt-block.webp", price: "5$", purchased: 0, giftedBy: "EndShop" },
        { id: "003", name: "Grass Block", image: "grass-block.webp", price: "5$", purchased: 0, giftedBy: "EndShop" },
        { id: "004", name: "Melon Full Block", image: "melon-full-block.webp", price: "5$", purchased: 0, giftedBy: "EndShop" },
        { id: "005", name: "Oak Log", image: "oak-log.webp", price: "5$", purchased: 0, giftedBy: "EndShop" },
        { id: "006", name: "Pumpkin", image: "pumpkin.webp", price: "5$", purchased: 0, giftedBy: "EndShop" },
        { id: "007", name: "Furnace", image: "furnace.webp", price: "5$", purchased: 0, giftedBy: "EndShop" },
        { id: "008", name: "Crafting Table", image: "crafting-table.webp", price: "5$", purchased: 0, giftedBy: "EndShop" },
        { id: "009", name: "Normal Small Chest", image: "normal-small-chest.webp", price: "5$", purchased: 0, giftedBy: "EndShop" }
    ];

    let currentCategory = "Glowki";

    const welcome = document.getElementById("welcome");
    const enterButton = document.getElementById("enterButton");
    const shop = document.getElementById("categories");
    const productList = document.getElementById("productList");
    const categoryTitle = document.getElementById("categoryTitle");
    const searchInput = document.getElementById("searchInput");
    const searchLabel = document.getElementById("searchLabel");

    // WEJŚCIE DO SKLEPU

    enterButton.addEventListener("click", function () {
        welcome.hidden = true;
        shop.hidden = false;
        renderProducts();
        window.scrollTo(0, 0);
    });

    // WYŚWIETLANIE PRODUKTÓW

    function renderProducts() {
        const query = searchInput.value.trim().toLowerCase();

        const filtered = currentCategory === "Glowki"
            ? products.filter(product =>
                product.name.toLowerCase().includes(query) ||
                product.id.includes(query)
            )
            : [];

        productList.innerHTML = "";

        if (filtered.length === 0) {
            productList.innerHTML = `
                <div class="empty-products">
                    <span>📦</span>
                    <h3>BRAK PRODUKTÓW</h3>
                    <p>W tej kategorii nie ma jeszcze produktów.</p>
                </div>
            `;
            return;
        }

        filtered.forEach(product => {
            const card = document.createElement("article");
            card.className = "product-card";

            card.innerHTML = `
                <img class="product-image" src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <span class="product-number">#${product.id}</span>
                    <h3>${product.name}</h3>
                    <p class="product-purchased">
                        Łączna ilość kupień: ${product.purchased}
                    </p>
                    <div class="product-bottom">
                        <span class="product-price">${product.price}</span>
                        <span class="product-number">SZCZEGÓŁY ↗</span>
                    </div>
                </div>
            `;

            card.addEventListener("click", function () {
                openDetails(product);
            });

            productList.appendChild(card);
        });
    }

    // KATEGORIE

    document.querySelectorAll(".category-card").forEach(button => {
        button.addEventListener("click", function () {
            document.querySelectorAll(".category-card").forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            currentCategory = button.dataset.category;
            categoryTitle.textContent = button.textContent.trim();
            searchLabel.textContent = "Szukaj w: " + currentCategory;
            searchInput.value = "";

            renderProducts();
        });
    });

    searchInput.addEventListener("input", renderProducts);

    // SZCZEGÓŁY PRODUKTU

    function openDetails(product) {
        let modal = document.getElementById("productModal");

        if (!modal) {
            modal = document.createElement("div");
            modal.id = "productModal";

            modal.innerHTML = `
                <div class="modal-content">
                    <button id="closeModal">✕</button>
                    <img id="modalImage" alt="">
                    <h2 id="modalName"></h2>
                    <p id="modalNumber"></p>
                    <div class="details">
                        <p>Cena: <span id="modalPrice"></span></p>
                        <p>Łączna ilość kupień: <span id="modalPurchased"></span></p>
                        <p>Podarowane przez: <span id="modalGifted"></span></p>
                    </div>
                </div>
            `;

            modal.style.cssText = `
                position: fixed;
                inset: 0;
                z-index: 1000;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 20px;
                background: rgba(0,0,0,0.85);
            `;

            document.body.appendChild(modal);

            const content = modal.querySelector(".modal-content");

            content.style.cssText = `
                position: relative;
                width: 420px;
                max-width: 100%;
                padding: 30px;
                text-align: center;
                background: #211333;
                border: 2px solid #a855f7;
                border-radius: 12px;
                color: white;
            `;

            modal.querySelector("#closeModal").style.cssText = `
                position: absolute;
                top: 10px;
                right: 12px;
                background: none;
                border: none;
                color: white;
                font-size: 25px;
                cursor: pointer;
            `;

            modal.querySelector("#closeModal").addEventListener("click", closeDetails);

            modal.addEventListener("click", function (event) {
                if (event.target === modal) closeDetails();
            });
        }

        modal.querySelector("#modalImage").src = product.image;
        modal.querySelector("#modalImage").alt = product.name;
        modal.querySelector("#modalName").textContent = product.name;
        modal.querySelector("#modalNumber").textContent = "Numer: " + product.id;
        modal.querySelector("#modalPrice").textContent = product.price;
        modal.querySelector("#modalPurchased").textContent = product.purchased;
        modal.querySelector("#modalGifted").textContent = product.giftedBy;

        modal.style.display = "flex";
    }

    function closeDetails() {
        const modal = document.getElementById("productModal");

        if (modal) {
            modal.style.display = "none";
        }
    }

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeDetails();
        }
    });

    renderProducts();

});
