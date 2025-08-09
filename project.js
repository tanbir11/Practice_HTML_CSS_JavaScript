// alert()
const loadAllProdouct = () => {

    fetch('https://fakestoreapi.com/products')
        .then(response => response.json())
        // .then(data => console.log(data));
        .then(data => display_product(data));
}
const display_product = (products) => {
    products.forEach(product => {
        // console.log(product)
        const product_container = document.getElementById("product_container")
        const div = document.createElement("div")
        div.classList.add("Cart")
        div.innerHTML = `
        <img class="product_img" src=${product.image}>
        <h5>${product.title}</h5>
        <p>${product.description.slice(0, 50)
            }</p>
        <h3>price : ${product.price
            }</h3>
        <button onclick="single_product(${product.id})"  >Details</button>
        <button onclick="handle_cart('${product.title.slice(0, 50)}','${product.price}')" >Add to Cart</button>
        `
        console.log(product)
        product_container.appendChild(div)
    })

}
let total = 0
let c = 0
const handle_cart = (info, p) => {

    const cart_main_container = document.getElementById("cart_main_container")
    let div = document.createElement("div")
    div.classList.add("cart_details")
    total = total + parseFloat(p)
    div.innerHTML = `
    <p>Name : ${info}</p>
    <h2>Price : ${p}</h2>
    `
    console.log(total)
    cart_main_container.appendChild(div)
    // document.getElementById("Total").innerText = document.getElementById("Total").innerText + total
    document.getElementById("Total").innerText = total.toFixed(2)
    // document.getElementById("Total").innerText.value = 0
    c = c + 1
    document.getElementById("cart").innerText = c
}
loadAllProdouct()
const single_product = (id) => {
    console.log(id)
    fetch(`https://fakestoreapi.com/products/${id}`)
        .then(response => response.json())
        .then(data => console.log(data));
}

