import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserUpdateRequest } from 'api-docs';

@Component({
  selector: 'app-update-user-dialog',
  templateUrl: './update-user-dialog.component.html',
  styleUrls: ['./update-user-dialog.component.scss'],
})
export class UpdateUserDialogComponent implements OnInit {
  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<UpdateUserDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { user: any } // truyền UserResponse
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      password: [this.data.user.password || ''],
      firstname: [this.data.user.firstname || ''],
      lastname: [this.data.user.lastname || ''],
      dob: [this.data.user.dob || ''],
      email: [this.data.user.email, [Validators.required, Validators.email]],
      phone: [this.data.user.phone || ''],
      address: [this.data.user.address || ''],
    });
  }

  save(): void {
    if (this.form.invalid) return;

    const value = this.form.value;

    const result: UserUpdateRequest = {
      ...value,
    };

    this.dialogRef.close(result);
  }

  cancel(): void {
    this.dialogRef.close();
  }
}
