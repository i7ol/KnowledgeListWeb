import { Component, OnInit, EventEmitter, Output } from '@angular/core';
import { AnimationOptions } from 'ngx-lottie';
import { MatDialog } from '@angular/material/dialog';
import { AuthService } from 'src/app/auth/auth.service';
import { LoginComponent } from 'src/app/auth/login/login.component';

@Component({
  selector: 'header-layout',
  templateUrl: './header-layout.component.html',
  styleUrls: ['./header-layout.component.scss'],
})
export class HeaderLayoutComponent implements OnInit {
  constructor(public authService: AuthService, private dialog: MatDialog) {}

  ngOnInit(): void {}
  openLoginDialog(): void {
    const dialogRef = this.dialog.open(LoginComponent, {
      width: '450px',
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        console.log('Đăng nhập thành công');
      }
    });
  }

  logout(): void {
    this.authService.logout();
  }
  isMenuOpen = false;
  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  catAnimation: AnimationOptions = {
    path: '/assets/animations/Cat.json',
    loop: true,
    autoplay: true,
  };

  placeholderText = 'Search Product';
  searchText = '';

  onFocus() {
    this.placeholderText = '';
  }

  onBlur() {
    if (!this.searchText) {
      this.placeholderText = 'Search Product';
    }
  }

  @Output() search = new EventEmitter<string>();

  onSearch() {
    this.search.emit(this.searchText.trim());
  }
}
