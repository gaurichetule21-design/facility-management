
import type { Employee, EmployeeFormData } from "../types/Employee";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/employees";

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

// Get all employees
export async function getEmployees(): Promise<Employee[]> {
  const response = await fetch(API_URL, { cache: "no-store" });
  return handleResponse<Employee[]>(response);
}

// Get employee by ID
export async function getEmployeeById(id: string): Promise<Employee> {
  const response = await fetch(`${API_URL}/${id}`, {
    cache: "no-store",
  });

  return handleResponse<Employee>(response);
}

// Add employee
export async function addEmployee(
  data: EmployeeFormData
): Promise<Employee> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return handleResponse<Employee>(response);
}

// Create employee (used by create page)
export async function createEmployee(
  data: EmployeeFormData
): Promise<Employee> {
  return addEmployee(data);
}

// Update employee
export async function updateEmployee(
  id: number,
  data: EmployeeFormData
): Promise<Employee> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return handleResponse<Employee>(response);
}

// Delete employee
export async function deleteEmployee(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }
}