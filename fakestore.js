
async function fetchProducts() {
    try {
        const products = await fetch("https://fakestoreapi.com/products")
        const data = await products.json();
        console.log(data);
        displayProducts(data);
    }
    catch (error) {
        console.console.error(error);
        
    }
}

function displayProducts(products) {
    const productDiv = document.getElementById("products");
    products.forEach (item => {
        productDiv.innerHTML +=
        `<div class="product-card">
            <img src= "${item.image}"/>
            <h3>${item.title.substring(0, 20)}</h3>
            <p>Price: $${item.price}</p>
            <p>Category: ${item.category}</p>
            <p>${item.description.substring(0, 80)}</p>
            </div>`
    })
}

fetchProducts();