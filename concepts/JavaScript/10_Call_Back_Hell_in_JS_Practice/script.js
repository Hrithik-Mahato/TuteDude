console.log(10 / 2);
console.log(10 / 0);
console.log(0 / 5);
console.log(0 / 0);
console.log("b=0");

let b1=0;
if (b1 === 0) {
    console.log("Division by zero is not allowed.");
}


function divide(a,b){
    return a/b;
}
console.log(divide(10,2));

const the_divide=(a,b)=>{
    return a/b;
}
console.log("This is from the divide "+the_divide(9,3));

const myPromise=new Promise(
    (resolve,reject)=>{
        resolve("Food delivered successfully!");
    });
myPromise.then((message)=>{console.log(message);
})