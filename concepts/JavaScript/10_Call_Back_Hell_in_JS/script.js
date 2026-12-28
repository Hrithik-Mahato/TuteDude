//synchronous and asynchronus function
console.log("One")
console.log("Two")
setTimeout(function(){
    console.log("This will executed after 3 second");
},3000)
console.log("Three");

function getCandies(){
    setTimeout(() => {
        const candiess = "🍬🍬🍬"
        console.log("here is you candie after 5sec",candiess);
        return candiess;
    }, 5000);
}
console.log(getCandies());

