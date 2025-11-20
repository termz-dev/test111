async function fetchProducts() {
    try {
        const prod = await fetch("https://dummyjson.com/products");
        const data = await prod.json();
         displayProducts(data.products);
    } catch (error) {
        console.log(error);
    }
   
}

function displayProducts(products) {
    const productDiv = document.getElementById("products");
    productDiv.innerHTML = "";
    products.forEach(item => {
        productDiv.innerHTML += `
        <div class="product-card">
        <img src="${item.thumbnail}" alt ="${item.title}" class="product-image"/>
        <h2 class="product-title">${item.title}</h2>
        <p class="product-price">$${item.price}</p>
        <p class="product-description">${item.description}</p>
        </div>
        `;
    })
}

fetchProducts();