USE smart_facility_day8;

-- Insert departments
INSERT INTO departments (department_name, description) VALUES
('IT', 'Information Technology'),
('HR', 'Human Resources'),
('Maintenance', 'Facility Maintenance'),
('Finance', 'Finance and Accounts');

-- Insert users
-- Passwords are placeholders for SQL practice only.
INSERT INTO users (name, email, password, role) VALUES
('Admin User', 'admin@example.com', 'demo_hash_1', 'admin'),
('Rahul Sharma', 'rahul@example.com', 'demo_hash_2', 'employee'),
('Priya Patil', 'priya@example.com', 'demo_hash_3', 'manager'),
('Amit Verma', 'amit@example.com', 'demo_hash_4', 'employee');

-- Insert employees
INSERT INTO employees
(user_id, department_id, employee_name, email, position, salary, joining_date)
VALUES
(1, 1, 'Admin User', 'admin@example.com', 'IT Administrator', 75000, '2022-01-10'),
(2, 3, 'Rahul Sharma', 'rahul@example.com', 'Maintenance Engineer', 45000, '2023-04-15'),
(3, 2, 'Priya Patil', 'priya@example.com', 'HR Manager', 65000, '2021-08-20'),
(4, 1, 'Amit Verma', 'amit@example.com', 'Software Engineer', 55000, '2024-02-01');

-- Insert facilities
INSERT INTO facilities
(facility_name, location, facility_type, condition_status)
VALUES
('Main Office', 'Akola', 'Office', 'Good'),
('Conference Room', 'Akola', 'Meeting Room', 'Excellent'),
('Parking Area', 'Akola', 'Parking', 'Poor'),
('Server Room', 'Akola', 'Technical', 'Average'),
('Cafeteria', 'Akola', 'Food Service', 'Poor');

-- Insert inspections
INSERT INTO inspections
(facility_id, inspector_id, inspection_date, condition_status, remarks)
VALUES
(1, 2, '2026-12-01', 'Good', 'Routine inspection completed'),
(2, 2, '2026-12-05', 'Excellent', 'All equipment working'),
(3, 2, '2026-12-10', 'Poor', 'Parking surface needs repair'),
(4, 4, '2026-12-12', 'Average', 'Cooling system needs maintenance'),
(5, 2, '2026-12-15', 'Poor', 'Cleaning required');

-- Insert complaints
INSERT INTO complaints
(facility_id, user_id, complaint_title, description, status)
VALUES
(3, 2, 'Parking damage', 'Parking surface is damaged', 'Pending'),
(5, 3, 'Cafeteria cleaning', 'Cafeteria requires cleaning', 'In Progress'),
(1, 4, 'Light issue', 'Office lights are not working', 'Resolved'),
(3, 2, 'Water leakage', 'Water leakage near parking area', 'Pending');

-- Verify inserted data
SELECT * FROM departments;
SELECT * FROM users;
SELECT * FROM employees;
SELECT * FROM facilities;
SELECT * FROM inspections;
SELECT * FROM complaints;
