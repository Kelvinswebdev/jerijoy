
// =========================
// JERIJOY PRODUCT DATABASE
// =========================

const products = [

    {
        name: "Chicken Thighs",
        category: "poultry",
        image: "pics/chicken-thighs.jpg"
    },

    {
        name: "Chicken Wings",
        category: "poultry",
        image: "pics/chicken-wings.jpg"
    },

    {
        name: "Chicken Drumsticks",
        category: "poultry",
        image: "pics/chicken-drumsticks.jpg"
    },

    {
        name: "Turkey Wings",
        category: "poultry",
        image: "pics/turkey-wings.jpg"
    },

    {
        name: "Whole Chicken",
        category: "poultry",
        image: "pics/whole-chicken.jpg"
    },

    {
        name: "Goat Meat",
        category: "meat",
        image: "pics/goat-meat.jpg"
    },

    {
        name: "Beef",
        category: "meat",
        image: "pics/beef.jpg"
    },

    {
        name: "Sausages",
        category: "meat",
        image: "pics/sausages.jpg"
    },

    {
        name: "Tilapia",
        category: "seafood",
        image: "pics/tilapia.jpg"
    },

    {
        name: "Mackerel",
        category: "seafood",
        image: "pics/mackerel.jpg"
    },

    {
        name: "Salmon",
        category: "seafood",
        image: "pics/salmon.jpg"
    }

];


// =========================
// ELEMENT SELECTORS
// =========================

const productGrid = document.getElementById("productGrid");

const filterButtons = document.querySelectorAll(".filter-btn");


// =========================
// WHATSAPP CONFIGURATION
// =========================

const whatsappNumber = "233XXXXXXXXX";


// =========================
// RENDER PRODUCTS
// =========================

function renderProducts(category = "all") {

    const filteredProducts = category === "all"
        ? products
        : products.filter(product =>
            product.category === category
        );

    productGrid.innerHTML = filteredProducts.map(product => {

        const message = encodeURIComponent(
            `Hello Jerijoy Freshpoint, I would like to enquire about ${product.name}.`
        );

        const whatsappLink =
            `https://wa.me/${whatsappNumber}?text=${message}`;

        const categoryName = {
            poultry: "Chicken & Poultry",
            meat: "Meat Products",
            seafood: "Fish & Seafood"
        };

        return `

            <article class="product-card">

                <div class="product-image">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                    >

                </div>

                <div class="product-info">

                    <span class="product-category">
                        ${categoryName[product.category]}
                    </span>

                    <h3>${product.name}</h3>

                    <a
                        href="${whatsappLink}"
                        class="product-order"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Enquire About Product ↗
                    </a>

                </div>

            </article>

        `;

    }).join("");

}


// =========================
// CATEGORY FILTERING
// =========================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Activate selected button
        button.classList.add("active");

        // Render selected category
        renderProducts(button.dataset.filter);

    });

});


// =========================
// INITIALISE PRODUCTS
// =========================

renderProducts();
