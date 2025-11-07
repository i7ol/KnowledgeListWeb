import { User } from 'api-docs';
import { NgModule, Component } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserListComponent } from './userCRUD/user-list/user-list.component';
import { UserDetailsComponent } from './userCRUD/user-details/user-details.component';
import { KienthucListComponent } from './kienthucCRUD/kienthuc-list/kienthuc-list.component';
import { LoginComponent } from './auth/login/login.component';
import { AuthGuard } from './auth/auth.guard';
const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'users', component: UserListComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: 'kienthuc' },
  {
    path: 'kienthuc',
    component: KienthucListComponent,
  },
  {
    path: 'user-details/:userId',
    component: UserDetailsComponent,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
