import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { BehaviorSubject, Observable } from 'rxjs';

export interface LoginResponse {
  token: string;
  roles: string[];
  authenticated: boolean;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private tokenKey = 'authToken';
  private rolesKey = 'roles';

  // BehaviorSubject để phát trạng thái đăng nhập
  private loggedInSubject = new BehaviorSubject<boolean>(!!this.getToken());
  loggedIn$ = this.loggedInSubject.asObservable(); // public observable

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<any> {
    return this.http
      .post<any>('http://localhost:8080/auth/token', { username, password })
      .pipe(
        tap((res) => {
          const token = res.result.token; // Lấy token từ result
          const roles = res.result.roles || []; // backend chưa trả roles? để [] tạm

          localStorage.setItem(this.tokenKey, token);
          localStorage.setItem(this.rolesKey, JSON.stringify(roles));
          this.loggedInSubject.next(true);

          console.log('Token sau login:', token);
        })
      );
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.rolesKey);
    this.loggedInSubject.next(false); // cập nhật trạng thái đăng xuất
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getRoles(): string[] {
    return JSON.parse(localStorage.getItem(this.rolesKey) || '[]');
  }

  isAdmin(): boolean {
    return this.getRoles().includes('ADMIN');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}
