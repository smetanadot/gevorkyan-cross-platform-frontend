import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { CompressorStation, ServiceRequest } from '../../models/api.models';

@Component({
  selector: 'app-request-dialog',
  imports: [
    CommonModule, ReactiveFormsModule, MatDialogModule,
    MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule
  ],
  templateUrl: './request-dialog.html',
  styleUrl: './request-dialog.css'
})
export class RequestDialog {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<RequestDialog>);
  data: { request: ServiceRequest | null; stations: CompressorStation[] } = inject(MAT_DIALOG_DATA);

  form: FormGroup = this.fb.group({
    id: [this.data.request?.id ?? 0],
    stationId: [this.data.request?.stationId ?? (this.data.stations[0]?.id || null), Validators.required],
    description: [this.data.request?.description ?? '', [Validators.required, Validators.minLength(5)]],
    status: [this.data.request?.status ?? 0, Validators.required],
    plannedHours: [this.data.request?.plannedHours ?? 4, [Validators.required, Validators.min(0.5)]],
    actualHours: [this.data.request?.actualHours ?? null]
  });

  save(): void {
    if (this.form.valid) {
      this.dialogRef.close(this.form.value);
    }
  }
}
