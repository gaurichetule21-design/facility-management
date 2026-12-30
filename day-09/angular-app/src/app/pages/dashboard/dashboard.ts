
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';

import { FacilityService } from '../../services/facility.service';
import { InspectionService } from '../../services/inspection.service';
import { ComplaintService } from '../../services/complaint.service';

import { Facility } from '../../models/facility';
import { Inspection } from '../../models/inspection';
import { Complaint } from '../../models/complaint';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {

  private facilityService = inject(FacilityService);
  private inspectionService = inject(InspectionService);
  private complaintService = inject(ComplaintService);
  private cdr = inject(ChangeDetectorRef);

  loading = true;
  errorMessage = '';

  stats = [
    {
      title: 'Total Facilities',
      value: 0,
      icon: '🏢',
      color: 'blue'
    },
    {
      title: 'Total Inspections',
      value: 0,
      icon: '📋',
      color: 'purple'
    },
    {
      title: 'Open Complaints',
      value: 0,
      icon: '⚠️',
      color: 'orange'
    },
    {
      title: 'Resolved Complaints',
      value: 0,
      icon: '✓',
      color: 'green'
    }
  ];

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {

    this.loading = true;
    this.errorMessage = '';

    this.facilityService.getFacilities().subscribe({
      next: (response) => {
        this.stats[0].value = response.data.length;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Facilities API error:', error);
        this.errorMessage = 'Unable to load dashboard data.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });

    this.inspectionService.getInspections().subscribe({
      next: (response) => {
        this.stats[1].value = response.data.length;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Inspections API error:', error);
        this.errorMessage = 'Unable to load dashboard data.';
        this.cdr.detectChanges();
      }
    });

    this.complaintService.getComplaints().subscribe({
      next: (response) => {
        const complaints: Complaint[] = response.data;

        this.stats[2].value = complaints.filter(
          complaint =>
            complaint.status === 'Pending' ||
            complaint.status === 'In Progress'
        ).length;

        this.stats[3].value = complaints.filter(
          complaint => complaint.status === 'Resolved'
        ).length;

        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Complaints API error:', error);
        this.errorMessage = 'Unable to load dashboard data.';
        this.cdr.detectChanges();
      }
    });
  }
}
