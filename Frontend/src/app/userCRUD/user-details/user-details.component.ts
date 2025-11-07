import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { UserControllerService, UserResponse } from 'api-docs';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.scss'],
})
export class UserDetailsComponent implements OnInit {
  userId!: string;
  user?: UserResponse; // optional, chờ dữ liệu API

  constructor(
    private route: ActivatedRoute,
    private userControllerService: UserControllerService
  ) {}

  ngOnInit(): void {
    this.userId = this.route.snapshot.params['userId'];

    this.userControllerService.getUser(this.userId).subscribe({
      next: (data: UserResponse) => {
        this.user = data;
        console.log('User details:', data);
      },
      error: (err) => console.error('Lỗi lấy user details:', err),
    });
  }
}
