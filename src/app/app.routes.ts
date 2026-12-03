import { Routes } from '@angular/router';
import { Stations } from './components/stations/stations';
import { Requests } from './components/requests/requests';
import { Reports } from './components/reports/reports';
import { Login } from './components/login/login';

export const routes: Routes = [
  { path: '', redirectTo: 'stations', pathMatch: 'full' },
  { path: 'stations', component: Stations },
  { path: 'requests', component: Requests },
  { path: 'reports', component: Reports },
  { path: 'login', component: Login },
  { path: '**', redirectTo: 'stations' }
];
