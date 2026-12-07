import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Incidents } from './pages/incidents/incidents';
import { CreateIncident } from './pages/create-incident/create-incident';
import { EditIncident } from './pages/edit-incident/edit-incident';

// Define navigation routes for TechDesk pages
export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'incidents', component: Incidents },
  { path: 'incidents/new', component: CreateIncident },
  { path: 'incidents/edit/:id', component: EditIncident }
];