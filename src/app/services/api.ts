import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CompressorStation, ServiceRequest } from '../models/api.models';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:5277/api';

  getStations(): Observable<CompressorStation[]> {
    return this.http.get<CompressorStation[]>(`${this.baseUrl}/CompressorStations`);
  }

  createStation(station: CompressorStation): Observable<CompressorStation> {
    return this.http.post<CompressorStation>(`${this.baseUrl}/CompressorStations`, station);
  }

  updateStation(id: number, station: CompressorStation): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/CompressorStations/${id}`, station);
  }

  deleteStation(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/CompressorStations/${id}`);
  }


  getRequests(): Observable<ServiceRequest[]> {
    return this.http.get<ServiceRequest[]>(`${this.baseUrl}/ServiceRequests`);
  }

  createRequest(req: ServiceRequest): Observable<ServiceRequest> {
    return this.http.post<ServiceRequest>(`${this.baseUrl}/ServiceRequests`, req);
  }

  updateRequest(id: number, req: ServiceRequest): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/ServiceRequests/${id}`, req);
  }

  deleteRequest(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/ServiceRequests/${id}`);
  }
  
  getWorkloadReport(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/CompressorStations/reports/workload`);
  }

  getOverdueReport(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/ServiceRequests/reports/overdue`);
  }

  getActiveMaintenanceReport(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/ServiceRequests/reports/active-maintenance`);
  }

  getTimeSummaryReport(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/ServiceRequests/reports/time-summary`);
  }


}
