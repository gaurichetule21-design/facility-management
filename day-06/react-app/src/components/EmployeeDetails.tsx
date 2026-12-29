import type { Employee } from "../types/Employee";

interface EmployeeDetailsProps {
  employee: Employee;
  onClose: () => void;
}

export default function EmployeeDetails({
  employee,
  onClose,
}: EmployeeDetailsProps) {
  return (
    <div className="details-card">
      <h2>Employee Details</h2>

      <p><strong>ID:</strong> {employee.id}</p>
      <p><strong>Name:</strong> {employee.name}</p>
      <p><strong>Email:</strong> {employee.email}</p>
      <p><strong>Department:</strong> {employee.department}</p>
      <p><strong>Position:</strong> {employee.position}</p>
      <p>
        <strong>Salary:</strong> ₹{employee.salary.toLocaleString("en-IN")}
      </p>
      <p><strong>Joining Date:</strong> {employee.joiningDate}</p>

      <button onClick={onClose}>Close</button>
    </div>
  );
}
