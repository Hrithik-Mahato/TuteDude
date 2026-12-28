console.log(10/2); // 5
console.log(10/0); // Infinity
console.log(0/5); // 0
console.log(0/0); // NaN (Not a Number)

let b=0;
if (b===0){
    console.log("Division by zero");
}

// Operator	Name	Purpose
// =	Assignment	Value assign karta hai
// ==	Loose Equality	Value compare karta hai, type conversion kar sakta hai
// ===	Strict Equality	Value aur data type dono compare karta hai

function divide(a,b){
    return a/b;
}
console.log(divide(10,2));

const myPromised = new Promise((resolve, reject) => {
    resolve("Food delivered successfully!");
});

myPromised.then((message) => {
    console.log(message);
});


const food_available=false;

const myPromise=new Promise((sucess, reject)=>{
    if (foodAvailable){
        sucess("Food deliver ho gaya");
    } else {
        reject(new Error("Food unavailable!"));
    }
});

myPromise.then((message)=>{console.log(message);}).catch((error)=>{console.log(error.message);
})