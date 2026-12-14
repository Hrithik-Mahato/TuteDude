let name = "Rohan";
console.log("My name is " , name);
console.log("My name is " + name);
let a =12;

let b = 13;
console.log(a + b);
let sum = a + b;
console.log("The sum of a and b is " + sum);

// new program for checking eligible to vote or not
let age = 18;
if (age >= 18) {
    console.log("You are eligible to vote.");
} else {
    console.log("You are not eligible to vote.");
}   

// variable declaration using var, let and const
var x = 10;
let y = 20;
const z = 30;

console.log(x);
console.log(y);
console.log(z);

const pi = 3.14;
console.log("The value of pi is " + pi);
// pi = 3.14159; // This will throw an error because pi is a constant

var num1 = 5;
var num2 = 10;
var result = num1 + num2;
console.log("The result of num1 + num2 is " + result);

//function scope of let and var
function testScope() {
    var varVariable = "I am a var variable";
    let letVariable = "I am a let variable";
    const constVariable = "I am a const variable";
}
testScope();

//let is block/local scoped, var is function scoped
if (true) {
    var varVariable = "I am a var variable";
    let letVariable = "I am a let variable";
    const constVariable = "I am a const variable";
}

// js is case sensitive
let myVariable = "Hello";
let MyVariable = "World";
console.log(myVariable);
console.log(MyVariable);
