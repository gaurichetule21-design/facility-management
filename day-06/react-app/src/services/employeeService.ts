import type { Employee, EmployeeFormData } from "../types/Employee";

const API_URL = "http://localhost:3000/api/employees";

async function handleResponse(response: Response) {
  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }
  return response.json();
}

export async function getEmployees(): Promise<Employee[]> {
  const response = await fetch(API_URL);
  return handleResponse(response);
}

export async function addEmployee(data: EmployeeFormData): Promise<Employee> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return handleResponse(response);
}

export async function updateEmployee(
  id: number,
  data: EmployeeFormData
): Promise<Employee> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return handleResponse(response);
}

export async function deleteEmployee(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  await handleResponse(response);
}