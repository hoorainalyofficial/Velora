



// Product Modal

const productDetails = {

    1: {
        description: "An elegant satin maxi dress with a flowing silhouette, perfect for evening parties, weddings, and special occasions.",
        image: "images/products/product-1.png",
        colorImages: {
            Black: "images/products/product-1-black.png",
            Champagne: "images/products/product-1-champagne.png",
            Emerald: "images/products/product-1-emerald.png",
            Navy: "images/products/product-1-navy.png",
            Burgundy: "images/products/product-1-burgundy.png",
            "Dusty Rose": "images/products/product-1-pink.png"
        },
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Black", "Champagne", "Emerald", "Navy", "Burgundy", "Dusty Rose"]
    },

    2: {
        description: "A luxurious silk wrap top designed with a flattering fit that pairs beautifully with skirts or tailored trousers.",
        image: "images/products/product-2.png",
        colorImages: {
            White: "images/products/product-2-white.png",
            Black: "images/products/product-2-black.png",
            Champagne: "images/products/product-2-champagne.png",
            Olive: "images/products/product-2-olive.png",
            "Blush Pink": "images/products/product-2-blush-pink.png",
            "Sky Blue": "images/products/product-2-sky-blue.png"
        },
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["White", "Black", "Champagne", "Olive", "Blush Pink", "Sky Blue"]
    },

    3: {
        description: "Premium leather handbag with a spacious interior and timeless design for everyday elegance.",
        image: "images/products/product-3.png",
        colorImages: {
            Black: "images/products/product-3-black.png",
            Brown: "images/products/product-3-brown.png",
            Tan: "images/products/product-3-tan.png",
            Cream: "images/products/product-3-cream.png",
            Burgundy: "images/products/product-3-burgundy.png",
            Olive: "images/products/product-3-olive.png"
        },
        sizes: ["One Size"],
        colors: ["Black", "Brown", "Tan", "Cream", "Burgundy", "Olive"]
    },

    4: {
        description: "An oversized tailored blazer that adds a sophisticated touch to both casual and formal outfits.",
        image: "images/products/product-4.png",
        colorImages: {
            Black: "images/products/product-4-black.png",
            Beige: "images/products/product-4-beige.png",
            Grey: "images/products/product-4-grey.png",
            White: "images/products/product-4-white.png",
            Camel: "images/products/product-4-camel.png",
            Navy: "images/products/product-4-navy.png"
        },
        sizes: ["S", "M", "L", "XL"],
        colors: ["Black", "Beige", "Grey", "White", "Camel", "Navy"]
    },

    5: {
        description: "A lightweight floral midi dress crafted for effortless summer style with a graceful flowing fit.",
        image: "images/products/product-5.png",
        colorImages: {
            "Floral Pink": "images/products/product-5-floral-pink.png",
            Lavender: "images/products/product-5-lavender.png",
            "Sky Blue": "images/products/product-5-sky-blue.png",
            White: "images/products/product-5-white.png",
            Yellow: "images/products/product-5-yellow.png",
            Mint: "images/products/product-5-mint.png"
        },

        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Floral Pink", "Lavender", "Sky Blue", "White", "Yellow", "Mint"]
    },

    6: {
        description: "A compact crossbody bag with a modern silhouette, ideal for everyday essentials and casual outings.",
        image: "images/products/product-6.png",
        sizes: ["One Size"],
        colors: ["Black", "Cream", "Brown", "Pink", "White", "Olive"]
    },

    7: {
        description: "A premium longline coat featuring a clean tailored finish that delivers warmth with timeless elegance.",
        image: "images/products/product-7.png",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Black", "Camel", "Grey", "Navy", "Cream", "Brown"]
    },

    8: {
        description: "A breathable linen shirt designed for relaxed everyday comfort with a polished premium look.",
        image: "images/products/product-8.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["White", "Beige", "Olive", "Blue", "Pink", "Black"]
    },

    9: {
        description: "Elegant pearl chain handbag featuring a luxurious finish that complements both formal and casual looks.",
        image: "images/products/product-9.png",
        sizes: ["One Size"],
        colors: ["White", "Black", "Cream", "Pink", "Gold", "Silver"]
    },

    10: {
        description: "Soft ribbed knit top offering a comfortable stretch fit that's perfect for everyday styling.",
        image: "images/products/product-10.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Black", "White", "Beige", "Olive", "Brown", "Wine"]
    },
    11: {
        description: "A beautifully pleated midi dress with a graceful flowing silhouette, perfect for brunches, office events, and elegant evenings.",
        image: "images/products/product-11.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Black", "Dusty Rose", "Sage Green", "Navy", "Champagne", "Lavender"]
    },

    12: {
        description: "A timeless classic trench coat crafted with a structured fit that adds sophistication to every outfit.",
        image: "images/products/product-12.png",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Beige", "Black", "Camel", "Olive", "Grey", "Navy"]
    },

    13: {
        description: "A spacious luxury tote bag designed for work, travel, and everyday elegance with premium craftsmanship.",
        image: "images/products/product-13.png",
        sizes: ["One Size"],
        colors: ["Black", "Brown", "Cream", "Burgundy", "Taupe", "Olive"]
    },

    14: {
        description: "An elegant satin blouse with a silky finish that pairs beautifully with skirts, trousers, or jeans.",
        image: "images/products/product-14.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["White", "Champagne", "Black", "Blush Pink", "Olive", "Sky Blue"]
    },

    15: {
        description: "A charming floral summer dress made from lightweight fabric for comfortable all-day wear.",
        image: "images/products/product-15.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Pink Floral", "Blue Floral", "Yellow Floral", "White Floral", "Lavender", "Mint"]
    },

    16: {
        description: "A minimal crossbody bag featuring a sleek silhouette that's perfect for carrying everyday essentials.",
        image: "images/products/product-16.png",
        sizes: ["One Size"],
        colors: ["Black", "Brown", "Cream", "White", "Olive", "Pink"]
    },

    17: {
        description: "Elegant pearl earrings with a minimal design that effortlessly elevate both casual and formal looks.",
        image: "images/products/product-17.png",
        sizes: ["One Size"],
        colors: ["White Pearl", "Gold", "Silver", "Rose Gold", "Black Pearl", "Champagne"]
    },

    18: {
        description: "A soft cotton puff sleeve blouse offering breathable comfort with a feminine and timeless style.",
        image: "images/products/product-18.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["White", "Pink", "Blue", "Beige", "Black", "Sage Green"]
    },

    19: {
        description: "A luxurious velvet evening gown designed with an elegant silhouette for formal dinners and special occasions.",
        image: "images/products/product-19.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Black", "Emerald", "Wine", "Navy", "Royal Blue", "Plum"]
    },

    20: {
        description: "A premium shoulder bag featuring an elegant gold chain strap and spacious interior for modern luxury styling.",
        image: "images/products/product-20.png",
        sizes: ["One Size"],
        colors: ["Black", "White", "Cream", "Brown", "Burgundy", "Olive"]
    },
    21: {
        description: "A premium cropped tweed jacket with elegant tailoring and gold-tone button accents, perfect for polished day-to-evening looks.",
        image: "images/products/product-21.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Black", "White", "Beige", "Pink", "Grey", "Navy"]
    },

    22: {
        description: "Soft lace sleeve blouse crafted from lightweight fabric for a graceful and feminine everyday style.",
        image: "images/products/product-22.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["White", "Black", "Blush", "Blue", "Beige", "Lavender"]
    },

    23: {
        description: "Elegant velvet evening dress with a luxurious finish, designed to make every special occasion unforgettable.",
        image: "images/products/product-23.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Black", "Emerald", "Burgundy", "Navy", "Wine", "Purple"]
    },

    24: {
        description: "Classic gold hoop earrings with a timeless design that complements both casual and formal outfits.",
        image: "images/products/product-24.png",
        sizes: ["One Size"],
        colors: ["Gold", "Rose Gold", "Silver"]
    },

    25: {
        description: "Modern cropped leather jacket made from premium faux leather with a sleek fitted silhouette.",
        image: "images/products/product-25.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Black", "Brown", "Cream", "Olive", "Burgundy", "White"]
    },

    26: {
        description: "Relaxed oversized cotton shirt offering breathable comfort and effortless everyday elegance.",
        image: "images/products/product-26.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["White", "Sky Blue", "Pink", "Beige", "Olive", "Black"]
    },

    27: {
        description: "Luxury shoulder bag featuring premium craftsmanship, spacious storage, and sophisticated styling.",
        image: "images/products/product-27.png",
        sizes: ["One Size"],
        colors: ["Black", "Brown", "Cream", "Beige", "Tan", "White"]
    },

    28: {
        description: "A glamorous one shoulder gown designed with flowing fabric and an elegant silhouette for evening events.",
        image: "images/products/product-28.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Black", "Emerald", "Red", "Navy", "Champagne", "Wine"]
    },

    29: {
        description: "Tailored double-breasted blazer with structured shoulders and a sophisticated modern fit.",
        image: "images/products/product-29.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Black", "Grey", "Beige", "White", "Navy", "Camel"]
    },

    30: {
        description: "Luxury wrist watch crafted with premium stainless steel and an elegant minimalist dial.",
        image: "images/products/product-30.png",
        sizes: ["One Size"],
        colors: ["Gold", "Silver", "Rose Gold", "Black"]
    },
    31: {
        description: "A quilted shoulder bag with elegant stitching and a timeless silhouette, perfect for both casual and formal styling.",
        image: "images/products/product-31.png",
        sizes: ["One Size"],
        colors: ["Black", "Cream", "White", "Beige", "Brown", "Pink"]
    },

    32: {
        description: "A luxurious velvet evening dress featuring a graceful silhouette for weddings, parties, and elegant occasions.",
        image: "images/products/product-32.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Black", "Burgundy", "Emerald", "Navy", "Wine", "Purple"]
    },

    33: {
        description: "A premium silk cami with a soft satin finish, offering effortless elegance for everyday and evening wear.",
        image: "images/products/product-33.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["White", "Black", "Champagne", "Pink", "Olive", "Navy"]
    },

    34: {
        description: "A stylish chain purse with gold hardware, combining luxury craftsmanship with everyday practicality.",
        image: "images/products/product-34.png",
        sizes: ["One Size"],
        colors: ["Black", "White", "Cream", "Beige", "Brown", "Gold"]
    },

    35: {
        description: "A silky slip dress designed with a flowing fit, perfect for elegant dinners and special occasions.",
        image: "images/products/product-35.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Black", "Champagne", "Red", "Emerald", "Wine", "Ivory"]
    },

    36: {
        description: "A genuine leather belt with a refined metal buckle that completes both casual and formal outfits beautifully.",
        image: "images/products/product-36.png",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Black", "Brown", "Tan", "Cream", "White", "Burgundy"]
    },

    37: {
        description: "A structured tailored blazer designed with a flattering fit and premium fabric for sophisticated everyday styling.",
        image: "images/products/product-37.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Black", "Grey", "Beige", "White", "Navy", "Camel"]
    },

    38: {
        description: "Luxury sunglasses featuring UV-protection lenses and a premium designer-inspired frame.",
        image: "images/products/product-38.png",
        sizes: ["One Size"],
        colors: ["Black", "Brown", "Gold", "Silver", "Rose Gold", "White"]
    },

    39: {
        description: "A cotton puff sleeve top made from breathable fabric with a feminine silhouette for everyday comfort.",
        image: "images/products/product-39.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["White", "Pink", "Sky Blue", "Beige", "Black", "Olive"]
    },

    40: {
        description: "A premium bucket bag offering spacious storage with a modern minimalist design and luxurious finish.",
        image: "images/products/product-40.png",
        sizes: ["One Size"],
        colors: ["Black", "Brown", "Cream", "Beige", "White", "Tan"]
    },

    41: {
        description: "A sculpted crescent bag designed with a modern curved silhouette, premium finish, and elegant everyday styling.",
        image: "images/products/product-41.png",
        sizes: ["One Size"],
        colors: ["Black", "Cream", "White", "Beige", "Brown", "Tan"]
    },

    42: {
        description: "A sophisticated draped neck blouse featuring a graceful neckline and comfortable fabric for elegant styling.",
        image: "images/products/product-42.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["White", "Black", "Champagne", "Pink", "Beige", "Navy"]
    },

    43: {
        description: "An asymmetric one shoulder dress designed with a stylish silhouette and luxurious flow for special occasions.",
        image: "images/products/product-43.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Black", "Red", "Emerald", "Navy", "Champagne", "Wine"]
    },

    44: {
        description: "A braided leather satchel crafted with premium detailing, spacious storage, and timeless elegance.",
        image: "images/products/product-44.png",
        sizes: ["One Size"],
        colors: ["Black", "Brown", "Cream", "Tan", "White", "Beige"]
    },

    45: {
        description: "A tailored cape blazer featuring a structured design and sophisticated fit for a modern luxury look.",
        image: "images/products/product-45.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Black", "Grey", "Beige", "White", "Navy", "Camel"]
    },

    46: {
        description: "A signature vanity case with a refined design, premium finish, and elegant organization for daily essentials.",
        image: "images/products/product-46.png",
        sizes: ["One Size"],
        colors: ["Black", "Cream", "White", "Pink", "Beige", "Gold"]
    },

    47: {
        description: "A bishop sleeve shirt designed with voluminous sleeves and a feminine silhouette for effortless elegance.",
        image: "images/products/product-47.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["White", "Black", "Sky Blue", "Pink", "Beige", "Olive"]
    },

    48: {
        description: "A modern nova bucket bag featuring a spacious interior, sleek structure, and luxurious everyday appeal.",
        image: "images/products/product-48.png",
        sizes: ["One Size"],
        colors: ["Black", "Brown", "Cream", "Beige", "White", "Tan"]
    },

    49: {
        description: "A moonlight slip dress crafted with a smooth flowing fabric and elegant silhouette for evening occasions.",
        image: "images/products/product-49.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Black", "Champagne", "Red", "Emerald", "Wine", "Ivory"]
    },

    50: {
        description: "A contour knit blouse featuring a flattering fit, soft texture, and stylish design for modern wardrobes.",
        image: "images/products/product-50.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Black", "White", "Beige", "Pink", "Grey", "Olive"]
    },

    51: {
        description: "Luxury crystal frame sunglasses featuring a stylish design with premium lenses for a modern elegant look.",
        image: "images/products/product-51.png",
        sizes: ["One Size"],
        colors: ["Black", "Brown", "Gold", "Silver", "Rose Gold", "White"]
    },

    52: {
        description: "A Milano cropped blazer designed with a structured silhouette, premium fabric, and sophisticated modern styling.",
        image: "images/products/product-52.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Black", "Grey", "Beige", "White", "Navy", "Camel"]
    },

    53: {
        description: "A soft velour makeup pouch crafted with a luxurious texture and compact design for storing beauty essentials.",
        image: "images/products/product-53.png",
        sizes: ["One Size"],
        colors: ["Black", "Pink", "Cream", "Beige", "Purple", "Wine"]
    },

    54: {
        description: "A twist front satin shirt featuring a graceful design with a smooth finish for elegant everyday styling.",
        image: "images/products/product-54.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["White", "Black", "Champagne", "Pink", "Olive", "Navy"]
    },

    55: {
        description: "An Aura shoulder satchel designed with premium craftsmanship, spacious storage, and a timeless luxury appeal.",
        image: "images/products/product-55.png",
        sizes: ["One Size"],
        colors: ["Black", "Brown", "Cream", "Beige", "White", "Tan"]
    },

    56: {
        description: "A cascade tier dress featuring flowing layers and an elegant silhouette perfect for special occasions.",
        image: "images/products/product-56.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Black", "Emerald", "Red", "Champagne", "Navy", "Wine"]
    },

    57: {
        description: "A monarch wallet clutch combining elegant design, premium finish, and practical storage for sophisticated styling.",
        image: "images/products/product-57.png",
        sizes: ["One Size"],
        colors: ["Black", "Gold", "Cream", "White", "Brown", "Pink"]
    },

    58: {
        description: "A chiffon tie-neck blouse crafted with lightweight fabric and feminine details for a graceful elegant look.",
        image: "images/products/product-58.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["White", "Black", "Pink", "Beige", "Sky Blue", "Olive"]
    },

    59: {
        description: "A luxe quilted backpack featuring elegant stitching, spacious storage, and a premium everyday design.",
        image: "images/products/product-59.png",
        sizes: ["One Size"],
        colors: ["Black", "Cream", "White", "Beige", "Brown", "Pink"]
    },

    60: {
        description: "A lace sleeve evening dress featuring delicate details, elegant fabric, and a graceful silhouette for special occasions.",
        image: "images/products/product-60.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Black", "Champagne", "Red", "Emerald", "Navy", "Wine"]
    },

    61: {
        description: "A premium leather belt featuring a stylish gold buckle design that adds a luxurious touch to casual and formal outfits.",
        image: "images/products/product-61.png",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Black", "Brown", "Tan", "Cream", "White", "Burgundy"]
    },

    62: {
        description: "A soft cashmere sweater crafted with premium fabric, offering warmth, comfort, and timeless everyday elegance.",
        image: "images/products/product-62.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Black", "White", "Beige", "Grey", "Pink", "Camel"]
    },

    63: {
        description: "A diamond link bracelet designed with elegant detailing and a luxurious finish for sophisticated styling.",
        image: "images/products/product-63.png",
        sizes: ["One Size"],
        colors: ["Gold", "Silver", "Rose Gold", "Black"]
    },

    64: {
        description: "A signature wool cape featuring a refined silhouette, premium texture, and elegant layering style for colder seasons.",
        image: "images/products/product-64.png",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Black", "Camel", "Grey", "Beige", "White", "Navy"]
    },

};


