let a = 123;
console.log(a);
a="Hrihik";
a='Mahato';
console.log(a);
//js is loosely typed language, we can change the type of variable at any time;
//in java programming language, we have to declare the type of variable at the time of declaration and we cannot change it later.

//raping within quotes single or double quotes is called string. we can use both single and double quotes to declare a string in js. but we cannot use both single and double quotes at the same time. if we want to use both single and double quotes in a string, we have to use escape character \ before the quote which we want to use inside the string.

ab = "Hrihik 'Mahato'"; // using single quotes inside double quotes
console.log(ab);

// bolean is a data type which can have only two values true or false. we can use boolean data type to represent the state of a variable. for example, we can use boolean data type to represent whether a user is logged in or not.

abc = true;
console.log(abc);
abc = false;
console.log(abc);

//The standard way for logcal operators 
let abcd = 16;
let b = 29;
let sum=null;

sum = abcd + b;
console.log(sum);

// in js string will add to the number if we add string to number. for example, if we add a string "10" to a number 20, the result will be "1020". this is called type coercion in js. we can use parseInt() or parseFloat() function to convert string to number before adding them.

let c = "10";
let d = 20;
let sum1 = null;    
sum1 = c + d;
let sum2 = null;
sum2 = parseInt(c) + d; 
console.log(sum1);
console.log(sum2);

// converting string to numbber 
let name2="Sachine";
name = Number(name2);
console.log(name); // NaN (Not a Number) because "Sachine" is not a number

//bolean data type can be used to represent the state of a variable. for example, we can use boolean data type to represent whether a user is logged in or not.
// anynumber other than 0 is considered as true and 0 is considered as false in js. we can use boolean() function to convert a number to boolean.
let num = 10;
let bool = Boolean(num);
let num0= 0;
let bool0 = Boolean(num0);
console.log(bool0); // false
console.log(bool); // true