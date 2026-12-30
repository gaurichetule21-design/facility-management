import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FacilityService } from '../../services/facility.service';
import { InspectionService } from '../../services/inspection.service';
import { Facility } from '../../models/facility';
import { Inspection } from '../../models/inspection';

@Component({
  selector: 'app-inspection-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './inspection-form.html',
  styleUrl: './inspection-form.scss'
})
export class InspectionForm implements OnInit {

  private fb = inject(FormBuilder);
  private router = inject(Router);
  private facilityService = inject(FacilityService);
  private inspectionService = inject(InspectionService);
  private cdr = inject(ChangeDetectorRef);

  facilities: Facility[] = [];
  inspectors: { id: number; employee_name: string }[] = [];

  loading = false;
  submitting = false;
  errorMessage = '';
  successMessage = '';

  inspectionForm = this.fb.group({
    facility_id: ['', Validators.required],
    inspector_id: [''],
    inspection_date: ['', Validators.required],
    condition_status: ['Good', Validators.required],
    remarks: ['']
  });

  ngOnInit(): void {
    this.loadFacilities();
    this.loadInspectors();
  }

  loadFacilities(): void {
    this.facilityService.getFacilities().subscribe({
      next: (response) => {
        this.facilities = response.data;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Facilities loading error:', error);
        this.errorMessage = 'Unable to load facilities.';
        this.cdr.detectChanges();
      }
    });
  }

  loadInspectors(): void {
    this.inspectionService.getInspections().subscribe({
      next: (response) => {
        const uniqueInspectors = new Map<number, string>();

        response.data.forEach((inspection: Inspection) => {
          if (inspection.inspector) {
            uniqueInspectors.set(
              inspection.inspector.id,
              inspection.inspector.employee_name
            );
          }
        });

        this.inspectors = Array.from(uniqueInspectors, ([id, employee_name]) => ({
          id,
          employee_name
        }));
        console.log('Inspectors loaded:', this.inspectors);
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Inspectors loading error:', error);
        this.errorMessage = 'Unable to load inspectors.';
        this.cdr.detectChanges();
      }
    });
  }

  onSubmit(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (this.inspectionForm.invalid) {
      this.inspectionForm.markAllAsTouched();
      return;
    }

    const formValue = this.inspectionForm.getRawValue();

    const requestData = {
      facility_id: Number(formValue.facility_id),
      inspector_id: formValue.inspector_id
        ? Number(formValue.inspector_id)
        : null,
      inspection_date: formValue.inspection_date!,
      condition_status: formValue.condition_status!,
      remarks: formValue.remarks || ''
    };

    this.submitting = true;

    this.inspectionService.createInspection(requestData).subscribe({
      next: (response) => {
        console.log('Inspection created:', response);
        this.submitting = false;
        this.successMessage = 'Inspection created successfully!';
        this.cdr.detectChanges();

        setTimeout(() => {
          this.router.navigate(['/inspections']);
        }, 1000);
      },
      error: (error) => {
        console.error('Inspection creation error:', error);
        this.submitting = false;
        this.errorMessage =
          error.error?.message || 'Unable to create inspection.';
        this.cdr.detectChanges();
      }
    });
  }
}
