import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { ComplaintService } from '../../services/complaint.service';
import { Complaint } from '../../models/complaint';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-complaints',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './complaints.html',
  styleUrl: './complaints.scss'
})
export class Complaints implements OnInit {

  private complaintService = inject(ComplaintService);
  private cdr = inject(ChangeDetectorRef);

  complaints: Complaint[] = [];

  loading = false;
  errorMessage = '';

searchText = '';
selectedStatus = 'All';

get filteredComplaints(): Complaint[] {
  return this.complaints.filter(complaint => {

    const search = this.searchText.toLowerCase();

    const matchesSearch =
      complaint.complaint_title.toLowerCase().includes(search) ||
      complaint.facility?.facility_name.toLowerCase().includes(search) ||
      complaint.user?.name.toLowerCase().includes(search);

    const matchesStatus =
      this.selectedStatus === 'All' ||
      complaint.status === this.selectedStatus;

    return matchesSearch && matchesStatus;
  });
}

  ngOnInit(): void {
    this.loadComplaints();
  }

  loadComplaints(): void {
    this.loading = true;
    this.errorMessage = '';

    this.complaintService.getComplaints().subscribe({
      next: (response) => {
        this.complaints = response.data;
        this.loading = false;

        console.log('Complaints loaded:', this.complaints);

        this.cdr.detectChanges();
      },

      error: (error) => {
        console.error('Complaints API error:', error);

        this.errorMessage = 'Unable to load complaints. Please check the backend server.';
        this.loading = false;

        this.cdr.detectChanges();
      }
    });
  }

}
