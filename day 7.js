

let network = document.getElementById("Networks");
let amount = document.getElementById("amount");
let genInput = document.getElementById("codeinp");
let generated = '';
let table1 = document.getElementById("table1");
let dDate = new Date();
let day = dDate.getDate();
let month = dDate.getMonth();
let year = dDate.getFullYear();
let date = `${day}/${month}/${year}`;
let recharges = [];
let inputRec = document.getElementById("inputPin");



function myGenerate() {
    generated = Math.floor(Math.random() * 10255682489);
    genInput.value =  generated;
}


function saveInp() {


if (network.value === "Mtn") {
    let net1 = network.value;
    let amnt1 = amount.value;
    let pin = '*555*' + generated + '#';
    let status = "unused";
    let date1 = date;
    let dateUsed = "Not Used Yet";


    recharges.push({
        myNetwork: net1,
        myAmount: amnt1,
        myPin: pin,
        myStatus: status,
        myDate: date1,
        myUsed: dateUsed,
    }
    ); 
}
     fillTable();
}


function fillTable() {
    table1.innerHTML = "";
    recharges.forEach((item, index) => {
        table1.innerHTML += 
        `<tr> 
            <td>${index + 1}</td>
            <td>${item.myNetwork}</td>
            <td>${item.myAmount}</td>
            <td>${item.myPin}</td>
            <td>${item.myStatus}</td>
            <td>${item.myDate}</td>
            <td>${item.myUsed}</td>
            <td>
            <button onclick="remove(${index})">delete</button>
            </td>
        </tr> `
    })
}

function remove(index) {
    recharges.splice(index, 1);
    // console.log(index);
    fillTable();
}

function myRecharge() {
    let inpPin = inputRec.value;
    alert("recharge succesful");
    let index = recharges.findIndex(u => u.myPin === inpPin);
    
    // console.log(pinn);
    // console.log(recharges[pinn].myAmount)
    recharges[index].myUsed = "used";
    recharges[index].myDate = "Today's date";
    fillTable()
    }
