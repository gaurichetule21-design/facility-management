
const employeeService = require("../services/employeeService");

// GET all employees
function getEmployees(req, res) {
  try {
    const employees = employeeService.getAllEmployees();
    res.status(200).json(employees);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch employees" });
  }
}

// GET employee by ID
function getEmployee(req, res) {
  try {
    const employee = employeeService.getEmployeeById(req.params.id);

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json(employee);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch employee" });
  }
}

// POST create employee
function createEmployee(req, res) {
  try {
    const { name, email, department, position, salary, joiningDate } = req.body;

    if (
      !name?.trim() ||
      !email?.trim() ||
      !department?.trim() ||
      !position?.trim() ||
      !joiningDate ||
      !Number.isFinite(Number(salary)) ||
      Number(salary) <= 0
    ) {
      return res.status(400).json({
        message: "Please provide all valid employee details",
      });
    }

    const employee = employeeService.createEmployee({
      name: name.trim(),
      email: email.trim(),
      department: department.trim(),
      position: position.trim(),
      salary: Number(salary),
      joiningDate,
    });

    res.status(201).json(employee);
  } catch (error) {
    res.status(500).json({ message: "Failed to create employee" });
  }
}

// PUT update employee
function updateEmployee(req, res) {
  try {
    const employee = employeeService.updateEmployee(
      req.params.id,
      req.body
    );

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json(employee);
  } catch (error) {
    res.status(500).json({ message: "Failed to update employee" });
  }
}

// DELETE employee
function deleteEmployee(req, res) {
  try {
    const deleted = employeeService.deleteEmployee(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json({ message: "Employee deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete employee" });
  }
}

module.exports = {
  getEmployees,
  getEmployee,
  createEmployee,
  updateEmployee,
  deleteEmployee,
};