// Product Modal
let selectedColor = "";

const productCards = document.querySelectorAll(".product-card");

const productModal = document.getElementById("productModal");

const modalClose = document.getElementById("modalClose");

const modalOverlay = document.querySelector(".modal-overlay");

const modalImage = document.getElementById("modalMainImage");

const modalTitle = document.getElementById("modalTitle");

const modalCategory = document.getElementById("modalCategory");

const modalPrice = document.getElementById("modalPrice");

const modalDescription = document.getElementById("modalDescription");


// Open Modal

productCards.forEach(card => {

    card.addEventListener("click", () => {

        const product = productDetails[card.dataset.id];

        productModal.style.display = "flex";

        document.body.style.overflow = "hidden";

        modalTitle.textContent = card.dataset.name;

        modalTitle.dataset.id = card.dataset.id;

        modalCategory.textContent = card.dataset.category;

        modalPrice.textContent = "$" + card.dataset.price;

        if (product) {

            modalDescription.textContent = product.description;

            modalImage.src = product.image;

            createSizes(product.sizes);

            createColors(product.colors, product);

        } else {
            modalDescription.textContent = "";
            modalImage.src = card.querySelector("img").src;
        }

    });

});


// Close Button

modalClose.addEventListener("click", () => {

    productModal.style.display = "none";

    document.body.style.overflow = "auto";

});


