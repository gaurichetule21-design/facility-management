// 1. Variables
let employeeName = "Gauri";
const company = "Smart Facility Management";

console.log("Employee:", employeeName);
console.log("Company:", company);

// 2. Data types
let age = 23;
let salary = 35000;
let isActive = true;
let skills = ["JavaScript", "Python", "SQL"];
let employee = {
    id: 1,
    name: "Gauri",
    department: "Engineering"
};

console.log(typeof age);
console.log(typeof isActive);
console.log(skills);
console.log(employee);

// 3. Normal and arrow functions
function greet(name) {
    return `Hello, ${name}!`;
}

const calculateBonus = (salary, percentage) => {
    return salary * percentage / 100;
};

console.log(greet(employeeName));
console.log("Bonus:", calculateBonus(salary, 10));

// 4. Destructuring
const { name, department } = employee;
console.log(name, department);

const [firstSkill, secondSkill] = skills;
console.log(firstSkill, secondSkill);

// 5. Spread operator
const updatedSkills = [...skills, "React"];
console.log(updatedSkills);

// 6. Rest parameters
function calculateTotal(...numbers) {
    return numbers.reduce((total, number) => total + number, 0);
}

console.log("Total:", calculateTotal(100, 200, 300));

// 7. Template literals
console.log(`${employee.name} works in ${employee.department}.`);
