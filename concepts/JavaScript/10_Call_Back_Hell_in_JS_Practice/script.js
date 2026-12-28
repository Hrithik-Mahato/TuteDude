console.log(10 / 2);
console.log(10 / 0);
console.log(0 / 5);
console.log(0 / 0);
console.log("b=0");

// let b1=0;
// if (b1 === 0) {
//     console.log("Division by zero is not allowed.");
// }


// function divide(a,b){
//     return a/b;
// }
// console.log(divide(10,2));

// const the_divide=(a,b)=>{
//     return a/b;
// }
// console.log("This is from the divide "+the_divide(9,3));

// const myPromised=new Promise(
//     (resolve,reject)=>{
//         resolve("Food delivered successfully!");
//     });
// myPromised.then((message)=>{console.log(message);
// })

// const foodAvailable = false;

// const myPromise = new Promise(
//     (resolve, reject) => {
//     if (foodAvailable) {resolve("Food delivered!");} 
//     else {reject(new Error("Food unavailable!"));}
//     });

// myPromise.then((message) => {console.log(message);})
//          .catch((error) => {console.log(error.message);});


// const divide2=(a,b) =>{
//     return{
//         status:"Sucess",
//         value: a/b 
//     };
// };
// const result = divide2(10,2);
// console.log(result.value);

// const divide = (a, b) => {

//     const box = {
//         status: "success",
//         value: a / b
//     };

//     return box;
// };

// const result = divide(20, 4);

// console.log(result);

// const divide = (a,b) =>{
//     const box1={
//         status:"success",
//         value:a/b 
//     }
//     const box2={
//         status:"failed",
//         message:"Division by Zero"
//     }
//     if(b==0){
//         return box2;
//     }
//     return box1;
// }
// const result = divide(10,0)
// console.log(result.message);

const getSeats = () => {

    const box = {
        status: "pending",
        value: undefined
    };

    setTimeout(() => {
        box.status = "success";
        box.value = 15;
    }, 3000);

    return box;
};

const result = getSeats();

console.log(result.status);

console.log(result.value);

setTimeout(() => {
    console.log(result.value);
}, 5000);