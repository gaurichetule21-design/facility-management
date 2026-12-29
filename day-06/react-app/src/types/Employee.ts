export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  position: string;
  salary: number;
  joiningDate: string;
}

export type SortOrder = "ascending" | "descending";

export interface EmployeeFormData {
  name: string;
  email: string;
  department: string;
  position: string;
  salary: number;
  joiningDate: string;
}
