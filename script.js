
document.addEventListener("DOMContentLoaded", () => {
    const products = [
        { id: "001", name: "Gold Block", image: "gold-block.webp", category: "Glowki", price: "5$", purchased: 0, giftedBy: "EndShop" },
        { id: "002", name: "TNT Block", image: "tnt-block.webp", category: "Glowki", price: "5$", purchased: 0, giftedBy: "EndShop" },
        { id: "003", name: "Grass Block", image: "grass-block.webp", category: "Glowki", price: "5$", purchased: 0, giftedBy: "EndShop" },
        { id: "004", name: "Melon Full Block", image: "melon-full-block.webp", category: "Glowki", price: "5$", purchased: 0, giftedBy: "EndShop" },
        { id: "005", name: "Oak Log", image: "oak-log.webp", category: "Glowki", price: "5$", purchased: 0, giftedBy: "EndShop" },
        { id: "006", name: "Pumpkin", image: "pumpkin.webp", category: "Glowki", price: "5$", purchased: 0, giftedBy: "EndShop" },
        { id: "007", name: "Furnace", image: "furnace.webp", category: "Glowki", price: "5$", purchased: 0, giftedBy: "EndShop" },
        { id: "008", name: "Crafting Table", image: "crafting-table.webp", category: "Glowki", price: "5$", purchased: 0, giftedBy: "EndShop" },
        { id: "009", name: "Normal Small Chest", image: "normal-small-chest.webp", category: "Glowki", price: "5$", purchased: 0, giftedBy: "EndShop" }
    ];

    let currentCategory = "Glowki";

    const productList = document.getElementById("productList");
    const categoryTitle = document.getElementById("categoryTitle");
    const searchInput = document.getElementById("searchInput");

    const modal = document.getElementById("productModal");
    const closeModal = document.getElementById("closeModal");

    const modalImage = document.getElementById("modalImage");
    const modalName = document.getElementById("modalName");
    const modalNumber = document.getElementById("modalNumber");
    const modalPrice = document.getElementById("modalPrice");
    const modalPurchased = document.getElementById("modalPurchased");
    const modalGifted = document.getElementById("modalGifted");

    function renderProducts() {
        const search = searchInput.value.toLowerCase().trim();

        const filteredProducts = products.filter(product => {
            const matchesCategory = product.category === currentCategory;
            const matchesSearch =
                product.name.toLowerCase().includes(search) ||
                product.id.includes(search);

            return matchesCategory && matchesSearch;
        });

        productList.innerHTML = "";

        if (filteredProducts.length === 0) {
            productList.innerHTML = `
                <p class="empty-message">Brak przedmiotów w tej kategorii.</p>
            `;
            return;
        }

        filteredProducts.forEach(product => {
            const card = document.createElement("div");
            card.className = "product-card";
            card.dataset.id = product.id;

            card.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>Numer: ${product.id}</p>
                <p>Kupienia: ${product.purchased}</p>
                <p>Cena: ${product.price}</p>
            `;

            productList.appendChild(card);
        });
    }

    document.querySelectorAll(".category").forEach(button => {
        button.addEventListener("click", () => {
            document.querySelectorAll(".category").forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            currentCategory = button.dataset.category;

            categoryTitle.textContent = button.textContent;
            searchInput.placeholder = `Szukaj w: ${button.textContent}...`;
            searchInput.value = "";

            renderProducts();
        });
    });

    searchInput.addEventListener("input", renderProducts);

    productList.addEventListener("click", event => {
        const card = event.target.closest(".product-card");

        if (!card) return;

        const product = products.find(item => item.id === card.dataset.id);

        if (!product) return;

        modalImage.src = product.image;
        modalImage.alt = product.name;
        modalName.textContent = product.name;
        modalNumber.textContent = `Numer: ${product.id}`;
        modalPrice.textContent = product.price;
        modalPurchased.textContent = product.purchased;
        modalGifted.textContent = product.giftedBy;

        modal.classList.add("open");
    });

    function hideModal() {
        modal.classList.remove("open");
    }

    closeModal.addEventListener("click", hideModal);

    modal.addEventListener("click", event => {
        if (event.target === modal) {
            hideModal();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            hideModal();
        }
    });

    renderProducts();
});
