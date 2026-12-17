
function showproduct() {
    let products = JSON.parse(localStorage.getItem("products"))
    console.log(products);
    document.getElementById("container").innerHTML = `
 ${products.map((product) => {
        return `
        <div class="product-card">

            <div class="product-image">
                <img src="${product.image}" alt="${product.title}">
            </div>

            <div class="product-details">
                <h3 class="product-title">${product.title}</h3>

                <p class="product-price">$${product.price}</p>

               

                <div class="product-buttons">
                    <button class="add-cart-btn">Add to Cart</button>
                    <button class="buy-now-btn">Buy Now</button>
                </div>
            </div>

        </div>
    `;
    }).join("")}
`
}



showproduct()