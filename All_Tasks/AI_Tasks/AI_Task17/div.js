// Promise-based Divide Function

const divide = (a, b) => {

    return new Promise((resolve, reject) => {

        // Check division by zero
        if (b === 0) {
            reject(new Error("Division by zero is not allowed."));
            return;
        }

        // Perform division
        resolve(a / b);

    });

};


// Function to run test cases

const runTests = async () => {

    const cases = [
        [10, 2],
        [10, 0],
        [0, 5],
        [7, 2],
        [-12, 3]
    ];

    for (const [a, b] of cases) {

        console.log(`Dividing ${a} by ${b}...`);

        try {

            const result = await divide(a, b);

            console.log("Result:", result);

        } catch (error) {

            console.log("Error:", error.message);

        }
    }
};


// Execute test cases
runTests();