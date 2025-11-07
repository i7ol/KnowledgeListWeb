// import { Component } from '@angular/core';
// import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { AuthService } from '../auth.service';
// import { MatDialogRef } from '@angular/material/dialog';

// @Component({
//   selector: 'app-login',
//   templateUrl: './login.component.html',
// })
// export class LoginComponent {
//   loginForm: FormGroup;
//   errorMessage = '';

//   constructor(
//     private fb: FormBuilder,
//     private authService: AuthService,
//     private dialogRef?: MatDialogRef<LoginComponent>
//   ) {
//     this.loginForm = this.fb.group({
//       username: ['', Validators.required],
//       password: ['', Validators.required],
//     });
//   }
//   onSubmit() {
//     if (this.loginForm.invalid) return;

//     const { username, password } = this.loginForm.value;
//     this.authService.login(username, password).subscribe({
//       next: () => {
//         if (this.dialogRef) {
//           this.dialogRef.close(true);
//         }
//       },
//       error: () => (this.errorMessage = 'Sai username hoặc password'),
//     });
//   }

//   onClose() {
//     if (this.dialogRef) {
//       this.dialogRef.close(false);
//     }
//   }
// }
// login-dialog.component.ts
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login-dialog',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMessage = '';
  hidePassword = true;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private dialogRef: MatDialogRef<LoginComponent>
  ) {
    // Dùng username thay vì email
    this.loginForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(4)]],
    });
  }

  togglePassword() {
    this.hidePassword = !this.hidePassword;
  }

  async onSubmit() {
    if (this.loginForm.invalid) return;

    this.isLoading = true;
    this.errorMessage = '';
    const { username, password } = this.loginForm.value;

    try {
      await this.authService.login(username, password).toPromise();
      this.dialogRef.close(true);
    } catch (err) {
      this.errorMessage = 'Sai username hoặc mật khẩu';
    } finally {
      this.isLoading = false;
    }
  }

  onClose() {
    this.dialogRef.close(false);
  }

  async socialLogin(provider: string) {
    this.isLoading = true;
    try {
      console.log(`Redirecting to ${provider} login...`);
      // Simulate social login delay
      await new Promise((resolve) => setTimeout(resolve, 1500));
    } finally {
      this.isLoading = false;
    }
  }
}
