# Smart Facility Management System – Laravel API

## Day 8: SQL, Laravel Models, Relationships and REST APIs

### Project Overview

This project implements a RESTful API for a Smart Facility Management System using Laravel and MySQL.

The system manages facility information, inspection records, employee information, departments, and user complaints.

The API supports CRUD operations (Create, Read, Update, Delete) with input validation and Eloquent ORM relationships.

### Technology Stack

- **Backend:** PHP 8.2, Laravel 12
- **Database:** MySQL 8.0
- **API:** RESTful JSON API
- **ORM:** Laravel Eloquent
- **Testing:** PowerShell / Invoke-RestMethod
- **Development Environment:** Windows

### Project Structure

```text
laravel-api/
├── app/
│   ├── Http/
│   │   └── Controllers/
│   │       └── Api/
│   │           ├── FacilityController.php
│   │           ├── InspectionController.php
│   │           └── ComplaintController.php
│   └── Models/
│       ├── Facility.php
│       ├── Inspection.php
│       ├── Complaint.php
│       ├── Employee.php
│       ├── Department.php
│       └── User.php
├── database/
├── routes/
│   └── api.php
├── .env.example
├── artisan
├── composer.json
└── README.md
```

### Database Configuration

Database name: `smart_facility_day8`

Database tables:

1. users
2. departments
3. employees
4. facilities
5. inspections
6. complaints

Configure the database connection in your local `.env` file:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3307
DB_DATABASE=smart_facility_day8
DB_USERNAME=root
DB_PASSWORD=
```

**Note:** The database schema and sample records were created during the SQL tasks. Existing tables were reused by Laravel. Do not run migrations against this existing database unless the schema changes require them.

### Eloquent Models and Relationships

| Model | Relationship |
|---|---|
| Facility | Has many Inspections |
| Facility | Has many Complaints |
| Inspection | Belongs to Facility |
| Inspection | Belongs to Employee (Inspector) |
| Complaint | Belongs to Facility |
| Complaint | Belongs to User |
| Employee | Belongs to User |
| Employee | Belongs to Department |
| Department | Has many Employees |

### REST API Endpoints

Base URL:

```text
http://127.0.0.1:8000/api
```

#### Facility APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | /facilities | Get all facilities |
| POST | /facilities | Create facility |
| GET | /facilities/{id} | Get facility by ID |
| PUT/PATCH | /facilities/{id} | Update facility |
| DELETE | /facilities/{id} | Delete facility |

#### Inspection APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | /inspections | Get all inspections |
| POST | /inspections | Create inspection |
| GET | /inspections/{id} | Get inspection by ID |
| PUT/PATCH | /inspections/{id} | Update inspection |
| DELETE | /inspections/{id} | Delete inspection |

#### Complaint APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | /complaints | Get all complaints |
| POST | /complaints | Create complaint |
| GET | /complaints/{id} | Get complaint by ID |
| PUT/PATCH | /complaints/{id} | Update complaint |
| DELETE | /complaints/{id} | Delete complaint |

#### User API

| Method | Endpoint | Description |
|---|---|---|
| GET | /user | Get authenticated user (Sanctum protected) |

### API Validation

The API validates incoming data before saving records.

**Facilities**
- Facility name is required.
- Location is required.
- Facility type is optional.
- Condition status must be Excellent, Good, Average, or Poor.

**Inspections**
- Facility ID must exist.
- Inspector ID must reference an existing employee when provided.
- Inspection date is required.
- Condition status must be valid.
- Remarks are optional.

**Complaints**
- Facility ID must exist.
- User ID must reference an existing user when provided.
- Complaint title is required.
- Description is optional.
- Status must be Pending, In Progress, or Resolved.

### Installation and Execution

1. Clone the repository:

```bash
git clone <your-repository-url>
```

2. Navigate to the Laravel project:

```bash
cd day-08/laravel-api
```

3. Install dependencies:

```bash
composer install
```

4. Configure the `.env` file with your local MySQL database credentials.

5. Generate an application key if required:

```bash
php artisan key:generate
```

6. Start the Laravel development server:

```bash
php artisan serve
```

7. Access the API:

```text
http://127.0.0.1:8000/api
```

### Testing

APIs were tested using PowerShell `Invoke-RestMethod`.

Example GET request:

```powershell
Invoke-RestMethod -Uri "http://127.0.0.1:8000/api/facilities" -Method Get
```

Example POST request:

```powershell
$body = @{
    facility_name = "Training Center"
    location = "Akola"
    facility_type = "Office"
    condition_status = "Good"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://127.0.0.1:8000/api/facilities" -Method Post -Body $body -ContentType "application/json"
```

### Testing Results

- Facility CRUD operations: Successful
- Inspection CRUD operations: Successful
- Complaint CRUD operations: Successful
- API validation: Implemented
- Eloquent relationships: Verified
- API routes: 16 registered successfully
- Temporary test records: Deleted after testing
- Original sample records: Preserved

### Learning Outcomes

- Understanding Laravel project structure.
- Creating Eloquent models.
- Defining one-to-many and inverse relationships.
- Connecting Laravel to an existing MySQL database.
- Building RESTful API controllers.
- Implementing CRUD operations.
- Validating API requests.
- Returning JSON responses.
- Testing APIs using PowerShell.