// Overlay Close

modalOverlay.addEventListener("click", () => {

    productModal.style.display = "none";

    document.body.style.overflow = "auto";

});


// ESC Close

document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {

        productModal.style.display = "none";

        document.body.style.overflow = "auto";

    }

});


function createSizes(sizes) {

    const box = document.querySelector(".size-options");

    box.innerHTML = "";

    sizes.forEach(size => {

        const btn = document.createElement("button");

        btn.className = "size-btn";

        btn.textContent = size;

        box.appendChild(btn);

    });

    document.querySelector(".size-btn").classList.add("active");

    document.querySelectorAll(".size-btn").forEach(btn => {

        btn.onclick = function () {

            document.querySelectorAll(".size-btn").forEach(b => b.classList.remove("active"));

            this.classList.add("active");

        }

    });

}
function createColors(colors, product) {

    const box = document.querySelector(".color-options");

    box.innerHTML = "";

    colors.forEach(color => {


        const btn = document.createElement("button");

        btn.className = "color-circle";

        btn.classList.add(
            color.toLowerCase().replace(/\s+/g, "-")
        );


        btn.title = color;

        btn.onclick = function () {

            // active color

            document
                .querySelectorAll(".color-circle")
                .forEach(b => b.classList.remove("active"));

            this.classList.add("active");

            // image change
            if (product.colorImages[color]) {

                modalImage.src = product.colorImages[color];

            }

            // selected color save
            selectedColor = color;

        }

        box.appendChild(btn);

    });


    document
        .querySelector(".color-circle")
        .classList.add("active");

}
const qtyInput = document.getElementById("modalQuantity");

