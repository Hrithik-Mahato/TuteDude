// const numbers = [10, 20, 30];

// const result = [];

// for (let i = 0; i < numbers.length; i++) {

//     result.push(numbers[i] * 2);

// }

// console.log(result);

const numbers = [10, 20, 30];

const result = numbers.map(function (num) {

    return num * 2;

});

console.log(result);