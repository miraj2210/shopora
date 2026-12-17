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


function next(){
    index++
    if(index == images.length){
        index=0
    }
    showimage()
}
document.getElementById("next").addEventListener("click",next)