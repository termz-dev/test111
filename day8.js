
let input = document.getElementById("input");
let output = document.getElementById("output");
let arr = [];
let user;
let listing = document.getElementById("listings");


function save() {
    let inp = input.value;

    let findX = arr.findIndex((items) => inp.toUpperCase() === items.toUpperCase())

    if (findX === -1) {
         arr.push(inp);
    }

   else {
    output.innerHTML = "Already exists";
   }

    list1();
}

function list1 () {
    listing.innerHTML = '';
    arr.forEach((item, index) => {
        listing.innerHTML +=
        `<li>${item}<p class="hide">${index}ii</p><button onclick="remove(${index})">delete</button></li>`;
    });
}

function remove(index) {
    console.log(index);
    arr.splice(index, 1);
    
    list1();
}