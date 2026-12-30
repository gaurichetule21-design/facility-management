# Day 9 – Angular & TypeScript REST API Integration

## Project: Smart Facility Management System

### 1. Overview
Developed a frontend application using Angular and TypeScript and integrated it with the Laravel REST API developed on Day 8.

### 2. Technologies Used
- Angular 22
- TypeScript
- HTML5
- SCSS
- Laravel REST API
- MySQL
- RxJS
- Angular Router
- Reactive Forms
- HttpClient

### 3. Application Modules

**Dashboard**
- Displays total facilities.
- Displays total inspections.
- Displays open complaints.
- Displays resolved complaints.
- Fetches live data from backend APIs.

**Facilities**
- Displays facility records.
- Supports facility search.
- Provides facility details.

**Inspections**
- Displays inspection records.
- Supports search by facility, inspector, status, and remarks.
- Shows completed and attention-required inspection counts.

**New Inspection**
- Uses Angular Reactive Forms.
- Loads facilities and inspectors from API data.
- Validates user input.
- Submits inspection records to Laravel API.

**Complaints**
- Displays complaint records.
- Shows facility and reported-user information.
- Supports search and status filtering.
- Displays Pending, In Progress, and Resolved statuses.

### 4. API Integration

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/facilities | Retrieve facilities |
| GET | /api/inspections | Retrieve inspections |
| POST | /api/inspections | Create inspection |
| GET | /api/complaints | Retrieve complaints |

### 5. Angular Concepts Implemented
- Components and standalone components
- Services and dependency injection
- TypeScript interfaces
- HttpClient
- Observables and subscriptions
- Angular routing
- Reactive Forms
- Template-driven forms
- Data binding
- Search and filtering
- Error handling
- ChangeDetectorRef

### 6. Project Structure

```text
day-09/
├── angular-app/
│   └── src/
│       └── app/
│           ├── components/
│           ├── models/
│           ├── pages/
│           ├── services/
│           ├── app.routes.ts
│           └── app.config.ts
└── README.md
```

### 7. Testing
- Verified all six application pages.
- Tested Laravel API integration.
- Verified dashboard metrics.
- Tested facility and inspection search.
- Tested complaint search and status filters.
- Successfully submitted a new inspection.
- Verified sidebar navigation.
- Confirmed successful Angular compilation.

### 8. Outcome
Successfully developed and tested an Angular-based Facility Management frontend integrated with Laravel REST APIs and MySQL database.