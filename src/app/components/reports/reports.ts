import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatTabsModule } from '@angular/material/tabs';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { ApiService } from '../../services/api';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-reports',
  imports: [CommonModule, RouterLink, MatTabsModule, MatCardModule, MatButtonModule],
  templateUrl: './reports.html',
  styleUrl: './reports.css'
})
export class Reports implements OnInit {
  private api = inject(ApiService);
  auth = inject(AuthService);

  workload = signal<any[]>([]);
  overdue = signal<any[]>([]);
  activeMaintenance = signal<any[]>([]);
  timeSummary = signal<any[]>([]);

  
    private fieldLabels: Record<string, string> = {
    // Загруженность КС
    stationId: 'ID станции',
    stationName: 'Название КС',
    totalUnits: 'Всего агрегатов',
    workingUnits: 'Рабочих агрегатов',
    loadPercentage: 'Нагрузка (%)',
    worloadStatus: 'Статус нагрузки',
    workloadStatus: 'Статус нагрузки',
    currentPerformance: 'Текущая производительность (м³/с)',

    // Активное ТО и сводка по времени
    activeRequestsCount: 'Активных заявок в работе',
    totalRequestsCreated: 'Количество заявок',
    completedCount: 'Завершено заявок',
    totalActualHoursSpent: 'Всего затрачено часов (факт)',
    totalPlannedHours: 'Всего по плану (ч)',
    totalActualHours: 'Всего по факту (ч)',

    // Просроченные заявки и детали заявок
    id: 'ID заявки',
    requestId: 'ID заявки',
    description: 'Описание работ',
    status: 'Статус',
    plannedHours: 'Плановое время (ч)',
    actualHours: 'Фактическое время (ч)',
    overdueByHours: 'Просрочка (ч)',
    createdAt: 'Дата создания'
  };


  objectKeys(obj: any): string[] {
    return obj ? Object.keys(obj) : [];
  }

  getLabel(key: string): string {
    return this.fieldLabels[key] || key;
  }


  ngOnInit(): void {
    if (!this.auth.isLoggedIn()) return;

    this.api.getWorkloadReport().subscribe(res => this.workload.set(res));
    this.api.getOverdueReport().subscribe(res => this.overdue.set(res));
    this.api.getActiveMaintenanceReport().subscribe(res => this.activeMaintenance.set(res));
    this.api.getTimeSummaryReport().subscribe(res => this.timeSummary.set(res));
  }
}
