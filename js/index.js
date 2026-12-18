import { fetchdata } from "./fetchapi.js"

(() => fetchdata())()


let images = [
    "https://img.magnific.com/free-psd/black-friday-super-sale-facebook-cover-banner-template_120329-5177.jpg?semt=ais_hybrid&w=740&q=80",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXPiHjJAzRLs--ob0jcId4UnwzieI629gce2baBHmWBeEB5SY8zHLjH75P&s=10", "https://img.magnific.com/free-vector/horizontal-banner-template-black-friday-sales_23-2150860326.jpg?semt=ais_hybrid&w=740&q=80",
    "https://img.magnific.com/free-vector/gradient-shopping-discount-horizontal-sale-banner_23-2150321996.jpg?semt=ais_hybrid&w=740&q=80"
]

let index = 0


function showimage() {
    document.getElementById("img").src = images[index]
}

showimage()

function perv() {
    index--
    if (index < 0) {
        index = images.length - 1
    }
    showimage()
}

document.getElementById("perv").addEventListener("click", perv)


function next() {
    index++
    if (index == images.length) {
        index = 0
    }
    showimage()
}
document.getElementById("next").addEventListener("click", next)


setInterval(() => next(), 2000);


(() => {
    let items = JSON.parse(localStorage.getItem("products"))
    items = items.slice(0, 6)

    document.getElementById("category_items").innerHTML = `
        ${items.map((item) => {
        return `
                <div class="category-card">
    <img class="category-image" src="${item.image}" alt="${item.title}">
    <p class="category-name">${item.category}</p>
</div>
                `
    }).join("")
        }
        `
})();

(()=>{

    let items = JSON.parse(localStorage.getItem("products"))
    items = items.slice(10,14)
    console.log(items);
    

    document.getElementById("bestseller_items").innerHTML=`
    ${
        items.map(
            (product)=>{
                return`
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

                `
            }
        ).join("")
    }
    `
})()