const divide=(a,b)=>{
    return new Promise((resolve,reject)=>{
        if(b===0){
            reject(new Error("Division by zero is not allowed."));
            return;
        }
        resolve(a/b);
    });
};

const runTestsCases = async()=>{
    const cases=[
        [40,2],[50,5],[4,0],[4,4],[1,0],[0,6]
    ];
    for (const [a,b] of cases){
        console.log(`Dividing ${a} by ${b} is..`);
        try{
            const result=await divide(a,b);
            console.log("Result:",result);
            
        }catch(error){
            console.log("Error:", error.message);
        }
    };
};

runTestsCases();