import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, AbstractControl } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { CompressorStation } from '../../models/api.models';

@Component({
  selector: 'app-station-dialog',
  imports: [
    CommonModule, ReactiveFormsModule, MatDialogModule,
    MatFormFieldModule, MatInputModule, MatButtonModule
  ],
  templateUrl: './station-dialog.html',
  styleUrl: './station-dialog.css'
})
export class StationDialog {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<StationDialog>);
  data: CompressorStation | null = inject(MAT_DIALOG_DATA);

  form: FormGroup = this.fb.group({
    id: [this.data?.id ?? 0],
    name: [this.data?.name ?? '', [Validators.required, Validators.minLength(2)]],
    outputPressure: [this.data?.outputPressure ?? 7500000, [Validators.required, Validators.min(1)]],
    unitPerformance: [this.data?.unitPerformance ?? 20, [Validators.required, Validators.min(0.1)]],
    aggregatorCount: [this.data?.aggregatorCount ?? 4, [Validators.required, Validators.min(1)]],
    workingAggregatorCount: [this.data?.workingAggregatorCount ?? 3, [Validators.required, Validators.min(0)]],
    operatingHours: [this.data?.operatingHours ?? 0, [Validators.required, Validators.min(0)]]
  }, { validators: this.checkAggregators });

  private checkAggregators(group: AbstractControl) {
    const total = group.get('aggregatorCount')?.value;
    const working = group.get('workingAggregatorCount')?.value;
    return working > total ? { workingExceedsTotal: true } : null;
  }

  save(): void {
    if (this.form.valid) {
      this.dialogRef.close(this.form.value);
    }
  }
}