document.querySelector(".qty-plus").onclick = () => {

    qtyInput.value = parseInt(qtyInput.value) + 1;

}

document.querySelector(".qty-minus").onclick = () => {

    if (qtyInput.value > 1) {

        qtyInput.value = parseInt(qtyInput.value) - 1;

    }

}

// ===========================
// MODAL ADD TO CART
// ===========================

const modalAddCartBtn = document.querySelector(".add-cart-btn");

modalAddCartBtn.addEventListener("click", function () {

    const product = {

        id: modalTitle.dataset.id,

        name: modalTitle.textContent,

        category: modalCategory.textContent,

        price: modalPrice.textContent.replace("$", ""),

        image: modalImage.src,

        color: selectedColor || "Black",

        quantity: Number(document.getElementById("modalQuantity").value)

    };


    let cart = JSON.parse(localStorage.getItem("cart")) || [];


    // same product + same color dobara add na ho

    const alreadyAdded = cart.some(item =>
        item.id === product.id && item.color === product.color
    );



    if (!alreadyAdded) {

        cart.push(product);

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );


        alert("Product added to cart 🛍️");

    }

    else {
        alert("Product already in cart 🛍️");
    }



});



// Pagination  

const products = document.querySelectorAll(".product-card");
const pagination = document.getElementById("pagination");

