
import Link from "next/link";

export default function CreateEmployeePage() {
  return (
    <main className="home">
      <h1>Create New Employee</h1>

      <p>This page will be used to add new employees.</p>

      <Link href="/employees" className="primary-button">
        Back to Employees
      </Link>
    </main>
  );
}