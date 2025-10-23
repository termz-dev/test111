let screen1 = document.getElementById("screen1");
let screen2 = document.getElementById("screen2");
let getFirstval;
let oper = "";
let canClear = false;

function numberDisplay(number) {
    screen2.value += number;
    // if(canClear) {
    //     screen2.value = number;
    //     canClear = false;
    // }
    
}

function operators(operator) {
    getFirstval = screen2.value;
    oper = operator;
    screen1.value = getFirstval + ' ' + operator;
    screen2.value = "";
    // canClear = true;
}

function equals() {
    if (oper == '+') {
        
        screen1.value = getFirstval + ' ' + oper + ' ' + screen2.value;
        
      let result =  Number(getFirstval) + Number(screen2.value);
      screen2.value = result;
    //   screen1.value ="";
      
    } else if (oper == 'x') {
        screen1.value = getFirstval + ' ' + oper + ' ' + screen2.value;
        
      let result =  Number(getFirstval) * Number(screen2.value);
      screen2.value = result;
    } else if (oper == '%') {
        screen1.value = getFirstval + ' ' + oper + ' ' + screen2.value;
        
      let result =  Number(getFirstval) % Number(screen2.value);
      screen2.value = result;
    }
    
}

function del() {
    screen2.value = screen2.value.slice(0, -1);
}

function c() {
    screen2.value = "";
}

function ce() {
    screen1.value = "";
    screen2.value = "";
    oper = "";
}
