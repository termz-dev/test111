
let myCurrentValue = 0;
console.log(myCurrentValue);
// let text = (myCurrentValue < 5) ?  alert("Adult") : alert("good");
// document.getElementById("demo").innerHTML = text;




function canCalculate() {
  let firstInp = Number(document.getElementById("inp1").value);
  let operator = document.getElementById("operator").value;
  let secondInp = Number(document.getElementById("inp2").value);
  let answer = document.getElementById("output");
  let answerR = document.getElementById("output2");
  let sum;

  
  if (operator == "+") {
    sum = firstInp + secondInp;

  } else if(operator == "-") {
    sum = firstInp - secondInp;
    
  }
   else if(operator == "x") {
    sum = firstInp * secondInp;
    
  }
   else if(operator == "/") {
    sum = firstInp / secondInp;
   
  }
  else {
    alert('invalid operation');
    
  }

  answer.value = sum;

  myCurrentValue += sum;

  answerR.innerHTML = "currentvalue" + " " + myCurrentValue;
 

}

function changeUi() {
  
  let myBody = document.querySelector("body");

  if (myBody.style.backgroundColor == "white") {
    myBody.style.backgroundColor = "red";
  } 
  else { myBody.style.backgroundColor = "white"

  }

}
