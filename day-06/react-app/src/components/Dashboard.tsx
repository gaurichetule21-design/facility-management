
import { useEffect, useMemo, useState } from "react";
import type { Employee } from "../types/Employee";
import {
  getEmployees,
  deleteEmployee,
} from "../services/employeeService";

import EmployeeForm from "./EmployeeForm";
import EmployeeDetails from "./EmployeeDetails";

export default function Dashboard() {
  // Employee data
  const [employees, setEmployees] = useState<Employee[]>([]);

  // Search, filter and sorting
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [sortOrder, setSortOrder] = useState<"ascending" | "descending">(
    "ascending"
  );

  // Form and details
  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(
    null
  );
  const [selectedEmployee, setSelectedEmployee] =
    useState<Employee | null>(null);

  // Loading and error handling
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch employees from backend
  async function loadEmployees() {
    try {
      setLoading(true);
      setError("");

      const data = await getEmployees();
      setEmployees(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load employee data."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadEmployees();
  }, []);

  // Get unique departments
  const departments = useMemo(() => {
    return [
      "All",
      ...new Set(
        employees
          .map((employee) => employee.department)
          .filter(Boolean)
      ),
    ];
  }, [employees]);

  // Search, filter and sort employees
  const filteredEmployees = useMemo(() => {
    return employees
      .filter((employee) => {
        const searchValue = search.toLowerCase();

        const matchesSearch =
          employee.name.toLowerCase().includes(searchValue) ||
          employee.email.toLowerCase().includes(searchValue);

        const matchesDepartment =
          department === "All" ||
          employee.department === department;

        return matchesSearch && matchesDepartment;
      })
      .sort((a, b) =>
        sortOrder === "ascending"
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name)
      );
  }, [employees, search, department, sortOrder]);

  // Dashboard statistics
  const averageSalary =
    employees.length > 0
      ? employees.reduce(
          (total, employee) => total + Number(employee.salary || 0),
          0
        ) / employees.length
      : 0;

  // Delete employee
  async function handleDelete(id: number) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmed) return;

    try {
      setError("");
      await deleteEmployee(id);

      if (selectedEmployee?.id === id) {
        setSelectedEmployee(null);
      }

      await loadEmployees();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to delete employee."
      );
    }
  }

  // Open add employee form
  function handleAddEmployee() {
    setEditingEmployee(null);
    setShowForm(true);
    setSelectedEmployee(null);
  }

  // Open edit employee form
  function handleEditEmployee(employee: Employee) {
    setEditingEmployee(employee);
    setShowForm(true);
    setSelectedEmployee(null);
  }

  // Close form and refresh employee data
  async function handleFormSuccess() {
    setShowForm(false);
    setEditingEmployee(null);
    await loadEmployees();
  }

  return (
    <main className="dashboard">

      {/* Dashboard Header */}
      <header className="dashboard-header">
        <div>
          <h1>Employee Dashboard</h1>
          <p>Manage and monitor your organization's employees.</p>
        </div>

        <div>
          <button onClick={handleAddEmployee}>
            + Add Employee
          </button>

          <button onClick={loadEmployees}>
            Refresh
          </button>
        </div>
      </header>

      {/* Error Message */}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      {/* Dashboard Statistics */}
      <section className="stats">

        <div className="stat-card">
          <h3>Total Employees</h3>
          <p>{employees.length}</p>
        </div>

        <div className="stat-card">
          <h3>Average Salary</h3>
          <p>
            ₹
            {averageSalary.toLocaleString("en-IN", {
              maximumFractionDigits: 0,
            })}
          </p>
        </div>

        <div className="stat-card">
          <h3>Departments</h3>
          <p>{departments.length - 1}</p>
        </div>

      </section>

      {/* Add / Edit Employee Form */}
      {showForm && (
        <EmployeeForm
          employee={editingEmployee}
          onSuccess={handleFormSuccess}
          onCancel={() => {
            setShowForm(false);
            setEditingEmployee(null);
          }}
        />
      )}

      {/* Employee Details */}
      {selectedEmployee && (
        <EmployeeDetails
          employee={selectedEmployee}
          onClose={() => setSelectedEmployee(null)}
        />
      )}

      {/* Employee List */}
      <section className="employee-section">

        <h2>Employee List</h2>

        {/* Search, Filter and Sort */}
        <div className="filters">

          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select
            value={department}
            onChange={(event) => setDepartment(event.target.value)}
          >
            {departments.map((item) => (
              <option key={item} value={item}>
                {item === "All" ? "All Departments" : item}
              </option>
            ))}
          </select>

          <select
            value={sortOrder}
            onChange={(event) =>
              setSortOrder(
                event.target.value as "ascending" | "descending"
              )
            }
          >
            <option value="ascending">Name A-Z</option>
            <option value="descending">Name Z-A</option>
          </select>

        </div>

        {/* Loading State */}
        {loading ? (
          <p>Loading employees...</p>
        ) : filteredEmployees.length === 0 ? (
          <p>No employees found.</p>
        ) : (

          /* Employee Table */
          <div className="table-container">

            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Position</th>
                  <th>Salary</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredEmployees.map((employee) => (
                  <tr key={employee.id}>

                    <td>{employee.id}</td>
                    <td>{employee.name}</td>
                    <td>{employee.email}</td>
                    <td>{employee.department}</td>
                    <td>{employee.position}</td>

                    <td>
                      ₹
                      {Number(employee.salary).toLocaleString("en-IN")}
                    </td>

                    <td>
                      <div className="table-actions">

                        <button
                          onClick={() =>
                            setSelectedEmployee(employee)
                          }
                        >
                          View
                        </button>

                        <button
                          onClick={() =>
                            handleEditEmployee(employee)
                          }
                        >
                          Edit
                        </button>

                        <button
                          className="delete-button"
                          onClick={() =>
                            handleDelete(employee.id)
                          }
                        >
                          Delete
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>

          </div>
        )}

      </section>

    </main>
  );
}
