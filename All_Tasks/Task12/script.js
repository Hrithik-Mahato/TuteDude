const principal = 100000;
const rate = 10 / 100;
const n = 1;
const time = 3;
const amount = principal * (1 + rate / n) ** (n * time);
const compoundInterest = amount - principal;
console.log(`The compound interest after ${time} years of time is ${compoundInterest}.`);
