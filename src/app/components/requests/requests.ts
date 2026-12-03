import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule, Sort } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ApiService } from '../../services/api';
import { AuthService } from '../../services/auth';
import { CompressorStation, ServiceRequest } from '../../models/api.models';
import { RequestDialog } from '../request-dialog/request-dialog';

@Component({
  selector: 'app-requests',
  imports: [
    CommonModule, FormsModule, MatTableModule, MatSortModule,
    MatButtonModule, MatIconModule, MatInputModule, MatSelectModule,
    MatFormFieldModule, MatDialogModule
  ],
  templateUrl: './requests.html',
  styleUrl: './requests.css'
})
export class Requests implements OnInit {
  private api = inject(ApiService);
  private dialog = inject(MatDialog);
  auth = inject(AuthService);

  requests = signal<ServiceRequest[]>([]);
  stations = signal<CompressorStation[]>([]);
  statusFilter = signal<string>('ALL');
  searchQuery = signal<string>('');
  sortState = signal<Sort>({ active: '', direction: '' });

  statusLabels: Record<number, string> = {
    0: 'Новая',
    1: 'В работе',
    2: 'Завершена',
    3: 'Отменена'
  };

  displayedColumns = computed(() =>
    this.auth.isAdmin()
      ? ['id', 'stationId', 'description', 'status', 'hours', 'actions']
      : ['id', 'stationId', 'description', 'status', 'hours']
  );

  filteredRequests = computed(() => {
    const status = this.statusFilter();
    const query = this.searchQuery().trim().toLowerCase();
    const sort = this.sortState();

    let list = this.requests().filter(r => {
      const matchesStatus = status === 'ALL' || r.status.toString() === status;
      const matchesText = r.description.toLowerCase().includes(query);
      return matchesStatus && matchesText;
    });

    if (sort.active && sort.direction) {
      const isAsc = sort.direction === 'asc';
      list = [...list].sort((a, b) => {
        const valA = a[sort.active as keyof ServiceRequest] ?? 0;
        const valB = b[sort.active as keyof ServiceRequest] ?? 0;
        return (valA < valB ? -1 : valA > valB ? 1 : 0) * (isAsc ? 1 : -1);
      });
    }
    return list;
  });

  ngOnInit(): void {
    this.api.getStations().subscribe(st => this.stations.set(st));
    this.loadRequests();
  }

  loadRequests(): void {
    this.api.getRequests().subscribe({
      next: (data) => this.requests.set(data),
      error: (err) => console.error('Ошибка загрузки заявок:', err)
    });
  }

  getStationName(stationId: number): string {
    return this.stations().find(s => s.id === stationId)?.name || `КС #${stationId}`;
  }

  onSortChange(sort: Sort): void {
    this.sortState.set(sort);
  }

  openDialog(request?: ServiceRequest): void {
    const dialogRef = this.dialog.open(RequestDialog, {
      width: '500px',
      data: { request: request ?? null, stations: this.stations() }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (!result) return;
      if (request) {
        this.api.updateRequest(request.id, result).subscribe(() => this.loadRequests());
      } else {
        this.api.createRequest(result).subscribe(() => this.loadRequests());
      }
    });
  }

  deleteRequest(id: number): void {
    if (confirm('Удалить эту заявку на обслуживание?')) {
      this.api.deleteRequest(id).subscribe(() => this.loadRequests());
    }
  }
}