const cardsPerPage = 16;
const totalPages = Math.ceil(products.length / cardsPerPage);

let currentPage = 1;

function showPage(page) {

    currentPage = page;

    products.forEach((card, index) => {

        const start = (page - 1) * cardsPerPage;
        const end = start + cardsPerPage;

        if (index >= start && index < end) {
            card.parentElement.style.display = "block";
        } else {
            card.parentElement.style.display = "none";
        }

    });

    document.querySelectorAll(".page-item").forEach(item => {
        item.classList.remove("active");
    });

    document.querySelector(`.page-item[data-page="${page}"]`).classList.add("active");

}

function createPagination() {

    for (let i = 1; i <= totalPages; i++) {

        const li = document.createElement("li");

        li.className = "page-item";

        li.dataset.page = i;

        li.innerHTML = `
            <button class="page-link">${i}</button>
        `;

        li.addEventListener("click", () => {

            showPage(i);

            window.scrollTo({
                top: document.querySelector(".shop-products").offsetTop - 100,
                behavior: "smooth"
            });

        });

        pagination.appendChild(li);

    }

}

createPagination();

showPage(1);


// Wishlist Functionality

const wishlistButtons = document.querySelectorAll(".wishlist-btn");


wishlistButtons.forEach(btn => {

    btn.addEventListener("click", function (e) {

        e.stopPropagation(); // modal open hone se rokega

        const card = this.closest(".product-card");


        const product = {

            id: card.dataset.id,

            name: card.dataset.name,

            category: card.dataset.category,

            price: card.dataset.price,

            image: card.querySelector("img").src

        };

        let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

        const alreadyAdded = wishlist.some(item => item.id === product.id);


        if (!alreadyAdded) {

            wishlist.push(product);

            localStorage.setItem("wishlist", JSON.stringify(wishlist));

            this.classList.add("active");

            alert("Product added to wishlist ❤️");

        }

        else {
            alert("Product already in wishlist ❤️");
        }


    });

});


