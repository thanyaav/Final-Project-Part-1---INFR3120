import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-create-incident',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './create-incident.html',
  styleUrl: './create-incident.css'
})
export class CreateIncident {
  incident = {
    title: '',
    description: '',
    priority: 'Low'
  };
  errorMessage = '';

  constructor(private http: HttpClient, private router: Router) {}

  onSubmit() {
    
    // Get the token to prove we are logged in
    const token = sessionStorage.getItem('token');
    
    if (!token) {
      this.errorMessage = 'You must be logged in to create an incident.';
      return;
    }

    const headers = { 'auth-token': token };

    // Send the data to the backend!
    this.http.post('http://localhost:3000/incidents', this.incident, { headers })
      .subscribe({
        next: () => {
          alert('Incident created successfully!');
          this.router.navigate(['/incidents']); // Go to dashboard
        },
        error: (err) => {
          this.errorMessage = 'Error creating incident. Please try again.';
        }
      });
  }
}