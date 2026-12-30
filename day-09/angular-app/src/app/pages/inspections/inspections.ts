import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { InspectionService } from '../../services/inspection.service';
import { Inspection } from '../../models/inspection';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-inspections',
  standalone: true,
  imports: [RouterLink, DatePipe, FormsModule],
  templateUrl: './inspections.html',
  styleUrl: './inspections.scss'
})
export class Inspections implements OnInit {

  private inspectionService = inject(InspectionService);
  private cdr = inject(ChangeDetectorRef);

  inspections: Inspection[] = [];

  loading = false;
  errorMessage = '';

searchText = '';

get filteredInspections(): Inspection[] {
  const search = this.searchText.toLowerCase();

  return this.inspections.filter(inspection =>
    inspection.facility?.facility_name.toLowerCase().includes(search) ||
    inspection.inspector?.employee_name.toLowerCase().includes(search) ||
    inspection.condition_status.toLowerCase().includes(search) ||
    (inspection.remarks || '').toLowerCase().includes(search)
  );
}


  ngOnInit(): void {
    this.loadInspections();
  }

  loadInspections(): void {
    this.loading = true;
    this.errorMessage = '';

    this.inspectionService.getInspections().subscribe({
      next: (response) => {
        console.log('Inspections API response:', response);

        this.inspections = response.data;
        this.loading = false;

        this.cdr.detectChanges();

        console.log('Inspections loaded:', this.inspections);
      },

      error: (error) => {
        console.error('Inspections API Error:', error);

        this.errorMessage = 'Unable to load inspections. Please check the backend server.';
        this.loading = false;

        this.cdr.detectChanges();
      }
    });
  }

  get completedCount(): number {
    return this.inspections.filter(
      inspection => inspection.condition_status === 'Good' ||
                    inspection.condition_status === 'Excellent'
    ).length;
  }

  get attentionCount(): number {
    return this.inspections.filter(
      inspection => inspection.condition_status === 'Average' ||
                    inspection.condition_status === 'Poor'
    ).length;
  }

}