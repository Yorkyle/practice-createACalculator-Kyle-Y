//absolute values

function calcAbsVal(val) {
    return Math.abs(val);
}

console.log(calcAbsVal(-45.67));


//exponents

function raiseFive(num1, num2) {
    return Math.pow(num1, num2);
}

console.log(raiseFive(5, 3));


//square root

function findSquareRoot(square) {
    return Math.sqrt(square);
}

console.log(findSquareRoot(144));


//Max & Min

let array = [3, 78, -12, 0.5, 27]

function maxMinArr(array) {
    return {
        max: Math.max(...array),
        min: Math.min(...array)
    };
}

console.log(maxMinArr(array));


//random

function ranNumb(numb) {
    return Math.round(Math.random() * numb);
}

console.log(ranNumb(50));


//rounder

function roundNum(num) {
    return Math.round(num * 100) / 100;
}
console.log(roundNum(23.67891));

