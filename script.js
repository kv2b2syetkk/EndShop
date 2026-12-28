
document.addEventListener("DOMContentLoaded", () => {

    // ==============================
    // PRODUKTY
    // ==============================

    const products = [
        {
            id: "001",
            name: "Zloty blok",
            price: "5$",
            purchased: 0,
            gifted: "Brak",
            image: "gold-block.webp",
            category: "Glowki",
            subcategory: "Bloki (zwykle)"
        },
        {
            id: "002",
            name: "Blok TNT",
            price: "5$",
            purchased: 0,
            gifted: "Brak",
            image: "tnt-block.webp",
            category: "Glowki",
            subcategory: "Bloki (zwykle)"
        },
        {
            id: "003",
            name: "Blok trawy",
            price: "5$",
            purchased: 0,
            gifted: "Brak",
            image: "grass-block.webp",
            category: "Glowki",
            subcategory: "Bloki (zwykle)"
        },
        {
            id: "004",
            name: "Blok melona",
            price: "5$",
            purchased: 0,
            gifted: "Brak",
            image: "melon-full-block.webp",
            category: "Glowki",
            subcategory: "Owoce"
        },
        {
            id: "005",
            name: "Bala debowa",
            price: "5$",
            purchased: 0,
            gifted: "Brak",
            image: "oak-log.webp",
            category: "Glowki",
            subcategory: "Ogrod (drewno)"
        },
        {
            id: "006",
            name: "Dynia",
            price: "5$",
            purchased: 0,
            gifted: "Brak",
            image: "pumpkin.webp",
            category: "Glowki",
            subcategory: "Warzywa"
        },
        {
            id: "007",
            name: "Piec",
            price: "5$",
            purchased: 0,
            gifted: "Brak",
            image: "furnace.webp",
            category: "Glowki",
            subcategory: "Bloki (zwykle)"
        },
        {
            id: "008",
            name: "Stol rzemieslniczy",
            price: "5$",
            purchased: 0,
            gifted: "Brak",
            image: "crafting-table.webp",
            category: "Glowki",
            subcategory: "Bloki (zwykle)"
        },
        {
            id: "009",
            name: "Mala skrzynia",
            price: "5$",
            purchased: 0,
            gifted: "Brak",
            image: "normal-small-chest.webp",
            category: "Glowki",
            subcategory: "Bloki (zwykle)"
        },
        {
            id: "K001",
            name: "Blue Bear",
            price: "7$",
            purchased: 0,
            gifted: "Antek0905",
            image: "blue-bear.webp",
            category: "Kostiumy",
            subcategory: ""
        }
    ];

    // ==============================
    // PODKATEGORIE GLOWEK
    // ==============================

    const glowCategories = [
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
    // ELEMENTY STRONY
    // ==============================

    const welcome = document.getElementById("welcome");
    const categoriesSection = document.getElementById("categories");
    const enterButton = document.getElementById("enterButton");

    const categoryButtons = document.querySelectorAll(".category-card");

    const categoryTitle = document.getElementById("categoryTitle");
    const productList = document.getElementById("productList");

    const searchInput = document.getElementById("searchInput");

    const filterButton = document.getElementById("filterButton");
    const filterPanel = document.getElementById("filterPanel");
    const subcategoryFilter = document.getElementById("subcategoryFilter");

    const modal = document.getElementById("productModal");
    const closeModal = document.getElementById("closeModal");

    const modalImage = document.getElementById("modalImage");
    const modalNumber = document.getElementById("modalNumber");
    const modalName = document.getElementById("modalName");
    const modalPrice = document.getElementById("modalPrice");
    const modalPurchased = document.getElementById("modalPurchased");
    const modalGifted = document.getElementById("modalGifted");

    let activeCategory = "Glowki";

    // ==============================
    // WEJSCIE DO SKLEPU
    // ==============================

    if (enterButton) {
        enterButton.addEventListener("click", () => {
            if (welcome) welcome.style.display = "none";

            if (categoriesSection) {
                categoriesSection.style.display = "flex";
            }

            showCategory("Glowki");
        });
    }

    // ==============================
    // FILTRY
    // ==============================

    if (subcategoryFilter) {
        subcategoryFilter.innerHTML =
            '<option value="all">Wszystkie kategorie</option>';

        glowCategories.forEach(category => {
            const option = document.createElement("option");

            option.value = category;
            option.textContent = category;

            subcategoryFilter.appendChild(option);
        });
    }

    if (filterButton && filterPanel) {
        filterButton.addEventListener("click", () => {
            filterPanel.hidden = !filterPanel.hidden;
        });
    }

    // ==============================
    // WYBOR KATEGORII
    // ==============================

    categoryButtons.forEach(button => {
        button.addEventListener("click", () => {
            const category = button.dataset.category;

            if (!category) return;

            showCategory(category);
        });
    });

    function showCategory(category) {
        activeCategory = category;

        if (categoryTitle) {
            categoryTitle.textContent = category;
        }

        if (searchInput) {
            searchInput.value = "";
        }

        if (subcategoryFilter) {
            subcategoryFilter.value = "all";
        }

        if (filterButton) {
            filterButton.style.display =
                category === "Glowki" ? "block" : "none";
        }

        if (filterPanel) {
            filterPanel.hidden = true;
        }

        categoryButtons.forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.category === category
            );
        });

        renderProducts();
    }

    // ==============================
    // WYSWIETLANIE PRODUKTOW
    // ==============================

    function renderProducts() {
        if (!productList) return;

        productList.innerHTML = "";

        const search = searchInput
            ? searchInput.value.toLowerCase().trim()
            : "";

        const selectedSubcategory = subcategoryFilter
            ? subcategoryFilter.value
            : "all";

        const filteredProducts = products.filter(product => {

            const correctCategory =
                product.category === activeCategory;

            const correctSearch =
                product.name.toLowerCase().includes(search) ||
                product.id.toLowerCase().includes(search);

            const correctSubcategory =
                activeCategory !== "Glowki" ||
                selectedSubcategory === "all" ||
                product.subcategory === selectedSubcategory;

            return (
                correctCategory &&
                correctSearch &&
                correctSubcategory
            );
        });

        if (filteredProducts.length === 0) {
            productList.innerHTML = `
                <p class="no-products">
                    Nie znaleziono produktow.
                </p>
            `;
            return;
        }

        filteredProducts.forEach(product => {
            const card = document.createElement("div");

            card.className = "product-card";
            card.dataset.subcategory = product.subcategory;

            card.innerHTML = `
                <img
                    src="${product.image}"
                    alt="${product.name}"
                    onerror="this.style.display='none'"
                >

                <h3>${product.name}</h3>

                <p>${product.id}</p>

                <span>${product.price}</span>
            `;

            card.addEventListener("click", () => {
                openProduct(product);
            });

            productList.appendChild(card);
        });
    }

    // ==============================
    // WYSZUKIWARKA
    // ==============================

    if (searchInput) {
        searchInput.addEventListener("input", renderProducts);
    }

    if (subcategoryFilter) {
        subcategoryFilter.addEventListener(
            "change",
            renderProducts
        );
    }

    // ==============================
    // OKNO PRODUKTU
    // ==============================

    function openProduct(product) {
        if (!modal) return;

        if (modalImage) {
            modalImage.src = product.image;
            modalImage.alt = product.name;
        }

        if (modalNumber) {
            modalNumber.textContent = product.id;
        }

        if (modalName) {
            modalName.textContent = product.name;
        }

        if (modalPrice) {
            modalPrice.textContent = product.price;
        }

        if (modalPurchased) {
            modalPurchased.textContent = product.purchased;
        }

        if (modalGifted) {
            modalGifted.textContent = product.gifted;
        }

        modal.style.display = "flex";
    }

    // ==============================
    // ZAMYKANIE OKNA
    // ==============================

    function hideModal() {
        if (modal) {
            modal.style.display = "none";
        }
    }

    if (closeModal) {
        closeModal.addEventListener("click", hideModal);
    }

    if (modal) {
        modal.addEventListener("click", event => {
            if (event.target === modal) {
                hideModal();
            }
        });
    }

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            hideModal();
        }
    });

    // ==============================
    // START
    // ==============================

    showCategory("Glowki");

});
