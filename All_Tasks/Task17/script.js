const divide = (a, b) => {

    return new Promise((resolve, reject) => {

        if (b === 0) {
            reject(new Error("Division by zero is not allowed."));
            return;
        }

        resolve(a / b);

    });

};