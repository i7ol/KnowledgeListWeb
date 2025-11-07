import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserCreationRequest } from 'api-docs';

@Component({
  selector: 'create-user-dialog',
  templateUrl: './create-user-dialog.component.html',
  styleUrls: ['./create-user-dialog.component.scss'],
})
export class CreateUserDialogComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<CreateUserDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { user?: UserCreationRequest }
  ) {
    this.form = this.fb.group({
      username: [
        data.user?.username || '',
        Validators.required,
        Validators.minLength(3),
      ],
      password: ['', Validators.required, Validators.minLength(8)], // luôn yêu cầu password khi tạo mới
      firstname: [data.user?.firstname || ''],
      lastname: [data.user?.lastname || ''],
      dob: [data.user?.dob || ''],
      email: [data.user?.email || '', [Validators.email]],
      phone: [data.user?.phone || ''],
      address: [data.user?.address || ''],
    });
  }

  save(): void {
    if (this.form.invalid) return;
    this.dialogRef.close(this.form.value); // Trả về dữ liệu để tạo user
  }

  cancel(): void {
    this.dialogRef.close();
  }
}
