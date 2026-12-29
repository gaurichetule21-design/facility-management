
# DAY 2 - EMPLOYEE MANAGEMENT SYSTEM
# JSON-based CRUD application

import json
from pathlib import Path

DATA_FILE = Path(__file__).with_name("employees.json")


# LOAD DATA
def load_employees():
    if not DATA_FILE.exists():
        return []

    try:
        with open(DATA_FILE, "r", encoding="utf-8") as file:
            data = json.load(file)

            if not isinstance(data, list):
                raise ValueError("Invalid employee data format.")

            return data

    except json.JSONDecodeError:
        print("Error: Employee JSON file is corrupted.")
        return []

    except OSError as error:
        print("File reading error:", error)
        return []


# SAVE DATA
def save_employees(employees):
    try:
        with open(DATA_FILE, "w", encoding="utf-8") as file:
            json.dump(employees, file, indent=4)

        return True

    except OSError as error:
        print("File saving error:", error)
        return False


# GENERATE EMPLOYEE ID
def generate_id(employees):
    if not employees:
        return 1

    return max(employee["id"] for employee in employees) + 1


# ADD EMPLOYEE
def add_employee(employees):
    print("\n--- ADD EMPLOYEE ---")

    name = input("Enter employee name: ").strip()
    department = input("Enter department: ").strip()

    if not name or not department:
        print("Name and department are required.")
        return

    try:
        salary = float(input("Enter salary: "))

        if salary < 0:
            raise ValueError("Salary cannot be negative.")

    except ValueError as error:
        print("Invalid salary:", error)
        return

    employee = {
        "id": generate_id(employees),
        "name": name,
        "department": department,
        "salary": salary
    }

    employees.append(employee)

    if save_employees(employees):
        print("Employee added successfully!")
    else:
        employees.pop()


# DISPLAY EMPLOYEES
def display_employees(employees):
    if not employees:
        print("No employee records found.")
        return

    print("\n" + "-" * 65)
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


# SEARCH EMPLOYEE
def search_employee(employees):
    search_value = input("Enter employee ID or name: ").strip()

    if not search_value:
        print("Search value cannot be empty.")
        return

    results = []

    for employee in employees:
        if (
            search_value.lower() == str(employee["id"]).lower()
            or search_value.lower() in employee["name"].lower()
        ):
            results.append(employee)

    if results:
        display_employees(results)
    else:
        print("Employee not found.")


# UPDATE EMPLOYEE
def update_employee(employees):
    try:
        employee_id = int(input("Enter employee ID: "))
    except ValueError:
        print("Please enter a valid ID.")
        return

    employee = next(
        (item for item in employees if item["id"] == employee_id),
        None
    )

    if employee is None:
        print("Employee not found.")
        return

    print("Leave blank to keep the existing value.")

    name = input(f"Name [{employee['name']}]: ").strip()
    department = input(
        f"Department [{employee['department']}]: "
    ).strip()
    salary = input(f"Salary [{employee['salary']}]: ").strip()

    old_employee = employee.copy()

    if name:
        employee["name"] = name

    if department:
        employee["department"] = department

    if salary:
        try:
            new_salary = float(salary)

            if new_salary < 0:
                raise ValueError("Salary cannot be negative.")

            employee["salary"] = new_salary

        except ValueError as error:
            print("Invalid salary:", error)
            return

    if save_employees(employees):
        print("Employee updated successfully!")
    else:
        employee.update(old_employee)


# DELETE EMPLOYEE
def delete_employee(employees):
    try:
        employee_id = int(input("Enter employee ID: "))
    except ValueError:
        print("Invalid employee ID.")
        return

    employee = next(
        (item for item in employees if item["id"] == employee_id),
        None
    )

    if employee is None:
        print("Employee not found.")
        return

    confirm = input(
        f"Delete {employee['name']}? (yes/no): "
    ).strip().lower()

    if confirm == "yes":
        employees.remove(employee)

        if save_employees(employees):
            print("Employee deleted successfully!")
        else:
            employees.append(employee)
    else:
        print("Delete cancelled.")


# FILTER EMPLOYEES
def filter_employees(employees):
    department = input("Enter department: ").strip()

    if not department:
        print("Department cannot be empty.")
        return

    results = [
        employee for employee in employees
        if employee["department"].lower() == department.lower()
    ]

    display_employees(results)


# SORT EMPLOYEES
def sort_employees(employees):
    print("\n1. Sort by Name")
    print("2. Sort by Salary (Low to High)")
    print("3. Sort by Salary (High to Low)")

    choice = input("Choose sorting option: ").strip()

    if choice == "1":
        results = sorted(
            employees,
            key=lambda employee: employee["name"].lower()
        )

    elif choice == "2":
        results = sorted(
            employees,
            key=lambda employee: employee["salary"]
        )

    elif choice == "3":
        results = sorted(
            employees,
            key=lambda employee: employee["salary"],
            reverse=True
        )

    else:
        print("Invalid sorting option.")
        return

    display_employees(results)


# STATISTICS
def employee_statistics(employees):
    print("\n--- EMPLOYEE STATISTICS ---")

    if not employees:
        print("No employee records available.")
        return

    salaries = [employee["salary"] for employee in employees]

    print("Total employees:", len(employees))
    print("Average salary:", round(sum(salaries) / len(salaries), 2))
    print("Minimum salary:", min(salaries))
    print("Maximum salary:", max(salaries))

    highest = max(employees, key=lambda item: item["salary"])
    lowest = min(employees, key=lambda item: item["salary"])

    print("Highest-paid employee:", highest["name"])
    print("Lowest-paid employee:", lowest["name"])

    print("\nDepartment-wise employee count:")

    departments = {}

    for employee in employees:
        department = employee["department"]
        departments[department] = departments.get(department, 0) + 1

    for department, count in departments.items():
        print(f"{department}: {count}")


# MAIN MENU
def main():
    employees = load_employees()

    while True:
        print("\n===================================")
        print("      EMPLOYEE MANAGEMENT SYSTEM")
        print("===================================")
        print("1. Add Employee")
        print("2. Update Employee")
        print("3. Delete Employee")
        print("4. Search Employee")
        print("5. Display All Employees")
        print("6. Filter by Department")
        print("7. Sort Employees")
        print("8. Employee Statistics")
        print("9. Exit")
        print("===================================")

        choice = input("Enter your choice: ").strip()

        try:
            if choice == "1":
                add_employee(employees)

            elif choice == "2":
                update_employee(employees)

            elif choice == "3":
                delete_employee(employees)

            elif choice == "4":
                search_employee(employees)

            elif choice == "5":
                display_employees(employees)

            elif choice == "6":
                filter_employees(employees)

            elif choice == "7":
                sort_employees(employees)

            elif choice == "8":
                employee_statistics(employees)

            elif choice == "9":
                print("Exiting Employee Management System.")
                break

            else:
                print("Invalid choice. Select 1 to 9.")

        except (KeyError, TypeError) as error:
            print("Data error:", error)


if __name__ == "__main__":
    main()
