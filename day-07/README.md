# Day 7 — Next.js + Node.js Employee Management System

## Project Overview

This project is an Employee Management System developed using Next.js, TypeScript, Node.js, and Express.js.

The application allows users to manage employee records through a web interface and RESTful APIs. It demonstrates Next.js App Router, React components, API integration, backend architecture, middleware, and CRUD operations.

## Technologies Used

### Frontend
- Next.js
- React
- TypeScript
- HTML and CSS

### Backend
- Node.js
- Express.js
- REST API
- JavaScript
- CORS
- dotenv

### Development Tools
- Visual Studio Code
- npm
- Postman / Web Browser
- Git and GitHub

## Project Structure

```text
day-07/
│
├── nextjs-app/
│   ├── src/
│   │   ├── app/
│   │   │   ├── employees/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── create/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── [id]/
│   │   │   │       ├── page.tsx
│   │   │   │       └── edit/
│   │   │   │           └── page.tsx
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   └── globals.css
│   │   ├── services/
│   │   │   └── employeeService.ts
│   │   └── types/
│   │       └── Employee.ts
│   └── package.json
│
├── node-api/
│   ├── src/
│   │   ├── controllers/
│   │   │   └── employeeController.js
│   │   ├── models/
│   │   │   └── employeeModel.js
│   │   ├── routes/
│   │   │   └── employeeRoutes.js
│   │   ├── services/
│   │   │   └── employeeService.js
│   │   ├── middleware/
│   │   │   └── errorHandler.js
│   │   └── server.js
│   ├── data/
│   ├── .env
│   ├── .gitignore
│   └── package.json
│
└── README.md
```

## Features

### Employee Management
- Add new employees.
- View all employees.
- View individual employee details.
- Edit employee information.
- Delete employee records.
- Validate required employee fields.

### Frontend Features
- Next.js App Router.
- Dynamic employee routes.
- React state management.
- API integration using Fetch API.
- Loading and error states.
- Employee creation and editing forms.

### Backend Features
- Express.js REST API.
- Modular backend architecture.
- Routes and controllers.
- Service and model layers.
- CORS configuration.
- JSON request handling.
- Centralized error-handling middleware.

## Employee Information

Each employee record contains:

- Employee ID
- Name
- Email
- Department
- Position
- Salary
- Joining Date

## REST API Endpoints

Base URL: `http://localhost:5000`

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/employees` | Get all employees |
| GET | `/api/employees/:id` | Get employee by ID |
| POST | `/api/employees` | Create employee |
| PUT | `/api/employees/:id` | Update employee |
| DELETE | `/api/employees/:id` | Delete employee |

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/gaurichetule21-design/facility-management.git
```

### 2. Start the Backend

```bash
cd day-07/node-api
npm install
```

Create a `.env` file:

```env
PORT=5000
```

Start the API:

```bash
npm run dev
```

Backend URL:

`http://localhost:5000`

### 3. Start the Frontend

Open another terminal:

```bash
cd day-07/nextjs-app
npm install
```

Create `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api/employees
```

Start Next.js:

```bash
npm run dev
```

Frontend URL:

`http://localhost:3000`

## Application Routes

| Route | Purpose |
|---|---|
| `/` | Home page |
| `/employees` | Employee list |
| `/employees/create` | Add employee |
| `/employees/[id]` | Employee details |
| `/employees/[id]/edit` | Edit employee |

## Testing

The following operations were tested successfully:

- Creating employee records.
- Retrieving all employee records.
- Retrieving individual employee details.
- Updating employee information.
- Deleting employee records.
- Connecting the Next.js frontend to the Express backend.