export interface Facility {
  id: number;
  facility_name: string;
  location: string;
  facility_type: string;
  condition_status: string;
  created_at: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
}