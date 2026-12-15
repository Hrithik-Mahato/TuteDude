
// JavaScript Number Operations

// ========================================
// 1. Sum of first N natural numbers
// ========================================

console.log("1. Sum of First N Numbers");

let n = 10;
let sum = 0;

for (let i = 1; i <= n; i++) {
    sum = sum + i;
}

console.log("Number: " + n);
console.log("Sum of first " + n + " numbers: " + sum);


// ========================================
// 2. Multiplication Table
// ========================================

console.log("========================================");
console.log("2. Multiplication Table");

let tableNumber = 5;

for (let i = 1; i <= 10; i++) {
    console.log(tableNumber + " x " + i + " = " + (tableNumber * i));
}


// ========================================
// 3. Check Prime Number
// ========================================

console.log("========================================");
console.log("3. Prime Number");

let primeNumber = 17;
let isPrime = true;

if (primeNumber < 2) {
    isPrime = false;
} else {
    for (let i = 2; i < primeNumber; i++) {
        if (primeNumber % i === 0) {
            isPrime = false;
            break;
        }
    }
}

console.log("Number: " + primeNumber);

if (isPrime) {
    console.log("Is it a prime number? Yes");
} else {
    console.log("Is it a prime number? No");
}


// ========================================
// 4. Find All Factors
// ========================================

console.log("========================================");
console.log("4. Factors of a Number");

let factorNumber = 153;

console.log("Number: " + factorNumber);
console.log("Factors:");

for (let i = 1; i <= factorNumber; i++) {
    if (factorNumber % i === 0) {
        console.log(i);
    }
}


// ========================================
// 5. Sum of All Digits
// ========================================

console.log("========================================");
console.log("5. Sum of All Digits");

let digitNumber = 139;
let temp = digitNumber;
let digitSum = 0;

while (temp > 0) {
    let digit = temp % 10;
    digitSum = digitSum + digit;
    temp = Math.floor(temp / 10);
}

console.log("Number: " + digitNumber);
console.log("Sum of its digits: " + digitSum);


// ========================================
// 6. Check Armstrong Number
// ========================================

console.log("========================================");
console.log("6. Armstrong Number");

let armstrongNumber = 153;
let tempArmstrong = armstrongNumber;
let armstrongSum = 0;

while (tempArmstrong > 0) {
    let digit = tempArmstrong % 10;
    armstrongSum = armstrongSum + digit ** 3;
    tempArmstrong = Math.floor(tempArmstrong / 10);
}

console.log("Number: " + armstrongNumber);

if (armstrongSum === armstrongNumber) {
    console.log("Is it an Armstrong number? Yes");
} else {
    console.log("Is it an Armstrong number? No");
}
