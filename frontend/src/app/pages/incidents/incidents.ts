import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-incidents',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './incidents.html',
  styleUrl: './incidents.css'
})
export class Incidents implements OnInit {
  incidents: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    // Fetch the list of incidents from the backend
    this.http.get<any[]>('http://localhost:3000/incidents')
      .subscribe({
        next: (data) => this.incidents = data,
        error: (err) => console.error('Error fetching incidents:', err)
      });
  }
}