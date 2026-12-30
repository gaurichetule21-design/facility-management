import { Routes } from '@angular/router';
import { Complaints } from './pages/complaints/complaints';
import { Dashboard } from './pages/dashboard/dashboard';
import { Facilities } from './pages/facilities/facilities';
import { FacilityDetails } from './pages/facility-details/facility-details';
import { Inspections } from './pages/inspections/inspections';
import { InspectionForm } from './pages/inspection-form/inspection-form';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    component: Dashboard
  },
  {
    path: 'facilities',
    component: Facilities
  },
  {
    path: 'facilities/:id',
    component: FacilityDetails
  },
  {
    path: 'inspections',
    component: Inspections
  },
  {
    path: 'inspections/new',
    component: InspectionForm
  },
  { path: 'complaints', component: Complaints },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];