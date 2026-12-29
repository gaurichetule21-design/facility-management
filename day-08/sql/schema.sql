
CREATE DATABASE IF NOT EXISTS smart_facility_day8;

USE smart_facility_day8;

-- 1. Users table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'manager', 'employee') DEFAULT 'employee',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Departments table
CREATE TABLE departments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    department_name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT
);

-- 3. Employees table
CREATE TABLE employees (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNIQUE,
    department_id INT,
    employee_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    position VARCHAR(100),
    salary DECIMAL(10,2),
    joining_date DATE,
    FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE SET NULL,
    FOREIGN KEY (department_id) REFERENCES departments(id)
        ON DELETE SET NULL
);

-- 4. Facilities table
CREATE TABLE facilities (
    id INT AUTO_INCREMENT PRIMARY KEY,
    facility_name VARCHAR(150) NOT NULL,
    location VARCHAR(255) NOT NULL,
    facility_type VARCHAR(100),
    condition_status ENUM('Excellent', 'Good', 'Average', 'Poor')
        DEFAULT 'Good',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. Inspections table
CREATE TABLE inspections (
    id INT AUTO_INCREMENT PRIMARY KEY,
    facility_id INT NOT NULL,
    inspector_id INT,
    inspection_date DATE NOT NULL,
    condition_status ENUM('Excellent', 'Good', 'Average', 'Poor')
        NOT NULL,
    remarks TEXT,
    FOREIGN KEY (facility_id) REFERENCES facilities(id)
        ON DELETE CASCADE,
    FOREIGN KEY (inspector_id) REFERENCES employees(id)
        ON DELETE SET NULL
);

-- 6. Complaints table
CREATE TABLE complaints (
    id INT AUTO_INCREMENT PRIMARY KEY,
    facility_id INT NOT NULL,
    user_id INT,
    complaint_title VARCHAR(150) NOT NULL,
    description TEXT,
    status ENUM('Pending', 'In Progress', 'Resolved')
        DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (facility_id) REFERENCES facilities(id)
        ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE SET NULL
);

-- Verify tables
SHOW TABLES;