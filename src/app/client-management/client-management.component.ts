import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface Client {
  id?: number;
  name: string;
  email: string;
  address: string;
  password: string;
  repeatPassword?: any;  
}

@Component({
  selector: 'app-client-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Client Management</h2>
    
    <!-- Form to Add New Client -->
    <form (ngSubmit)="createClient()" class="mb-4 p-3 border rounded">
      <div class="row">
        <div class="col-md-2">
          <input [(ngModel)]="newClient.name" name="clientName" class="form-control mb-2" placeholder="Name" required>
        </div>
        <div class="col-md-2">
          <input [(ngModel)]="newClient.email" name="clientEmail" type="email" class="form-control mb-2" placeholder="Email" required>
        </div>
        <div class="col-md-3">
          <input [(ngModel)]="newClient.address" name="clientAddress" class="form-control mb-2" placeholder="Address">
        </div>
        <div class="col-md-2">
          <input [(ngModel)]="newClient.password" name="clientPassword" type="password" class="form-control mb-2" placeholder="Password" required>
        </div>
        <div class="col-md-2">
          <input [(ngModel)]="newClient.repeatPassword" name="repeatPassword" type="password" class="form-control mb-2" placeholder="Repeat Password" required>
        </div>
        <div class="col-md-1">
          <button type="submit" class="btn btn-primary">Add</button>
        </div>
      </div>
    </form>

    <!-- Table to Display Clients -->
    <table class="table table-striped table-bordered" *ngIf="clients.length > 0; else noData">
      <thead class="table-dark">
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Address</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr *ngFor="let client of clients">
          <td>{{ client.id || 'N/A' }}</td>
          <td>{{ client.name }}</td>
          <td>{{ client.email }}</td>
          <td>{{ client.address }}</td>
          <td>
            <button class="btn btn-sm btn-danger" (click)="deleteClient(client.id)" [disabled]="!client.id">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
    <ng-template #noData>
      <p class="text-muted">No clients found. Add one above!</p>
    </ng-template>
  `,
  styleUrl: './client-management.component.css'
})
export class ClientManagementComponent implements OnInit {
  clients: Client[] = [];
  newClient: Client = { name: '', email: '', address: '', password: '', repeatPassword: '' };
  private apiUrl = 'http://localhost:3000/addclient';
  private getUrl = 'http://localhost:3000/getclients';
  private deleteUrl = 'http://localhost:3000/deleteclient';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadClients();
  }

  loadClients() {
    this.http.get<Client[]>(this.getUrl).subscribe({
      next: (data) => {
        this.clients = data;
        
      },
      error: (err) => console.error('Error loading clients:', err)
    });
  }

  createClient() {
    if (this.newClient.password !== this.newClient.repeatPassword) {
      alert('Passwords do not match');
      return;
    }
    const clientToSend = {
      name: this.newClient.name,
      email: this.newClient.email,
      address: this.newClient.address,
      password: this.newClient.password
    };  // Exclude repeatPassword

    this.http.post<any>(this.apiUrl, clientToSend).subscribe({
      
      next: (response) => {
        
        this.loadClients();
        this.newClient = { name: '', email: '', address: '', password: '', repeatPassword: '' };
      },
      error: (err) => console.error('Error creating client:', err)
    });
  }

  deleteClient(id?: number) {
    if (!id) {
      console.error('No ID provided for deletion');
      return;
    }
    console.log('Attempting to delete client ID:', id);  
    this.http.delete(`${this.deleteUrl}/${id}`).subscribe({
      next: (response) => {
        console.log('Delete response:', response);
        this.loadClients();
      },
      error: (err) => console.error('Error deleting client:', err)
    });
  }
}
