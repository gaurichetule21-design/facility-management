import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FacilityService } from '../../services/facility.service';
import { Facility } from '../../models/facility';

@Component({
  selector: 'app-facility-details',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './facility-details.html',
  styleUrl: './facility-details.scss'
})
export class FacilityDetails implements OnInit {

  private route = inject(ActivatedRoute);
  private facilityService = inject(FacilityService);
  private cdr = inject(ChangeDetectorRef);

  facility: Facility | null = null;
  loading = true;
  errorMessage = '';

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    console.log('Requested facility ID:', id);

    this.facilityService.getFacilities().subscribe({
      next: (response) => {
        console.log('Facilities received:', response.data);

        const selectedFacility = response.data.find(
          item => Number(item.id) === id
        );

        this.facility = selectedFacility ?? null;
        this.loading = false;

        if (!this.facility) {
          this.errorMessage = 'Facility not found.';
        }
         this.cdr.detectChanges();
      },

      error: (error) => {
        console.error('API error:', error);
        this.loading = false;
        this.errorMessage = 'Unable to load facility details.';
        this.cdr.detectChanges();
      },

      complete: () => {
        console.log('Facility API request completed.');
      }
    });
  }
}