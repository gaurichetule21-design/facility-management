const employees = [
    { id: 1, name: "Amit", department: "IT", salary: 40000 },
    { id: 2, name: "Priya", department: "HR", salary: 35000 },
    { id: 3, name: "Rahul", department: "IT", salary: 50000 },
    { id: 4, name: "Sneha", department: "Finance", salary: 45000 },
    { id: 5, name: "Neha", department: "HR", salary: 30000 }
];

// 1. map: Get employee names
const names = employees.map(emp => emp.name);
console.log("Names:", names);

// 2. filter: Employees from IT
const itEmployees = employees.filter(
    emp => emp.department === "IT"
);
console.log("IT Employees:", itEmployees);

// 3. reduce: Total salary
const totalSalary = employees.reduce(
    (total, emp) => total + emp.salary, 0
);
console.log("Total Salary:", totalSalary);

// 4. find: Find one employee
const employee = employees.find(emp => emp.id === 3);
console.log("Found:", employee);

// 5. some: Check whether any salary exceeds 45000
console.log(
    "Salary above 45000:",
    employees.some(emp => emp.salary > 45000)
);

// 6. every: Check whether all employees earn above 20000
console.log(
    "All earn above 20000:",
    employees.every(emp => emp.salary > 20000)
);

// 7. sort: Sort by salary (copy first)
const sortedEmployees = [...employees].sort(
    (a, b) => a.salary - b.salary
);
console.log("Sorted:", sortedEmployees);
