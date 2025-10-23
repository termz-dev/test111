
let x = Math.floor(Math.random() * 10);

// console.log(x);
let guessLeft = 5;


function runGuess() {

let input = Number(document.getElementById("inp").value);
let myBtn = document.getElementById("btn");
    
let y = guessLeft--;
console.log(y);
    
 if ( y == 0) { 
        alert("you have, zero guesses left");
        myBtn.disabled = true;
        
    }
    else if (input > x && y < 1)  {
        alert("Your guess is a little bit greater than the number, try again" + " you have " + y + " guesses left");
    } 
    else if(input < x && 1 <= y) {
        alert("Your guess is a little bit low" + " you have " + y + " guesses left");
        
    }
    else {
        alert("you got it");
    }
    
   
}


