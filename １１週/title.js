"use strict";
function greet(name, title) {
    if (title) {
        console.log(title + " " + name + "さん");
    }
    else {
        console.log(name + "さん");
    }
}
greet("太郎");
greet("太郎", "先生");
