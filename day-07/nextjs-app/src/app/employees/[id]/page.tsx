
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  getEmployeeById,
  deleteEmployee,
} from "@/services/employeeService";

import type { Employee } from "@/types/Employee";

export default function EmployeeDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const id = String(params.id);

  const [employee, setEmployee] = useState<Employee | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);

  // Load employee details
  useEffect(() => {
    async function loadEmployee() {
      try {
        const data = await getEmployeeById(id);
        setEmployee(data);
      } catch {
        setError("Unable to load employee details.");
      } finally {
        setLoading(false);
      }
    }

    loadEmployee();
  }, [id]);

  // Delete employee
  async function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmed) return;

    try {
      setDeleting(true);

      await deleteEmployee(Number(id));

      alert("Employee deleted successfully!");

      router.push("/employees");
      router.refresh();
    } catch {
      alert("Unable to delete employee.");
      setDeleting(false);
    }
  }

  // Loading state
  if (loading) {
    return <main className="home">Loading employee...</main>;
  }

  // Error state
  if (error || !employee) {
    return (
      <main className="home">
        <h1>Employee Details</h1>
        <p>{error || "Employee not found."}</p>
        <Link href="/employees">Back to Employees</Link>
      </main>
    );
  }

  // Employee details
  return (
    <main className="home">
      <h1>Employee Details</h1>

      <p><strong>ID:</strong> {employee.id}</p>
      <p><strong>Name:</strong> {employee.name}</p>
      <p><strong>Email:</strong> {employee.email}</p>
      <p><strong>Department:</strong> {employee.department}</p>
      <p><strong>Position:</strong> {employee.position}</p>
      <p><strong>Salary:</strong> ₹{employee.salary}</p>
      <p><strong>Joining Date:</strong> {employee.joiningDate}</p>

      <br />

      <Link href={`/employees/${id}/edit`}>
        Edit Employee
      </Link>

      <br />
      <br />

      <button
        onClick={handleDelete}
        disabled={deleting}
        style={{
          backgroundColor: "red",
          color: "white",
          padding: "10px 20px",
          border: "none",
          borderRadius: "5px",
          cursor: deleting ? "not-allowed" : "pointer",
        }}
      >
        {deleting ? "Deleting..." : "Delete Employee"}
      </button>

      <br />
      <br />

      <Link href="/employees">Back to Employees</Link>
    </main>
  );
}