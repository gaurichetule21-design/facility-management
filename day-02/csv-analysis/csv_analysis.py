
# DAY 2 - CSV DATA ANALYSIS
# Uses Python's built-in csv module.

import csv
from pathlib import Path
from collections import Counter, defaultdict


CSV_FILE = Path(__file__).with_name("employees.csv")


def read_csv_file(filename):
    """Read records from a CSV file."""

    try:
        with open(filename, "r", newline="", encoding="utf-8-sig") as file:
            reader = csv.DictReader(file)

            if not reader.fieldnames:
                raise ValueError("CSV file has no header.")

            records = list(reader)

            return records, reader.fieldnames

    except FileNotFoundError:
        print("Error: CSV file not found.")
        return [], []

    except OSError as error:
        print("File reading error:", error)
        return [], []


def count_missing_values(records, columns):
    """Count missing values in every column."""

    print("\n--- MISSING VALUES ---")

    total_missing = 0

    for column in columns:
        missing = sum(
            1 for record in records
            if not record.get(column, "").strip()
        )

        total_missing += missing
        print(f"{column}: {missing}")

    print("Total missing values:", total_missing)


def find_duplicate_records(records, columns):
    """Find duplicate complete rows."""

    print("\n--- DUPLICATE RECORDS ---")

    seen = set()
    duplicates = []

    for index, record in enumerate(records, start=2):
        row = tuple(
            record.get(column, "").strip().lower()
            for column in columns
        )

        if row in seen:
            duplicates.append(index)
        else:
            seen.add(row)

    print("Duplicate record count:", len(duplicates))

    if duplicates:
        print("Duplicate CSV row numbers:", duplicates)
    else:
        print("No duplicate records found.")


def numeric_statistics(records, columns):
    """Calculate averages, minimum and maximum."""

    print("\n--- NUMERIC STATISTICS ---")

    for column in columns:
        values = []

        for record in records:
            value = record.get(column, "").strip()

            if not value:
                continue

            try:
                values.append(float(value))
            except ValueError:
                continue

        if not values:
            continue

        average = sum(values) / len(values)

        print(f"\nColumn: {column}")
        print("Valid values:", len(values))
        print("Average:", round(average, 2))
        print("Minimum:", min(values))
        print("Maximum:", max(values))


def category_statistics(records):
    """Calculate department-wise employee statistics."""

    print("\n--- DEPARTMENT-WISE STATISTICS ---")

    categories = defaultdict(list)

    for record in records:
        department = record.get("Department", "").strip()
        salary = record.get("Salary", "").strip()

        if not department:
            continue

        try:
            categories[department].append(float(salary))
        except ValueError:
            categories[department]

    if not categories:
        print("No category data found.")
        return

    for department, salaries in categories.items():

        print(f"\nDepartment: {department}")
        print("Employee records:", sum(
            1 for record in records
            if record.get("Department", "").strip() == department
        ))

        print("Valid salary values:", len(salaries))

        if salaries:
            print("Average salary:", round(
                sum(salaries) / len(salaries), 2
            ))
            print("Minimum salary:", min(salaries))
            print("Maximum salary:", max(salaries))
        else:
            print("No valid salary values.")


def analyze_csv():
    """Run complete CSV analysis."""

    print("=" * 50)
    print("          CSV DATA ANALYSIS")
    print("=" * 50)

    records, columns = read_csv_file(CSV_FILE)

    if not columns:
        return

    print("\n--- GENERAL INFORMATION ---")
    print("File:", CSV_FILE.name)
    print("Total records:", len(records))
    print("Total columns:", len(columns))
    print("Column names:", columns)

    count_missing_values(records, columns)

    find_duplicate_records(records, columns)

    numeric_columns = ["Age", "Salary"]
    numeric_statistics(records, numeric_columns)

    category_statistics(records)

    print("\n" + "=" * 50)
    print("CSV ANALYSIS COMPLETED")
    print("=" * 50)


if __name__ == "__main__":
    analyze_csv()
