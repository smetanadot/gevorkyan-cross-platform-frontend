import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule, Sort } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ApiService } from '../../services/api';
import { AuthService } from '../../services/auth';
import { CompressorStation } from '../../models/api.models';
import { StationDialog } from '../station-dialog/station-dialog';

@Component({
  selector: 'app-stations',
  imports: [
    CommonModule, FormsModule, MatTableModule, MatSortModule,
    MatButtonModule, MatIconModule, MatInputModule, MatFormFieldModule,
    MatCardModule, MatButtonToggleModule, MatDialogModule
  ],
  templateUrl: './stations.html',
  styleUrl: './stations.css'
})
export class Stations implements OnInit {
  private api = inject(ApiService);
  private dialog = inject(MatDialog);
  auth = inject(AuthService);

  stations = signal<CompressorStation[]>([]);
  searchQuery = signal<string>('');
  viewMode = signal<'table' | 'cards'>('table');
  sortState = signal<Sort>({ active: '', direction: '' });

  displayedColumns = computed(() =>
    this.auth.isAdmin()
      ? ['id', 'name', 'outputPressure', 'aggregators', 'operatingHours', 'actions']
      : ['id', 'name', 'outputPressure', 'aggregators', 'operatingHours']
  );

  filteredStations = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const sort = this.sortState();

    let list = this.stations().filter(s =>
      s.name.toLowerCase().includes(query)
    );

    if (sort.active && sort.direction) {
      const isAsc = sort.direction === 'asc';
      list = [...list].sort((a, b) => {
        const valA = a[sort.active as keyof CompressorStation] ?? 0;
        const valB = b[sort.active as keyof CompressorStation] ?? 0;
        return (valA < valB ? -1 : valA > valB ? 1 : 0) * (isAsc ? 1 : -1);
      });
    }
    return list;
  });

  ngOnInit(): void {
    this.loadStations();
  }

  loadStations(): void {
    this.api.getStations().subscribe({
      next: (data) => this.stations.set(data),
      error: (err) => console.error('Ошибка загрузки станций:', err)
    });
  }

  onSortChange(sort: Sort): void {
    this.sortState.set(sort);
  }

  openDialog(station?: CompressorStation): void {
    const dialogRef = this.dialog.open(StationDialog, {
      width: '550px',
      data: station ?? null
    });

    dialogRef.afterClosed().subscribe(result => {
      if (!result) return;
      if (station) {
        // Редактирование (PUT)
        this.api.updateStation(station.id, result).subscribe(() => this.loadStations());
      } else {
        // Создание (POST)
        this.api.createStation(result).subscribe(() => this.loadStations());
      }
    });
  }

  deleteStation(id: number): void {
    if (confirm('Вы уверены, что хотите удалить эту компрессорную станцию?')) {
      this.api.deleteStation(id).subscribe(() => this.loadStations());
    }
  }
}
