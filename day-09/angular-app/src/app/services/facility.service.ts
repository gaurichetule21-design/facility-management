import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Facility, ApiResponse } from '../models/facility';

@Injectable({
  providedIn: 'root'
})
export class FacilityService {

  private http = inject(HttpClient);

  private apiUrl = 'http://127.0.0.1:8000/api/facilities';

  getFacilities(): Observable<ApiResponse<Facility[]>> {
    return this.http.get<ApiResponse<Facility[]>>(this.apiUrl);
  }

}