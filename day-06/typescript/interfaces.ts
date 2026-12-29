// 1. Primitive types
let employeeName: string = "Amit";
let age: number = 25;
let isActive: boolean = true;

console.log(employeeName, age, isActive);

// 2. Arrays
let skills: string[] = ["JavaScript", "React", "TypeScript"];
console.log(skills);

// 3. Objects
let employee: {
    id: number;
    name: string;
    department: string;
} = {
    id: 1,
    name: "Amit",
    department: "IT"
};

console.log(employee);

// 4. Union types
let employeeId: number | string = 101;
employeeId = "EMP101";

console.log(employeeId);

// 5. Enum
enum Department {
    IT = "IT",
    HR = "HR",
    Finance = "Finance"
}

let department: Department = Department.IT;
console.log(department);

// 6. Optional properties
interface Employee {
    id: number;
    name: string;
    email?: string;
    salary: number;
    getDetails(): string;
    getSalary(): number;
}

const person: Employee = {
    id: 2,
    name: "Priya",
    salary: 50000,
    getDetails(): string {
        return `${this.name} (ID: ${this.id})`;
    },
    getSalary(): number {
        return this.salary;
    }
};

console.log(person);

// 7. Functions
function calculateSalary(basic: number, bonus: number): number {
    return basic + bonus;
}

console.log(calculateSalary(30000, 5000));

// 8. Type narrowing
function displayId(id: number | string): void {
    if (typeof id === "number") {
        console.log("Numeric ID:", id);
    } else {
        console.log("String ID:", id.toUpperCase());
    }
}

displayId(101);
displayId("emp101");