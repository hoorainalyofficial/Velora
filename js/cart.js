
const cartItems = document.getElementById("cart-items");
const emptyCart = document.getElementById("cart-empty");


let cart = JSON.parse(localStorage.getItem("cart")) || [];



function displayCart() {


    cartItems.innerHTML = "";


    if (cart.length === 0) {

        emptyCart.style.display = "flex";
        return;

    }


    emptyCart.style.display = "none";



    cart.forEach(product => {



        const col = document.createElement("div");


        col.className = "col-lg-3 col-md-4 col-sm-6";



        col.innerHTML = `


        <div class="product-card">


            <div class="product-img">


                <img src="${product.image}" alt="">



                <button class="wishlist-btn remove-cart"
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


                </div>


            </div>


        </div>



        `;



        cartItems.appendChild(col);



    });



}





document.addEventListener("click", function (e) {

    if (e.target.closest(".remove-cart")) {


        const id = e.target.closest(".remove-cart").dataset.id;



        cart = cart.filter(item => item.id !== id);



        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );



        displayCart();


    }



});



displayCart();