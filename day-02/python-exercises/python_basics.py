
# PYTHON DEVELOPMENT
# Python Fundamentals and Practice

import math
import json
from pathlib import Path


# 1. VARIABLES AND DATA TYPES
name = "Gauri"
age = 23
salary = 35000.50
is_employee = True

print("\n1. VARIABLES AND DATA TYPES")
print("Name:", name, type(name))
print("Age:", age, type(age))
print("Salary:", salary, type(salary))
print("Employee:", is_employee, type(is_employee))


# 2. LIST, TUPLE, SET AND DICTIONARY
print("\n2. PYTHON COLLECTIONS")

marks = [75, 85, 90, 85]
subjects = ("Python", "Java", "SQL")
unique_marks = set(marks)

student = {
    "name": "Rahul",
    "age": 22,
    "marks": 85
}

print("List:", marks)
print("Tuple:", subjects)
print("Set:", unique_marks)
print("Dictionary:", student)


# 3. CONDITIONS
print("\n3. CONDITIONAL STATEMENTS")

score = 78

if score >= 90:
    print("Grade A")
elif score >= 75:
    print("Grade B")
elif score >= 60:
    print("Grade C")
else:
    print("Needs improvement")


# 4. LOOPS
print("\n4. LOOPS")

print("For loop:")
for number in range(1, 6):
    print(number, end=" ")

print("\nWhile loop:")
count = 1

while count <= 5:
    print(count, end=" ")
    count += 1


# 5. FUNCTIONS
print("\n\n5. FUNCTIONS")

def calculate_total(numbers):
    return sum(numbers)

def calculate_average(numbers):
    if not numbers:
        return 0
    return sum(numbers) / len(numbers)

print("Total:", calculate_total([70, 80, 90]))
print("Average:", calculate_average([70, 80, 90]))


# 6. LAMBDA FUNCTION
print("\n6. LAMBDA")

square = lambda number: number * number

print("Square of 5:", square(5))


# 7. LIST COMPREHENSION
print("\n7. LIST COMPREHENSION")

numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

even_numbers = [number for number in numbers if number % 2 == 0]

squares = [number ** 2 for number in numbers]

print("Even numbers:", even_numbers)
print("Squares:", squares)


# 8. MODULES
print("\n8. MODULES")

print("Square root of 25:", math.sqrt(25))
print("Value of pi:", math.pi)


# 9. EXCEPTION HANDLING
print("\n9. EXCEPTION HANDLING")

try:
    number = int(input("Enter a number for division: "))
    result = 100 / number
    print("Result:", result)

except ValueError:
    print("Please enter a valid integer.")

except ZeroDivisionError:
    print("Division by zero is not allowed.")

finally:
    print("Division operation completed.")


# 10. FILE HANDLING
print("\n10. FILE HANDLING")

file_path = Path(__file__).with_name("sample.txt")

# Write to a file
with open(file_path, "w", encoding="utf-8") as file:
    file.write("Python Day 2 Practice\n")
    file.write("Learning file handling.")

# Read from a file
with open(file_path, "r", encoding="utf-8") as file:
    content = file.read()

print("File content:")
print(content)


# 11. CLASSES AND OBJECTS
print("\n11. CLASSES AND OBJECTS")

class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def display(self):
        print(f"Student: {self.name}, Marks: {self.marks}")


student1 = Student("Priya", 90)
student1.display()


# 12. INHERITANCE
print("\n12. INHERITANCE")

class Employee:
    def __init__(self, name):
        self.name = name

    def show_name(self):
        print("Employee name:", self.name)


class Developer(Employee):
    def __init__(self, name, programming_language):
        super().__init__(name)
        self.programming_language = programming_language

    def show_details(self):
        self.show_name()
        print("Programming language:", self.programming_language)


developer = Developer("Rahul", "Python")
developer.show_details()


# 13. ENCAPSULATION
print("\n13. ENCAPSULATION")

class BankAccount:
    def __init__(self, balance):
        self.__balance = balance

    def deposit(self, amount):
        if amount > 0:
            self.__balance += amount

    def get_balance(self):
        return self.__balance


account = BankAccount(5000)
account.deposit(1000)

print("Account balance:", account.get_balance())


# 14. JSON FILE HANDLING
print("\n14. JSON FILE HANDLING")

json_path = Path(__file__).with_name("student.json")

student_data = {
    "name": "Amit",
    "age": 21,
    "course": "Computer Science"
}

with open(json_path, "w", encoding="utf-8") as file:
    json.dump(student_data, file, indent=4)

with open(json_path, "r", encoding="utf-8") as file:
    loaded_data = json.load(file)

print("JSON data:", loaded_data)


print("\nAll Python fundamentals demonstrated successfully!")
