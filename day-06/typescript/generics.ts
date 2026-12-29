
function getValue<T>(value: T): T {
    return value;
}

console.log(getValue<string>("Hello TypeScript"));
console.log(getValue<number>(100));

function getArray<T>(items: T[]): T[] {
    return items;
}

const employeeNames = getArray<string>([
    "Amit",
    "Priya",
    "Rahul"
]);

console.log(employeeNames);

// Generic interface
interface ApiResponse<T> {
    success: boolean;
    data: T;
}

const response: ApiResponse<string[]> = {
    success: true,
    data: ["IT", "HR", "Finance"]
};

console.log(response);