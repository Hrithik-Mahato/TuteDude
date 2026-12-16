console.log("Loops in JavaScript");
//loop is a programming construct that allows you to repeat a block of code multiple times. In JavaScript, there are several types of loops, including:
console.log("1. For Loop: A for loop is used to iterate over a block of code a specific number of times. It consists of three parts: initialization, condition, and increment/decrement.");
console.log("Example:");
for (let i = 0; i <= 15; i+=3) {
    console.log("Iteration: " + "Hrithik", i);
}
console.log("Example: for loop decrementing by 2");
for (let i = 10; i >= 0; i-=2) {
    console.log("Iteration: " + "Hrithik", i);
}
console.log("don't fall in infinity loop, always check the condition"); 
console.log("for loop infinity loop example");
for (let i = 0; i >= 0; i++) {
    console.log("Iteration: " + "Hrithik", i);
    if (i >=3){
        break;
    }
}
console.log("Here in the above example, the condition is always true, so the loop will run indefinitely. To avoid this, make sure to set a proper condition that will eventually evaluate to false.");
console.log("to stop for infinity loop, we can use break statement");   
console.log("for loop infinity loop example with break statement");
for (let i = 0; i >= 0; i++) {
    console.log("Iteration: " + "Hrithik", i);
    if (i >= 5) {
        break;
    }
}

console.log("we use while loop when we don't know how many times we want to iterate, but we want to keep iterating until a certain condition is met.");
console.log("while loop example");
let j = 0;
while (j < 5) {
    console.log("Iteration: " + "Hrithik", j);
    j++; //this is important to avoid infinite loop, we need to increment the value of j in each iteration
}

console.log("do while loop example");
let k = 0;
do {
    console.log("Iteration: " + "Hrithik", k);
    k++;
} while (k < 5);
console.log("In the above example, the code block will execute at least once, even if the condition is false, because the condition is checked after the code block is executed.");

console.log("continue and break statements in loops");
console.log("The continue statement is used to skip the current iteration of a loop and move on to the next iteration. The break statement is used to exit a loop prematurely, before the loop condition is false.");
console.log("continue statement example");
for (let i = 0; i < 10; i++) {
    if (i === 5) {
        continue; // Skip the rest of the code in this iteration
    }
    console.log("Iteration: " + "Hrithik", i);
}
console.log("break statement example");
for (let i = 0; i < 10; i++) {
    if (i === 5) {
        break; // Exit the loop
    }
    console.log("Iteration: " + "Hrithik", i);
}