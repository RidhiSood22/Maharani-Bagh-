
// ==================================================
// AURELIA BOUTIQUE — EDITORIAL WEBSITE FUNCTIONALITY
// ==================================================


// 01 — LOAD BUSINESS CONFIGURATION

const config = window.STORE_CONFIG;


// ==================================================
// 02 — PRODUCT COLLECTION
// ==================================================

const products = [

    {
        name: "Red Bridal Lehenga",
        category: "Bridal",
        description: "A statement bridal look with intricate detailing.",
        image: "images/hero-red-bridal.png"
    },

    {
        name: "Pink Ethnic Suit",
        category: "Suits",
        description: "Soft tones and graceful ethnic styling.",
        image: "images/pink-suit.png"
    },

    {
        name: "Blue Embroidered Suit",
        category: "Suits",
        description: "A beautiful traditional blue ensemble.",
        image: "images/blue-suit.png"
    },

    {
        name: "Navy Blue Lehenga",
        category: "Lehengas",
        description: "An elegant statement silhouette.",
        image: "images/navy-lehenga.png"
    },

    {
        name: "Ice Blue Lehenga",
        category: "Lehengas",
        description: "A delicate light blue designer look.",
        image: "images/ice-blue-lehenga.png"
    },

    {
        name: "Silver Designer Lehenga",
        category: "Lehengas",
        description: "A refined silver-toned ensemble.",
        image: "images/silver-lehenga.png"
    },

    {
        name: "Green Embroidered Outfit",
        category: "Suits",
        description: "An expressive traditional green ensemble.",
        image: "images/green-suit.png"
    },

    {
        name: "Red Bridal Collection",
        category: "Bridal",
        description: "Traditional bridal colour with beautiful details.",
        image: "images/red-bride.png"
    },

    {
        name: "Pink Bridal Collection",
        category: "Bridal",
        description: "A romantic pink bridal ensemble.",
        image: "images/pink-bride.png"
    },

    {
        name: "Red Lehenga Display",
        category: "Lehengas",
        description: "A beautifully presented red bridal design.",
        image: "images/mannequin-red.png"
    }

];


// ==================================================
// 03 — SAFE TEXT HANDLING
// ==================================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function(character) {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];

    });

}


// ==================================================
// 04 — WHATSAPP CONNECTION
// ==================================================

function openWhatsApp(message) {

    const phone = config.whatsappNumber.replace(/\D/g, "");

    if (!phone || phone.length < 10) {

        alert("Please check the WhatsApp number in config.js.");

        return;

    }

    const whatsappURL =
        "https://wa.me/" +
        phone +
        "?text=" +
        encodeURIComponent(message);

    window.open(
        whatsappURL,
        "_blank",
        "noopener,noreferrer"
    );

}


// ==================================================
// 05 — PRODUCT CATALOGUE DISPLAY
// ==================================================

const productGrid =
    document.getElementById("productGrid");


function displayProducts(category = "All", search = "") {

    const filteredProducts = products.filter(function(product) {

        const matchesCategory =
            category === "All" ||
            product.category === category;

        const searchTerm = search.toLowerCase().trim();

        const searchableText = (
            product.name + " " +
            product.category + " " +
            product.description
        ).toLowerCase();

        const matchesSearch =
            searchableText.includes(searchTerm);

        return matchesCategory && matchesSearch;

    });


    if (filteredProducts.length === 0) {

        productGrid.innerHTML = `
            <p class="no-products">
                No pieces found in this selection.
                Please explore another collection.
            </p>
        `;

        return;

    }


    productGrid.innerHTML = filteredProducts.map(function(product) {

        const name = escapeHTML(product.name);
        const categoryName = escapeHTML(product.category);
        const description = escapeHTML(product.description);
        const image = escapeHTML(product.image);

        return `

            <article class="product-card">

                <div class="product-image-wrap">

                    <img
                        src="${image}"
                        class="product-image"
                        alt="${name}"
                        loading="lazy"
                    >

                </div>

                <div class="product-info">

                    <p class="product-category">
                        ${categoryName}
                    </p>

                    <h3>${name}</h3>

                    <p class="product-description">
                        ${description}
                    </p>

                    <button
                        type="button"
                        class="product-enquire"
                        data-product="${products.indexOf(product)}"
                    >
                        ENQUIRE ABOUT THIS LOOK
                        <span>↗</span>
                    </button>

                </div>

            </article>

        `;

    }).join("");

}


// Initial product display
displayProducts();


// ==================================================
// 06 — PRODUCT ENQUIRIES
// ==================================================

productGrid.addEventListener("click", function(event) {

    const button = event.target.closest(".product-enquire");

    if (!button) {
        return;
    }

    const productIndex = Number(button.dataset.product);

    const product = products[productIndex];

    if (!product) {
        return;
    }

    const message =

        "Hello " + config.boutiqueName + "!\n\n" +

        "I would like to enquire about:\n\n" +

        "Collection: " + product.name + "\n" +

        "Category: " + product.category + "\n\n" +

        "Please share more details and availability.";

    openWhatsApp(message);

});


// ==================================================
// 07 — COLLECTION FILTERS
// ==================================================

const filterButtons =
    document.querySelectorAll(".filter-btn");


filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(item) {

            item.classList.remove("active");

        });

        button.classList.add("active");

        const category = button.dataset.filter;

        const search =
            document.getElementById("productSearch").value;

        displayProducts(category, search);

    });

});


// Category tiles also activate the relevant filters.

