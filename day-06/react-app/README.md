# DAY 6 — TypeScript + React Employee Dashboard

## 1. Overview

Day 6 focuses on learning TypeScript and React and building a component-based Employee Management Dashboard.

The project converts the Employee Management application developed on Day 5 into a modern React application using TypeScript.

The dashboard allows users to manage employee records, view statistics, search employees, filter departments, sort records, and perform CRUD operations through API integration.

## 2. Objectives

- Understand TypeScript fundamentals and type safety.
- Learn interfaces, type aliases, union types, enums, and generics.
- Understand classes, inheritance, and access modifiers.
- Learn React components, JSX, props, and state management.
- Implement React hooks such as `useState` and `useEffect`.
- Handle forms and user events.
- Integrate REST APIs using Fetch API.
- Implement CRUD operations.
- Add form validation and error handling.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| TypeScript | Static typing |
| React | Frontend development |
| Vite | Development server and build tool |
| HTML5 | Application structure |
| CSS3 | Application styling |
| JavaScript | Application logic |
| Node.js | Backend runtime |
| REST API | Frontend-backend communication |

## 4. Project Structure

```text
day-06/
│
├── typescript/
│   ├── basics.ts
│   ├── interfaces.ts
│   ├── generics.ts
│   └── oop.ts
│
├── react-app/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.tsx
│   │   │   ├── EmployeeForm.tsx
│   │   │   ├── EmployeeList.tsx
│   │   │   └── EmployeeDetails.tsx
│   │   │
│   │   ├── services/
│   │   │   └── employeeService.ts
│   │   │
│   │   ├── types/
│   │   │   └── Employee.ts
│   │   │
│   │   ├── App.tsx
│   │   ├── App.css
│   │   └── index.css
│   │
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
│
└── README.md
```

## 5. TypeScript Concepts Implemented

- Primitive data types
- Arrays and objects
- Interfaces and type aliases
- Union types and enums
- Optional properties
- Functions and type narrowing
- Generics and reusable types
- Classes and inheritance
- Public and private access modifiers

## 6. React Features Implemented

### Employee Dashboard

Displays:
- Total number of employees
- Average employee salary
- Number of departments

### Employee Management

- View employee records.
- Add new employees.
- Edit existing employee details.
- Delete employee records.
- View individual employee details.

### Search and Filtering

- Search employees by name or email.
- Filter employees by department.
- Sort employees alphabetically (A–Z and Z–A).

### Form Validation

- Employee name and email are required.
- Email format validation.
- Department and position validation.
- Salary must be greater than zero.
- Joining date is required.

### API Integration

The React application communicates with the Day 5 Node.js backend through REST API endpoints.

| HTTP Method | Operation |
|---|---|
| GET | Retrieve employees |
| POST | Add employee |
| PUT | Update employee |
| DELETE | Delete employee |

## 7. Installation and Execution

### Step 1: Navigate to the React application

```bash