// Cart Functionality

const cartButtons = document.querySelectorAll(".cart-btn");

cartButtons.forEach(btn => {


    btn.addEventListener("click", function (e) {

        e.stopPropagation(); // modal open hone se rokega

        const card = this.closest(".product-card");

        const product = {


            id: card.dataset.id,

            name: card.dataset.name,

            category: card.dataset.category,

            price: card.dataset.price,

            image: card.querySelector("img").src,

            quantity: 1

        };



        let cart = JSON.parse(localStorage.getItem("cart")) || [];


        const alreadyAdded = cart.some(item => item.id === product.id);



        if (!alreadyAdded) {


            cart.push(product);


            localStorage.setItem(
                "cart",
                JSON.stringify(cart)
            );

            alert("Product added to cart 🛍️");

        }


        else {
            alert("Product already in cart 🛍️");
        }

    });


});

// Category Filter

const filterButtons = document.querySelectorAll(".filter-btn");
const allProducts = document.querySelectorAll(".product-card");


filterButtons.forEach(button => {

    button.addEventListener("click", function () {


        const category = this.dataset.category;


        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");



        allProducts.forEach(product => {


            const productCategory = product.dataset.category;



            if (category === "all") {

                product.parentElement.style.display = "block";

            }


            else if (productCategory === category) {

                product.parentElement.style.display = "block";

            }


            else {

                product.parentElement.style.display = "none";

            }


        });


    });


});



