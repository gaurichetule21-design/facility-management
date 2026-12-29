
# EMPLOYEE MANAGEMENT APPLICATION

import json
from pathlib import Path

DATA_FILE = Path(__file__).with_name("employees.json")

def load_employees():
    """Load employee records from the JSON file."""
    if not DATA_FILE.exists():
        return []

    try:
        with open(DATA_FILE, "r", encoding="utf-8") as file:
            return json.load(file)
    except (json.JSONDecodeError, OSError):
        print("Warning: Could not read employee data.")
        return []


def save_employees(employees):
    """Save employee records to the JSON file."""
    with open(DATA_FILE, "w", encoding="utf-8") as file:
        json.dump(employees, file, indent=4)


def get_next_id(employees):
    """Generate the next available employee ID."""
    if not employees:
        return 1

    return max(employee["id"] for employee in employees) + 1


def add_employee(employees):
    print("\n--- ADD EMPLOYEE ---")

    name = input("Enter employee name: ").strip()
    if not name:
        print("Name cannot be empty.")
        return

    department = input("Enter department: ").strip()
    if not department:
        print("Department cannot be empty.")
        return

    try:
        salary = float(input("Enter salary: "))
        if salary < 0:
            print("Salary cannot be negative.")
            return
    except ValueError:
        print("Please enter a valid salary.")
        return

    employee = {
        "id": get_next_id(employees),
        "name": name,
        "department": department,
        "salary": salary
    }

    employees.append(employee)
    save_employees(employees)

    print(f"Employee added successfully! ID: {employee['id']}")


def list_employees(employees):
    print("\n--- EMPLOYEE LIST ---")

    if not employees:
        print("No employees found.")
        return

    print("-" * 65)
    print(f"{'ID':<8}{'NAME':<20}{'DEPARTMENT':<20}{'SALARY':>12}")
    print("-" * 65)

    for employee in employees:
        print(
            f"{employee['id']:<8}"
            f"{employee['name']:<20}"
            f"{employee['department']:<20}"
            f"{employee['salary']:>12.2f}"
        )

    print("-" * 65)


def search_employee(employees):
    print("\n--- SEARCH EMPLOYEE ---")

    search_value = input("Enter employee ID or name: ").strip()

    if not search_value:
        print("Please enter an ID or name.")
        return

    matches = []

    for employee in employees:
        if (
            search_value.lower() == str(employee["id"]).lower()
            or search_value.lower() in employee["name"].lower()
        ):
            matches.append(employee)

    if matches:
        for employee in matches:
            print(employee)
    else:
        print("Employee not found.")


def update_employee(employees):
    print("\n--- UPDATE EMPLOYEE ---")

    try:
        employee_id = int(input("Enter employee ID to update: "))
    except ValueError:
        print("Invalid employee ID.")
        return

    for employee in employees:
        if employee["id"] == employee_id:

            print("Leave a field blank to keep its current value.")

            new_name = input(
                f"New name [{employee['name']}]: "
            ).strip()

            new_department = input(
                f"New department [{employee['department']}]: "
            ).strip()

            new_salary = input(
                f"New salary [{employee['salary']}]: "
            ).strip()

            if new_name:
                employee["name"] = new_name

            if new_department:
                employee["department"] = new_department

            if new_salary:
                try:
                    salary = float(new_salary)

                    if salary < 0:
                        print("Salary cannot be negative.")
                        return

                    employee["salary"] = salary

                except ValueError:
                    print("Invalid salary. Update cancelled.")
                    return

            save_employees(employees)
            print("Employee updated successfully!")
            return

    print("Employee not found.")


def delete_employee(employees):
    print("\n--- DELETE EMPLOYEE ---")

    try:
        employee_id = int(input("Enter employee ID to delete: "))
    except ValueError:
        print("Invalid employee ID.")
        return

    for employee in employees:
        if employee["id"] == employee_id:
            confirm = input(
                f"Delete {employee['name']}? (yes/no): "
            ).strip().lower()

            if confirm == "yes":
                employees.remove(employee)
                save_employees(employees)
                print("Employee deleted successfully!")
            else:
                print("Delete operation cancelled.")

            return

    print("Employee not found.")


def highest_salary(employees):
    print("\n--- HIGHEST SALARY ---")

    if not employees:
        print("No employee records available.")
        return

    highest = max(employees, key=lambda employee: employee["salary"])

    print(f"Employee: {highest['name']}")
    print(f"Department: {highest['department']}")
    print(f"Salary: {highest['salary']:.2f}")


def average_salary(employees):
    print("\n--- AVERAGE SALARY ---")

    if not employees:
        print("No employee records available.")
        return

    total_salary = sum(
        employee["salary"] for employee in employees
    )

    average = total_salary / len(employees)

    print(f"Total employees: {len(employees)}")
    print(f"Average salary: {average:.2f}")


def filter_department(employees):
    print("\n--- DEPARTMENT FILTER ---")

    department = input("Enter department name: ").strip()

    if not department:
        print("Department name cannot be empty.")
        return

    results = [
        employee for employee in employees
        if employee["department"].lower() == department.lower()
    ]

    if results:
        for employee in results:
            print(employee)
    else:
        print("No employees found in this department.")


def main():
    employees = load_employees()

    while True:
        print("\n===================================")
        print("       EMPLOYEE MANAGEMENT")
        print("===================================")
        print("1. Add Employee")
        print("2. Update Employee")
        print("3. Delete Employee")
        print("4. Search Employee")
        print("5. List All Employees")
        print("6. Highest Salary")
        print("7. Average Salary")
        print("8. Department Filter")
        print("9. Exit")
        print("===================================")

        choice = input("Enter your choice (1-9): ").strip()

        if choice == "1":
            add_employee(employees)

        elif choice == "2":
            update_employee(employees)

        elif choice == "3":
            delete_employee(employees)

        elif choice == "4":
            search_employee(employees)

        elif choice == "5":
            list_employees(employees)

        elif choice == "6":
            highest_salary(employees)

        elif choice == "7":
            average_salary(employees)

        elif choice == "8":
            filter_department(employees)

        elif choice == "9":
            print("Thank you for using Employee Management!")
            break

        else:
            print("Invalid choice. Please select 1 to 9.")


if __name__ == "__main__":
    main()
