
const employeeModel = require("../models/employeeModel");

function getAllEmployees() {
  return employeeModel.getAll();
}

function getEmployeeById(id) {
  return employeeModel.getById(id);
}

function createEmployee(data) {
  return employeeModel.create(data);
}

function updateEmployee(id, data) {
  return employeeModel.update(id, data);
}

function deleteEmployee(id) {
  return employeeModel.remove(id);
}

module.exports = {
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
};