let myLoginpage = document.getElementById("loginpage");
let mySignup = document.getElementById("signuppage");
let mysigbtn = document.getElementById("sigbtn");
let mylogbtn = document.getElementById("logbtn");

mysigbtn.addEventListener("click", function() {
    mySignup.style.display = "block";
    myLoginpage.style.display = "none";
});

mylogbtn.addEventListener("click", function() {
    myLoginpage.style.display = "block";
    mySignup.style.display = "none";
});

let firstNameInput = document.getElementById("firstName");
let lastNameInput = document.getElementById("lastName");
let emailInput = document.getElementById("signupEmail");
let passwordInput = document.getElementById("signupPassword");
let confirmPasswordInput = document.getElementById("confirmPassword");
let passwordChecker = document.getElementById("passwordChecker");
let submitBtn = document.querySelector(".submit-btn");
let userObj = {};

    localStorage.clear();
function save() {

    userObj.firstName = firstNameInput.value;
    userObj.lastName = lastNameInput.value;
    userObj.email = emailInput.value;
    userObj.password = passwordInput.value;
    
    if (confirmPasswordInput.value !== passwordInput.value) {
        passwordChecker.innerHTML = ""
        passwordChecker.innerHTML = "Passwords do not match.";
        passwordChecker.style.color = "red";
        return;
        console.log(userObj);
    } 
    else { localStorage.setItem("userDetails", JSON.stringify(userObj));
    alert("Signup Successful! Please Login.");
    myLoginpage.style.display = "block";
    mySignup.style.display = "none";
    }
}

let loginEmail = document.getElementById("loginEmail");
let loginPassword = document.getElementById("loginPassword");

function begin() {
    let retrievedData = JSON.parse(localStorage.getItem("userDetails"));
    console.log(retrievedData);
    if(loginEmail.value === retrievedData.email && loginPassword.value === retrievedData.password) {
        window.location.href = "calculator.html";
    } else {
        alert("Wrong email or password");
    }
}



