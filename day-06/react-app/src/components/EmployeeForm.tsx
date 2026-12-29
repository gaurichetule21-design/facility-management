import { useState } from "react";
import type { Employee, EmployeeFormData } from "../types/Employee";
import { addEmployee, updateEmployee } from "../services/employeeService";

interface EmployeeFormProps {
  employee?: Employee | null;
  onSuccess: () => void;
  onCancel: () => void;
}

const initialForm: EmployeeFormData = {
  name: "",
  email: "",
  department: "",
  position: "",
  salary: 0,
  joiningDate: "",
};

export default function EmployeeForm({
  employee,
  onSuccess,
  onCancel,
}: EmployeeFormProps) {
  const [form, setForm] = useState<EmployeeFormData>(
    employee
      ? {
          name: employee.name,
          email: employee.email,
          department: employee.department,
          position: employee.position,
          salary: employee.salary,
          joiningDate: employee.joiningDate,
        }
      : initialForm
  );

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: name === "salary" ? Number(value) : value,
    }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!form.name.trim() || !form.email.trim()) {
      setError("Name and email are required.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Enter a valid email address.");
      return;
    }

    if (
      !form.department.trim() ||
      !form.position.trim() ||
      !form.joiningDate
    ) {
      setError("Please complete all fields.");
      return;
    }

    if (!Number.isFinite(form.salary) || form.salary <= 0) {
      setError("Salary must be greater than zero.");
      return;
    }

    try {
      setSaving(true);

      if (employee) {
        await updateEmployee(employee.id, form);
      } else {
        await addEmployee(form);
      }

      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to save employee");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="employee-form" onSubmit={handleSubmit}>
      <h2>{employee ? "Edit Employee" : "Add Employee"}</h2>

      <label>Name</label>
      <input name="name" value={form.name} onChange={handleChange} required />

      <label>Email</label>
      <input
        name="email"
        type="email"
        value={form.email}
        onChange={handleChange}
        required
      />

      <label>Department</label>
      <input
        name="department"
        value={form.department}
        onChange={handleChange}
        required
      />

      <label>Position</label>
      <input
        name="position"
        value={form.position}
        onChange={handleChange}
        required
      />

      <label>Salary</label>
      <input
        name="salary"
        type="number"
        min="1"
        value={form.salary || ""}
        onChange={handleChange}
        required
      />

      <label>Joining Date</label>
      <input
        name="joiningDate"
        type="date"
        value={form.joiningDate}
        onChange={handleChange}
        required
      />

      {error && <p className="error">{error}</p>}

      <div className="form-actions">
        <button type="submit" disabled={saving}>
          {saving ? "Saving..." : employee ? "Update Employee" : "Add Employee"}
        </button>

        <button type="button" className="cancel-button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}
