import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FacilityService } from '../../services/facility.service';
import { Facility } from '../../models/facility';
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-facilities',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './facilities.html',
  styleUrl: './facilities.scss'
})
export class Facilities implements OnInit {

  private facilityService = inject(FacilityService);
  private cdr = inject(ChangeDetectorRef);
  searchText = '';
  facilities: Facility[] = [];

  loading = false;
  errorMessage = '';

  ngOnInit(): void {
    this.loadFacilities();
  }

  loadFacilities(): void {
    this.loading = true;
    this.errorMessage = '';

    this.facilityService.getFacilities().subscribe({
      next: (response) => {
        console.log('Facilities API response:', response);
        this.facilities = response.data;
        this.loading = false;
        this.cdr.detectChanges();
        console.log('Facilities loaded:', this.facilities);
    },
      error: (error) => {
        console.error('Facilities API Error:', error);
        this.errorMessage = 'Unable to load facilities. Please check the backend server.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  get filteredFacilities(): Facility[] {
    return this.facilities.filter(facility =>
      facility.facility_name.toLowerCase().includes(this.searchText.toLowerCase()) ||
      facility.location.toLowerCase().includes(this.searchText.toLowerCase()) ||
      facility.facility_type.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

}