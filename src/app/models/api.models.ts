export interface CompressorStation {
  id: number;
  name: string;
  outputPressure: number;
  unitPerformance: number;
  aggregatorCount: number;
  workingAggregatorCount: number;
  operatingHours: number;
  maxPerformance?: number;
  currentPerformance?: number;
}

export enum ServiceStatus {
  New = 0,
  InProgress = 1,
  Completed = 2,
  Cancelled = 3
}

export interface ServiceRequest {
  id: number;
  description: string;
  status: ServiceStatus;
  plannedHours: number;
  actualHours?: number | null;
  createdAt?: string;
  stationId: number;
  station?: CompressorStation;
  isOverdue?: boolean;
}
