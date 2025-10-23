

let inp = prompt();

if ( inp >= 'a' && inp <= 'z') {
        if ('a,e,i,o,u'.includes(inp)) {
            console.log("it is a vowel");
        } else {
            console.log("it is a consonant");
        }
} else if (inp >= '0' && inp <= '9') {
    console.log("it is a number");
}

else {
    console.log("it is a character");
}

