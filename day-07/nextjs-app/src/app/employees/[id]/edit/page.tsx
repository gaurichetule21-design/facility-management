"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  getEmployeeById,
  updateEmployee,
} from "@/services/employeeService";
import type { EmployeeFormData } from "@/types/Employee";

export default function EditEmployeePage() {
  const params = useParams();
  const router = useRouter();
  const id = String(params.id);

  const [form, setForm] = useState<EmployeeFormData>({
    name: "",
    email: "",
    department: "",
    position: "",
    salary: 0,
    joiningDate: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadEmployee() {
      try {
        const employee = await getEmployeeById(id);

        setForm({
          name: employee.name,
          email: employee.email,
          department: employee.department,
          position: employee.position,
          salary: employee.salary,
          joiningDate: employee.joiningDate,
        });
      } catch {
        setError("Unable to load employee.");
      } finally {
        setLoading(false);
      }
    }

    loadEmployee();
  }, [id]);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: name === "salary" ? Number(value) : value,
    }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      await updateEmployee(Number(id), form);
      alert("Employee updated successfully!");
      router.push(`/employees/${id}`);
    } catch {
      setError("Unable to update employee.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <main className="home">Loading...</main>;

  return (
    <main className="home">
      <h1>Edit Employee</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Name</label>
          <input name="name" value={form.name} onChange={handleChange} required />
        </div>

        <div>
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Department</label>
          <select
            name="department"
            value={form.department}
            onChange={handleChange}
            required
          >
            <option value="IT">IT</option>
            <option value="HR">HR</option>
            <option value="Finance">Finance</option>
            <option value="Marketing">Marketing</option>
            <option value="Operations">Operations</option>
          </select>
        </div>

        <div>
          <label>Position</label>
          <input
            name="position"
            value={form.position}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Salary</label>
          <input
            type="number"
            name="salary"
            value={form.salary}
            onChange={handleChange}
            min="1"
            required
          />
        </div>

        <div>
          <label>Joining Date</label>
          <input
            type="date"
            name="joiningDate"
            value={form.joiningDate}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" disabled={saving}>
          {saving ? "Updating..." : "Update Employee"}
        </button>
      </form>

      <br />
      <Link href={`/employees/${id}`}>Back to Employee Details</Link>
    </main>
  );
}