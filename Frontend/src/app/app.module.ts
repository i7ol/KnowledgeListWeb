import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { UserListComponent } from './userCRUD/user-list/user-list.component';
import { HeaderLayoutComponent } from './shared/header-layout/header-layout.component';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FooterComponent } from './shared/footer/footer.component';
import { MomentFormatPipe } from './pipes/moment.pipe';
import { ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ConfirmDialogComponent } from './confirm-dialog/confirm-dialog.component';
import { LottieModule } from 'ngx-lottie';
import player from 'lottie-web';
import { LoginRequiredDialogComponent } from './auth/login/login-required-dialog/login-required-dialog.component';
import { CreateUserDialogComponent } from './userCRUD/create-user-dialog/create-user-dialog.component';
import { UpdateUserDialogComponent } from './userCRUD/update-user-dialog/update-user-dialog.component';
import { KienthucListComponent } from './kienthucCRUD/kienthuc-list/kienthuc-list.component';
import { BooleanToTextPipe } from './pipes/booleanToText.pipe';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { AuthInterceptor } from './auth/interceptors/auth.interceptor';
import { CreateKienthucDialogComponent } from './kienthucCRUD/create-kienthuc-dialog/create-kienthuc-dialog.component';
import { UpdateKienthucDialogComponent } from './kienthucCRUD/update-kienthuc-dialog/update-kienthuc-dialog.component';
import { LoginComponent } from './auth/login/login.component';
import { MatPaginatorModule } from '@angular/material/paginator';

export function playerFactory() {
  return player;
}

@NgModule({
  declarations: [
    AppComponent,
    UserListComponent,
    HeaderLayoutComponent,
    FooterComponent,
    MomentFormatPipe,
    ConfirmDialogComponent,
    CreateUserDialogComponent,
    MomentFormatPipe,
    UpdateUserDialogComponent,
    KienthucListComponent,
    BooleanToTextPipe,
    CreateKienthucDialogComponent,
    UpdateKienthucDialogComponent,
    LoginComponent,
    LoginRequiredDialogComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    CommonModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    BrowserAnimationsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDialogModule,
    MatSelectModule,
    MatOptionModule,
    MatIconModule,
    MatPaginatorModule,
    MatProgressSpinnerModule,
    LottieModule.forRoot({ player: playerFactory }),
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
