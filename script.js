
document.addEventListener("DOMContentLoaded", () => {

    // PRODUKTY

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

    // 45 PODKATEGORII

    const subcategories = [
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

    // ELEMENTY HTML

    const welcome = document.getElementById("welcome");
    const shop = document.getElementById("categories");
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

    // OTWIERANIE SKLEPU

    enterButton.addEventListener("click", () => {
        welcome.hidden = true;
        shop.hidden = false;
        showCategory("Glowki");
    });

    // UZUPELNIANIE LISTY FILTROW

    subcategories.forEach(category => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        subcategoryFilter.appendChild(option);
    });

    // OTWIERANIE FILTROW

    filterButton.addEventListener("click", () => {
        filterPanel.hidden = !filterPanel.hidden;
    });

    // ZMIANA KATEGORII

    categoryButtons.forEach(button => {
        button.addEventListener("click", () => {
            showCategory(button.dataset.category);
        });
    });

    function showCategory(category) {
        activeCategory = category;

        categoryTitle.textContent = category;

        searchInput.value = "";
        subcategoryFilter.value = "all";

        filterButton.hidden = category !== "Glowki";
        filterPanel.hidden = true;

        categoryButtons.forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.category === category
            );
        });

        renderProducts();
    }

    // WYSWIETLANIE PRODUKTOW

    function renderProducts() {
        productList.innerHTML = "";

        const search = searchInput.value.toLowerCase().trim();
        const selectedSubcategory = subcategoryFilter.value;

        const filtered = products.filter(product => {
            const matchesCategory =
                product.category === activeCategory;

            const matchesSearch =
                product.name.toLowerCase().includes(search) ||
                product.id.toLowerCase().includes(search);

            const matchesSubcategory =
                activeCategory !== "Glowki" ||
                selectedSubcategory === "all" ||
                product.subcategory === selectedSubcategory;

            return matchesCategory &&
                matchesSearch &&
                matchesSubcategory;
        });

        if (filtered.length === 0) {
            const empty = document.createElement("p");
            empty.className = "empty-message";
            empty.textContent = "Nie znaleziono produktow.";
            productList.appendChild(empty);
            return;
        }

        filtered.forEach(product => {
            const card = document.createElement("article");
            card.className = "product-card";
            card.dataset.subcategory = product.subcategory;

            const image = document.createElement("img");
            image.src = product.image;
            image.alt = product.name;

            image.onerror = () => {
                image.style.display = "none";
            };

            const name = document.createElement("h3");
            name.textContent = product.name;

            const number = document.createElement("p");
            number.textContent = product.id;

            const price = document.createElement("span");
            price.textContent = product.price;

            const detailsButton = document.createElement("button");
            detailsButton.className = "details-btn";
            detailsButton.textContent = "Zobacz szczegoly";

            detailsButton.addEventListener("click", () => {
                openProduct(product);
            });

            card.addEventListener("click", () => {
                openProduct(product);
            });

            card.append(
                image,
                name,
                number,
                price,
                detailsButton
            );

            productList.appendChild(card);
        });
    }

    // WYSZUKIWARKA

    searchInput.addEventListener("input", renderProducts);

    // FILTROWANIE PODKATEGORII

    subcategoryFilter.addEventListener("change", renderProducts);

    // SZCZEGOLY PRODUKTU

    function openProduct(product) {
        modalImage.src = product.image;
        modalImage.alt = product.name;

        modalNumber.textContent = product.id;
        modalName.textContent = product.name;
        modalPrice.textContent = product.price;
        modalPurchased.textContent = product.purchased;
        modalGifted.textContent = product.gifted;

        modal.hidden = false;
    }

    // ZAMYKANIE OKNA

    function hideModal() {
        modal.hidden = true;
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

    // START

    showCategory("Glowki");

});
