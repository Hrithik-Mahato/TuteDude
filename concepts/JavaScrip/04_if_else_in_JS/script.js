console.log("If else statement in JavaScript");
console.log("===================================");
console.log("Voting Machine");
console.log("Enter your age to check if you are eligible to vote or not.");
//let age = parseInt(prompt("Enter your age: "));
age = 2; // For testing purposes, you can change this value to test different scenarios
if (age >= 18) {
    console.log("You are eligible to vote.");
} else {
    console.log("You are not eligible to vote.");
}

// nested if else statement
console.log("===================================");
console.log("Nested If Else Statement");
console.log("Enter your age to check if you are eligible to vote or not.");
//let age = parseInt(prompt("Enter your age: "));
age = 70; // For testing purposes, you can change this value to test different scenarios
console.log("Your age is: " + age);
if (age >= 18) {
    console.log("You are eligible to vote.");
    if (age >= 65) {
        console.log("You are a senior citizen. you have the right to vote, but you may also have additional benefits and responsibilities.");
    } else {
        console.log("You are an adult. you have the right to vote.");
    }
} else {
    console.log("You are not eligible to vote.");
}

// else if lader
console.log("===================================");
console.log("Else If Ladder Statement");
console.log("Enter your age to check if you are eligible to vote or not.");
console.log("Your age is: " + age);
if (age < 0) {
    console.log("Invalid age. Age cannot be negative.");
}   else if (age < 18) {
    console.log("You are not eligible to vote.");
}   else if (age >= 18 && age < 65) {
    console.log("You are eligible to vote.");
}   else {
    console.log("You are a senior citizen. You have the right to vote, but you may also have additional benefits and responsibilities.");
}   

console.log("===================================");
console.log("Ternary Operator");
console.log("Enter your age to check if you are eligible to vote or not.");
console.log("Your age is: " + age);
let eligibility = (age >= 18) ? "You are eligible to vote." : "You are not eligible to vote.";
console.log(eligibility);