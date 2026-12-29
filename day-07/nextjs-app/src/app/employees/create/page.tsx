
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createEmployee } from "@/services/employeeService";
import type { EmployeeFormData } from "@/types/Employee";

export default function CreateEmployeePage() {
  const router = useRouter();

  const [form, setForm] = useState<EmployeeFormData>({
    name: "",
    email: "",
    department: "",
    position: "",
    salary: 0,
    joiningDate: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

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
    setError("");
    setLoading(true);

    try {
      await createEmployee(form);
      alert("Employee added successfully!");
      router.push("/employees");
    } catch {
      setError(
        "Could not add employee. Please check whether the backend API is running."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="home">
      <h1>Add New Employee</h1>
      <p>Enter employee information below.</p>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Employee Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter employee name"
            required
          />
        </div>

        <div>
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter email"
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
            <option value="">Select department</option>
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
            placeholder="Enter job position"
            required
          />
        </div>

        <div>
          <label>Salary</label>
          <input
            type="number"
            name="salary"
            value={form.salary || ""}
            onChange={handleChange}
            placeholder="Enter salary"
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

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Add Employee"}
        </button>
      </form>

      <br />
      <Link href="/employees">Back to Employees</Link>
    </main>
  );
}