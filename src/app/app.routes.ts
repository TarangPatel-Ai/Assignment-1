import { Routes } from '@angular/router';
import { ClientManagementComponent } from './client-management/client-management.component';
import { MeetingManagementComponent } from './meeting-management/meeting-management.component';

export const routes: Routes = [
  { path: 'clients', component: ClientManagementComponent },
  { path: 'meetings', component: MeetingManagementComponent },
  { path: '', redirectTo: '/clients', pathMatch: 'full' }
];
