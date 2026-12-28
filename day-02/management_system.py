import json
from pathlib import Path

FILE = Path("employees.json")

def load():
    if FILE.exists():
        try:
            return json.loads(FILE.read_text(encoding="utf-8"))
        except json.JSONDecodeError:
            print("Data file is invalid; starting with an empty list.")
    return []

def save(rows):
    FILE.write_text(json.dumps(rows, indent=2), encoding="utf-8")

def main():
    rows = load()
    while True:
        print("\n1 Add  2 List  3 Search  4 Delete  5 Statistics  0 Exit")
        choice = input("Choose: ").strip()
        if choice == "1":
            name = input("Name: ").strip()
            department = input("Department: ").strip()
            try:
                salary = float(input("Salary: "))
            except ValueError:
                print("Salary must be numeric."); continue
            rows.append({"id": max([r["id"] for r in rows], default=0)+1,
                         "name": name, "department": department, "salary": salary})
            save(rows); print("Added.")
        elif choice == "2":
            for row in rows: print(row)
        elif choice == "3":
            term = input("Search name: ").lower()
            for row in rows:
                if term in row["name"].lower(): print(row)
        elif choice == "4":
            try: ident = int(input("ID: "))
            except ValueError: print("Enter a numeric ID."); continue
            rows = [r for r in rows if r["id"] != ident]; save(rows); print("Deleted if it existed.")
        elif choice == "5":
            print("Records:", len(rows), "Average salary:",
                  sum(r["salary"] for r in rows)/len(rows) if rows else 0)
        elif choice == "0": break
        else: print("Invalid choice.")

if __name__ == "__main__": main()
