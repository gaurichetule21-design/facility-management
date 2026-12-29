
import Link from "next/link";

export default function EmployeesPage() {
  return (
    <main className="home">
      <h1>Employee Management</h1>

      <p>Manage your employees here.</p>

      <Link href="/employees/create" className="primary-button">
        + Add Employee
      </Link>

      <br />

      <Link href="/">Back to Home</Link>
    </main>
  );
}