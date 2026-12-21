const numbers = [4, 1, 8, 3, 11, 6, 7, 13, 20, 34]
function findMaximum(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

const calculateSum = function (arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
};

const countOdd = (arr) => {
    let count = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 !== 0) {
            count++;}}
    return count;
};

console.log("Given Array:", numbers);
console.log("Maximum Number:", findMaximum(numbers));
console.log("Sum of Elements:", calculateSum(numbers));
console.log("Count of Odd Numbers:", countOdd(numbers));