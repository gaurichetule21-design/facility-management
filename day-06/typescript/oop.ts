
class Employee {
    constructor(
        public name: string,
        public salary: number
    ) {}

    getDetails(): string {
        return `${this.name} earns ${this.salary}`;
    }

    getSalary(): number {
        return this.salary;
    }
}

class Manager extends Employee {
    constructor(name: string, salary: number, public teamSize: number) {
        super(name, salary);
    }

    showTeam(): void {
        console.log(`${this.name} manages ${this.teamSize} employees`);
    }
}

const manager = new Manager("Amit", 60000, 5);

console.log(manager.getDetails());
console.log(manager.getSalary());

manager.showTeam();