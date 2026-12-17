console.log("Array In JavaScript")
// let varName=123;
// let arrName = [123, 456, 789]
let stud1="abc"
let stud2="xyz"
let stud3="lkj"

let studentArray=["abc", "xyz", "lkj", 123, true, function dummayFunction(){console.log("Dummy Function")}]
// index num           0,    1,      2,  3,   4
console.log(studentArray);
// so many protype of array, what are these?
console.log(studentArray[8])
// give undefine 
// you can store heterogeneous type of array
// also you can store object and function in array.

console.log(studentArray.length)

// it store in continegeneous memory location
let newArr=studentArray;

// update value in array
studentArray[2]="two"
console.log(studentArray);

// indexoff 

// console.log(studentArray.indexOf("abc"))
// console.log(studentArray.includes("abc"))
// push method to add someting in the end
// unshift method to add something in the start
// with pop metod to delete at end
// with shift method we delete at start of an array

// sort method to sort the array 
// slice method is to use trunced operation


