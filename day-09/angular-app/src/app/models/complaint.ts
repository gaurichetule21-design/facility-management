
export interface Complaint {
  id: number;
  facility_id: number;
  user_id: number;
  complaint_title: string;
  description: string;
  status: string;
  created_at: string;

  facility: {
    id: number;
    facility_name: string;
    location: string;
    facility_type: string;
    condition_status: string;
    created_at: string;
  };

  user: {
    id: number;
    name: string;
    email: string;
    role: string;
    created_at: string;
  };
}

export interface ComplaintApiResponse {
  success: boolean;
  data: Complaint[];
}
