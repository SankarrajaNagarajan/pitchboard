import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../shared/auth.service';
import { SocketService } from '../../shared/socket.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(
    private auth: AuthService,
    private socketService: SocketService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  login() {
    this.auth.login(this.email, this.password).subscribe({
      next: (res: any) => {
        // Save token (use a consistent key used across the app)
        const token = res?.token ?? res?.accessToken ?? res?.data?.token;
        if (token) {
          localStorage.setItem('access_token', token);

          // Connect socket with the fresh token
          try {
            this.socketService.connectWithToken(token);
          } catch (err) {
            console.error('Socket connect failed', err);
          }
        }

        // navigate after successful login
        this.router.navigate(['/dashboard']);
      },
      error: (err: any) => {
        const msg = err?.error?.error || err?.message || 'Login failed';
        this.snackBar.open(msg, 'Close', { duration: 3000 });
      }
    });
  }
}
