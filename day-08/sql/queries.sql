USE smart_facility_day8;

-- 1. SELECT: Display all employees
SELECT * FROM employees;

-- 2. WHERE: Employees earning more than 50000
SELECT *
FROM employees
WHERE salary > 50000;

-- 3. ORDER BY: Sort employees by salary
SELECT employee_name, salary
FROM employees
ORDER BY salary DESC;

-- 4. GROUP BY: Average salary by department
SELECT d.department_name, AVG(e.salary) AS average_salary
FROM employees e
JOIN departments d ON e.department_id = d.id
GROUP BY d.department_name;

-- 5. HAVING: Departments with average salary above 50000
SELECT d.department_name, AVG(e.salary) AS average_salary
FROM employees e
JOIN departments d ON e.department_id = d.id
GROUP BY d.department_name
HAVING AVG(e.salary) > 50000;

-- 6. JOIN: Employees with their departments
SELECT e.employee_name, e.position, d.department_name
FROM employees e
INNER JOIN departments d
ON e.department_id = d.id;

-- 7. Subquery: Highest-paid employee
SELECT employee_name, salary
FROM employees
WHERE salary = (SELECT MAX(salary) FROM employees);

-- 8. Poor condition facilities
SELECT *
FROM facilities
WHERE condition_status = 'Poor';

-- 9. Complaint counts by facility
SELECT f.facility_name, COUNT(c.id) AS total_complaints
FROM facilities f
LEFT JOIN complaints c ON f.id = c.facility_id
GROUP BY f.id, f.facility_name;

-- 10. Inspection history
SELECT f.facility_name, i.inspection_date,
       e.employee_name AS inspector,
       i.condition_status, i.remarks
FROM inspections i
JOIN facilities f ON i.facility_id = f.id
LEFT JOIN employees e ON i.inspector_id = e.id
ORDER BY i.inspection_date DESC;

-- 11. CREATE INDEX
CREATE INDEX idx_facility_condition
ON facilities(condition_status);

-- 12. TRANSACTION example
START TRANSACTION;

UPDATE facilities
SET condition_status = 'Good'
WHERE id = 3;

-- Check the updated record
SELECT * FROM facilities WHERE id = 3;

-- Save the change
COMMIT;