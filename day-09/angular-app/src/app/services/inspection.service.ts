
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InspectionApiResponse } from '../models/inspection';

@Injectable({
  providedIn: 'root'
})
export class InspectionService {
  private http = inject(HttpClient);
  private apiUrl = 'http://127.0.0.1:8000/api/inspections';

  getInspections(): Observable<InspectionApiResponse> {
    return this.http.get<InspectionApiResponse>(this.apiUrl);
  }

  createInspection(data: {
    facility_id: number;
    inspector_id: number | null;
    inspection_date: string;
    condition_status: string;
    remarks: string;
  }): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }
}