document.querySelectorAll("[data-category-link]").forEach(function(link) {

    link.addEventListener("click", function() {

        const category = this.dataset.categoryLink;

        const filterButton = document.querySelector(
            `.filter-btn[data-filter="${category}"]`
        );

        if (filterButton) {
            filterButton.click();
        }

    });

});


// ==================================================
// 08 — SEARCH
// ==================================================

const productSearch =
    document.getElementById("productSearch");


productSearch.addEventListener("input", function() {

    const activeButton =
        document.querySelector(".filter-btn.active");

    const category = activeButton
        ? activeButton.dataset.filter
        : "All";

    displayProducts(category, this.value);

});


// ==================================================
// 09 — MOBILE NAVIGATION
// ==================================================

const menuToggle =
    document.getElementById("menuToggle");

const nav =
    document.getElementById("nav");


function closeMenu() {

    nav.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

}


menuToggle.addEventListener("click", function() {

    const isOpen = nav.classList.toggle("active");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


nav.querySelectorAll("a").forEach(function(link) {

    link.addEventListener("click", closeMenu);

});


// Close the menu when the screen becomes wider.

window.addEventListener("resize", function() {

    if (window.innerWidth > 700) {
        closeMenu();
    }

});


// ==================================================
// 10 — HEADER SCROLL EFFECT
// ==================================================

const header =
    document.getElementById("header");


window.addEventListener("scroll", function() {

    header.classList.toggle(
        "scrolled",
        window.scrollY > 30
    );

}, { passive: true });


// ==================================================
// 11 — APPOINTMENT DATE
// ==================================================

function getLocalDate() {

    const now = new Date();

    const year = now.getFullYear();

    const month = String(now.getMonth() + 1).padStart(2, "0");

    const day = String(now.getDate()).padStart(2, "0");

    return year + "-" + month + "-" + day;

}


const appointmentDate =
    document.getElementById("appointmentDate");

appointmentDate.min = getLocalDate();


// ==================================================
// 12 — APPOINTMENT FORM
// ==================================================

const appointmentForm =
    document.getElementById("appointmentForm");


appointmentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
        document.getElementById("customerName").value.trim();

    const customerPhone =
        document.getElementById("customerPhone").value.trim();

    const date =
        appointmentDate.value;

    const time =
        document.getElementById("appointmentTime").value;

    const occasion =
        document.getElementById("occasion").value;

    const requirements =
        document.getElementById("requirements").value.trim();


    if (!name || !customerPhone || !date || !time || !occasion) {

        alert("Please complete all required fields.");

        return;

    }


    if (date < getLocalDate()) {

        alert("Please select a valid future date.");

        return;

    }


    const message =

        "Hello " + config.boutiqueName + "!\n\n" +

        "I would like to request a boutique appointment.\n\n" +

        "Customer name: " + name + "\n" +

        "Customer phone: " + customerPhone + "\n" +

        "Preferred date: " + date + "\n" +

        "Preferred time: " + time + "\n" +

        "Occasion: " + occasion + "\n" +

        "Additional requirements: " +
        (requirements || "Not specified") +

        "\n\nPlease let me know about availability.";

    openWhatsApp(message);

});


// ==================================================
// 13 — GALLERY LIGHTBOX
// ==================================================

const galleryImages =
    document.querySelectorAll(".gallery-image");

const lightbox =
    document.getElementById("lightbox");

const lightboxImage =
    document.getElementById("lightboxImage");

const closeLightbox =
    document.getElementById("closeLightbox");


galleryImages.forEach(function(image) {

    image.addEventListener("click", function() {

        lightboxImage.src = this.src;

        lightboxImage.alt = this.alt;

        lightbox.classList.add("show");

        document.body.style.overflow = "hidden";

    });

});


function hideLightbox() {

    lightbox.classList.remove("show");

    document.body.style.overflow = "";

}


closeLightbox.addEventListener("click", hideLightbox);


lightbox.addEventListener("click", function(event) {

    if (event.target === lightbox) {
        hideLightbox();
    }

});


document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        hideLightbox();
    }

});


// ==================================================
// 14 — CONTACT INFORMATION
// ==================================================

const storeAddress =
    document.getElementById("storeAddress");

const storePhone =
    document.getElementById("storePhone");

const storeHours =
    document.getElementById("storeHours");


storeAddress.textContent = config.address;

storePhone.textContent = config.phoneDisplay;

storePhone.href =
    "tel:+" + config.whatsappNumber.replace(/\D/g, "");

storeHours.textContent = config.hours;


// ==================================================
// 15 — GENERAL WHATSAPP LINKS
// ==================================================

function getWhatsAppLink() {

    const phone = config.whatsappNumber.replace(/\D/g, "");

    const message =
        "Hello " + config.boutiqueName +
        "! I would like to know more about your collections.";

    return "https://wa.me/" +
        phone +
        "?text=" +
        encodeURIComponent(message);

}


document.getElementById("contactWhatsapp").href =
    getWhatsAppLink();

document.getElementById("floatingWhatsapp").href =
    getWhatsAppLink();


// ==================================================
// 16 — GOOGLE MAPS
// ==================================================

document.getElementById("mapLink").href =

    "https://www.google.com/maps/search/?api=1&query=" +

    encodeURIComponent(config.mapSearch);


// ==================================================
// 17 — INSTAGRAM
// ==================================================

document.querySelectorAll('a[href*="instagram.com"]').forEach(

    function(link) {

        link.href = config.instagram;

    }

);


// ==================================================
// 18 — FOOTER
// ==================================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ==================================================
// 19 — WEBSITE LOAD CONFIRMATION
// ==================================================

console.log(
    "Aurelia Boutique — Luxury Editorial Website Loaded Successfully"
);

