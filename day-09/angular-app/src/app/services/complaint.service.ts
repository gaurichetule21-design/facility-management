
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ComplaintApiResponse } from '../models/complaint';

@Injectable({
  providedIn: 'root'
})
export class ComplaintService {

  private http = inject(HttpClient);

  private apiUrl = 'http://127.0.0.1:8000/api/complaints';

  getComplaints(): Observable<ComplaintApiResponse> {
    return this.http.get<ComplaintApiResponse>(this.apiUrl);
  }
}
