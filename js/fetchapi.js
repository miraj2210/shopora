export async function fetchdata() {
    let responce = await fetch("https://fakestoreapi.com/products")
    responce = await responce.json()
    let products = JSON.stringify(responce)
    localStorage.setItem("products",products)
}