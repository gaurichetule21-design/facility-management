export interface Inspection {
  id: number;
  facility_id: number;
  inspector_id: number;
  inspection_date: string;
  condition_status: string;
  remarks: string;

  facility: {
    id: number;
    facility_name: string;
    location: string;
    facility_type: string;
    condition_status: string;
    created_at: string;
  };

  inspector: {
    id: number;
    user_id: number;
    department_id: number;
    employee_name: string;
    email: string;
    position: string;
    salary: string;
    joining_date: string;
  };
}

export interface InspectionApiResponse {
  success: boolean;
  data: Inspection[];
}