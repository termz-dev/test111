

async function fetchProducts() {
      try {
        const response = await fetch('https://dog.ceo/api/breeds/image/random');
        const data = await response.json();
        console.log(data.message);
        displayProducts(data.message);
        // const productDiv = document.getElementById('showcase');
        // productDiv.innerHTML = `<img class="image" src="${data.message}">`;
      } catch (error) {
        console.error(error);
      }

      
    
    }

    function displayProducts(products) {
        const productDiv = document.getElementById('showcase');
        productDiv.innerHTML += `<img class="image" src="${products}">`;
    }