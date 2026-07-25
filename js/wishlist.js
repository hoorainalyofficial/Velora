const wishlistItems = document.getElementById("wishlist-items");
const emptyWishlist = document.getElementById("wishlist-empty");


let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];


function displayWishlist() {

    wishlistItems.innerHTML = "";


    if (wishlist.length === 0) {

        emptyWishlist.style.display = "flex";
        wishlistItems.parentElement.style.display = "none";

        return;

    }


    emptyWishlist.style.display = "none";
    wishlistItems.parentElement.style.display = "block";



    wishlist.forEach(product => {


        const col = document.createElement("div");

        col.className = "col-lg-3 col-md-4 col-sm-6";


        col.innerHTML = `

        <div class="product-card">


            <div class="product-img">

                <img src="${product.image}" alt="">


                <button class="remove-wishlist"
                data-id="${product.id}">

                    <i class="bi bi-trash"></i>

                </button>


            </div>



            <div class="product-info">


                <span class="product-category">
                    ${product.category}
                </span>


                <h5 class="product-title">
                    ${product.name}
                </h5>



                <div class="product-rating">

                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>

                </div>



                <div class="product-bottom">


                    <h4>
                        $${product.price}
                    </h4>



                    <button class="cart-btn">

                        <i class="bi bi-bag"></i>

                    </button>


                </div>



            </div>


        </div>


        `;


        wishlistItems.appendChild(col);


    });


}



document.addEventListener("click", function (e) {


    if (e.target.closest(".remove-wishlist")) {


        const button = e.target.closest(".remove-wishlist");


        const id = button.dataset.id;



        wishlist = wishlist.filter(item => item.id !== id);



        localStorage.setItem(
            "wishlist",
            JSON.stringify(wishlist)
        );


        displayWishlist();

    }


});



displayWishlist();