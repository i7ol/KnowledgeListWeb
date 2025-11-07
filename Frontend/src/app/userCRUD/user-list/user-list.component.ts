import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { CreateUserDialogComponent } from '../create-user-dialog/create-user-dialog.component';
import { ConfirmDialogComponent } from '../../confirm-dialog/confirm-dialog.component';
import { AuthService } from '../../auth/auth.service';

import {
  UserControllerService,
  UserCreationRequest,
  UserUpdateRequest,
  UserResponse,
  ApiResponseUser,
} from 'api-docs';
import { UpdateUserDialogComponent } from '../update-user-dialog/update-user-dialog.component';
import { LoginComponent } from '../../auth/login/login.component';

@Component({
  selector: 'user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss'],
})
export class UserListComponent implements OnInit {
  users: UserResponse[] = [];

  constructor(
    private userControllerService: UserControllerService,
    private router: Router,
    private dialog: MatDialog,
    public authService: AuthService
  ) {}
  openLoginDialog() {
    const dialogRef = this.dialog.open(LoginComponent, {
      width: '400px',
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        console.log('Đăng nhập thành công');
      }
    });
  }
  ngOnInit(): void {
    // Subscribe trạng thái đăng nhập
    this.authService.loggedIn$.subscribe((loggedIn) => {
      if (loggedIn) {
        console.log(
          'Đã login, gọi getUsers() với token:',
          this.authService.getToken()
        );
        this.getUsers();
      } else {
        this.users = [];
      }
    });

    // Nếu đã login trước đó
    if (this.authService.isLoggedIn()) {
      this.getUsers();
    }
  }

  canEdit(): boolean {
    return this.authService.isAdmin();
  }
  private getUsers(): void {
    this.userControllerService.getUsers().subscribe({
      next: (data: UserResponse[]) => {
        this.users = data;
        console.log('Danh sách user:', data);
      },
      error: (err: any) => console.error('Lỗi khi lấy danh sách user:', err),
    });
  }

  createUser(): void {
    const dialogRef = this.dialog.open(CreateUserDialogComponent, {
      width: '600px',
      data: {},
    });

    dialogRef.afterClosed().subscribe((result: UserCreationRequest) => {
      if (!result) return; // Người dùng hủy dialog

      this.userControllerService.createUser(result).subscribe({
        next: (res: ApiResponseUser) => {
          console.log('User created:', res.result);
          this.getUsers(); // Load lại danh sách
        },
        error: (err: any) => console.error('Lỗi khi tạo user:', err),
      });
    });
  }
  updateUser(userId: string): void {
    const userToEdit = this.users.find((u) => u.userId === userId);
    if (!userToEdit) return;

    const dialogRef = this.dialog.open(UpdateUserDialogComponent, {
      width: '600px',
      data: { user: userToEdit },
    });

    dialogRef.afterClosed().subscribe((result: UserUpdateRequest) => {
      if (!result) return;

      this.userControllerService.updateUser(userId, result).subscribe({
        next: () => this.getUsers(),
        error: (err: any) => console.error('Lỗi cập nhật user:', err),
      });
    });
  }

  userDetails(userId: string): void {
    this.router.navigate(['user-details', userId]);
  }

  deleteUser(userId: string): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '450px',
      data: { message: `Bạn có chắc chắn muốn xóa người dùng #${userId}?` },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (!result) return;

      this.userControllerService.deleteUser(userId).subscribe({
        next: () => this.getUsers(),
        error: (err: any) => console.error('Lỗi xóa user:', err),
      });
    });
  }

  getRolesString(user: UserResponse): string {
    if (!user.roles || user.roles.size === 0) return '-';
    return Array.from(user.roles)
      .map((r: any) => r.name || r)
      .join(', ');
  }

  columns = [
    { key: 'id', label: 'ID' },
    { key: 'username', label: 'Username' },
    { key: 'firstname', label: 'Firstname' },
    { key: 'lastname', label: 'Lastname' },
    { key: 'dob', label: 'Date of birth' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'address', label: 'Address' },
    { key: 'roles', label: 'Role' },
  ];
}
