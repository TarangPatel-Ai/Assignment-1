import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface Meeting {
  id?: number;
  meeting_topic: string;
  number_of_people: number;
  date_time: string;
}

@Component({
  selector: 'app-meeting-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Meeting Management</h2>
    
    <!-- Form to Add New Meeting -->
    <form (ngSubmit)="createMeeting()" class="mb-4 p-3 border rounded">
      <div class="row">
        <div class="col-md-3">
          <input [(ngModel)]="newMeeting.meeting_topic" name="meetingTopic" class="form-control mb-2" placeholder="Meeting Topic" required>
        </div>
        <div class="col-md-2">
          <input [(ngModel)]="newMeeting.number_of_people" name="numberOfPeople" type="number" class="form-control mb-2" placeholder="No. of People" min="1" required>
        </div>
        <div class="col-md-3">
          <input [(ngModel)]="newMeeting.date_time" name="dateTime" type="datetime-local" class="form-control mb-2" required>
        </div>
        <div class="col-md-2">
          <button type="submit" class="btn btn-primary">Add Meeting</button>
        </div>
      </div>
    </form>

    <!-- Table to Display Meetings -->
    <table class="table table-striped table-bordered" *ngIf="meetings.length > 0; else noData">
      <thead class="table-dark">
        <tr>
          <th>ID</th>
          <th>Topic</th>
          <th>People</th>
          <th>Date & Time</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr *ngFor="let meeting of meetings">
          <td>{{ meeting.id || 'N/A' }}</td>  
          <td>{{ meeting.meeting_topic }}</td>
          <td>{{ meeting.number_of_people }}</td>
          <td>{{ meeting.date_time | date:'medium' }}</td>
          <td>
            <button class="btn btn-sm btn-danger" (click)="deleteMeeting(meeting.id)" [disabled]="!meeting.id">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
    <ng-template #noData>
      <p class="text-muted">No meetings found. Add one above!</p>
    </ng-template>
  `,
  styleUrl: './meeting-management.component.css'
})
export class MeetingManagementComponent implements OnInit {
  meetings: Meeting[] = [];
  newMeeting: Meeting = { meeting_topic: '', number_of_people: 0, date_time: '' };
  private apiUrl = 'http://localhost:3000/addmeeting';
  private getUrl = 'http://localhost:3000/getclientmeeting';
  private deleteUrl = 'http://localhost:3000/deletemeeting';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadMeetings();
  }

  loadMeetings() {
    this.http.get<Meeting[]>(this.getUrl).subscribe({
      next: (data) => {
        this.meetings = data;
        console.log('Meetings loaded:', this.meetings); 
      },
      error: (err) => console.error('Error loading meetings:', err)
    });
  }

  createMeeting() {
    const meetingToSend = { ...this.newMeeting };
    delete meetingToSend.id;

    this.http.post<any>(this.apiUrl, meetingToSend).subscribe({
      next: (response) => {
        console.log('Create response:', response);
        this.loadMeetings();
        this.newMeeting = { meeting_topic: '', number_of_people: 0, date_time: '' };
      },
      error: (err) => console.error('Error creating meeting:', err)
    });
  }

  deleteMeeting(id?: number) {
    if (!id) {
      console.error('No ID provided for deletion');
      return;
    }
    console.log('Attempting to delete meeting ID:', id);  
    this.http.delete(`${this.deleteUrl}/${id}`).subscribe({
      next: (response) => {
        console.log('Delete response:', response);
        this.loadMeetings();
      },
      error: (err) => console.error('Error deleting meeting:', err)
    });
  }
}
