// 1. Scope
const company = "ABC Technologies";

function showCompany() {
    const department = "IT";
    console.log(company, department);
}

showCompany();

// 2. Closure
function createCounter() {
    let count = 0;

    return function () {
        count++;
        return count;
    };
}

const counter = createCounter();

console.log(counter());
console.log(counter());
console.log(counter());

// 3. Hoisting
console.log(greeting());

function greeting() {
    return "Welcome to JavaScript!";
}

// 4. Callback
function processEmployee(name, callback) {
    callback(name);
}

processEmployee("Amit", function (name) {
    console.log("Processing:", name);
});

// 5. Promise
const employeePromise = new Promise((resolve, reject) => {
    const success = true;

    if (success) {
        resolve("Employee data loaded!");
    } else {
        reject("Unable to load employee data.");
    }
});

employeePromise
    .then(message => console.log(message))
    .catch(error => console.log(error));

// 6. Async / Await
async function loadEmployee() {
    try {
        const result = await employeePromise;
        console.log("Async result:", result);
    } catch (error) {
        console.log(error);
    }
}

loadEmployee();

// 7. Error handling
try {
    throw new Error("Example error");
} catch (error) {
    console.log("Error:", error.message);
}
