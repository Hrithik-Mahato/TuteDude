console.log("Operators in JavaScript");

// Arithmetic Operators
let a = 10;
let b = 5;
let c = a + b; // Addition
let d = a - b; // Subtraction
let e = a * b; // Multiplication
let f = a / b; // Division
let g = a % b; // Modulus

console.log("Addition: 10 + 5 = " + c);
console.log("Subtraction: 10 - 5 = " + d);
console.log("Multiplication: 10 * 5 = " + e);
console.log("Division: 10 / 5 = " + f);
console.log("Modulus: 10 % 5 = " + g);

// the eqal "=" operator is used to assign a value to a variable

// increment and Decrement Operators
let x = 10;
console.log("Initial value of x: " + x);
x++;
console.log("Value of x after increment: " + x);
x--;
console.log("Value of x after decrement: " + x);

// post increment and post decrement
let y = 5;
console.log("Initial value of y: " + y);
console.log("Value of y after post increment: " + y++);
console.log("Value of y after post decrement: " + y--);

// difference between pre and post increment/decrement
console.log("difference between pre and post increment/decrement");
let m = 5;
console.log("Initial value of m: " + m);
console.log("Value of m after pre increment: " + ++m);
console.log("Value of m after pre decrement: " + --m);
console.log("Value of m after post increment: " + m++);
console.log("Value of m after post decrement: " + m--);

// practical use case of post and pre increment/decrement
console.log("practical use case of post and pre increment/decrement");
let p = 5;
console.log("Initial value of p: " + p);
let result = ++p + 5;
console.log("Result of pre increment: " + result);
console.log("Value of p after pre increment: " + p);
let n = 10;
console.log("Initial value of n: " + n);
let result1 = n++ + 5;
console.log("Result of post increment: " + result1);
console.log("Value of n after post increment: " + n);

console.log("Situation A: Pre-increment (++x), Pehle badhao, phir batao.");
console.log("Chintu ke papa bolte hain:");
console.log("Chintu, pehle ek chocolate dabbe mein rakho, phir mujhe batao kitni chocolates hain.")

console.log("Situation B: Post-increment (x++), Purani value jawab mein do, lekin variable ki value badha do.");
console.log("Ab papa bolte hain:");
console.log("Chintu, mujhe batao abhi kitni chocolates hain aur ek chocolate bhi dabbe mein rakh dena.")

//exponential operator
console.log("Exponential Operator use base**exponent");
let base = 2;
let exponent = 3;
let result2 = base ** exponent;
console.log("Base: " + base);
console.log("Exponent: " + exponent);
console.log("Result of exponential operation: " + result2);

// shorthand assignment operators
console.log("Shorthand Assignment Operators");
let num = 10;
console.log("Initial value of num: " + num);
num += 5;
console.log("Value of num after += 5: " + num);
num -= 3;
console.log("Value of num after -= 3: " + num);
num *= 2;
console.log("Value of num after *= 2: " + num);
num /= 4;
console.log("Value of num after /= 4: " + num);

// comparison operators
console.log("Comparison Operators");
let x1 = 10;
let y1 = 5;
console.log("x1: " + x1);
console.log("y1: " + y1);
console.log("x1 === y1: " + (x1 === y1));
console.log("x1 !== y1: " + (x1 !== y1));
console.log("x1 > y1: " + (x1 > y1));
console.log("x1 < y1: " + (x1 < y1));
console.log("x1 >= y1: " + (x1 >= y1));
console.log("x1 <= y1: " + (x1 <= y1));

// Asssignment (=) operator is used to assign a value to a variable
// Equals (==) operator is used to compare two values for equality, but it does not check the data type. It performs type coercion if the types are different. For example, 5 == '5' will return true because the string '5' is coerced to a number before comparison.
// Strict Equals (===) operator is used to compare two values for equality, and it also checks the data type. For example, 5 === '5' will return false because the types are different (number vs string).

// Logical Operators
console.log("Logical Operators");
let p1 = true;
let q1 = false;
console.log("p1: " + p1);
console.log("q1: " + q1);
console.log("p1 && q1: " + (p1 && q1));
console.log("p1 || q1: " + (p1 || q1));
console.log("!p1: " + (!p1));

// Logical Not (!) operator is used to reverse the boolean value of a variable. If the variable is true, it will return false, and if the variable is false, it will return true. For example, if p1 is true, then !p1 will return false.   
console.log("Logical Not (!) operator is used to reverse the boolean value of a variable. If the variable is true, it will return false, and if the variable is false, it will return true. For example, if p1 is true, then !p1 will return false.");
