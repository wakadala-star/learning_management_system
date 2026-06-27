import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  protected readonly email = signal('');
  protected readonly password = signal('');
  protected readonly showPassword = signal(false);
  protected readonly isLoading = signal(false);
  protected readonly errorMessage = signal('');

  constructor(private router: Router, private auth: AuthService) {}

  togglePasswordVisibility(): void {
    this.showPassword.update(v => !v);
  }

  quickLogin(role: string): void {
    this.auth.quickLogin(role as any);
    this.redirectByRole();
  }

  onSubmit(): void {
    this.errorMessage.set('');

    if (!this.email() || !this.password()) {
      this.errorMessage.set('Please fill in all fields.');
      return;
    }

    this.isLoading.set(true);

    setTimeout(() => {
      this.isLoading.set(false);
      const success = this.auth.login(this.email(), this.password());
      if (success) {
        this.redirectByRole();
      } else {
        this.errorMessage.set('Invalid email or password. Try a quick login button.');
      }
    }, 500);
  }

  private redirectByRole(): void {
    const role = this.auth.userRole();
    if (role === 'admin') this.router.navigate(['/admin']);
    else if (role === 'staff') this.router.navigate(['/staff']);
    else if (role === 'student') this.router.navigate(['/student']);
    else if (role === 'parent') this.router.navigate(['/parent']);
    else this.router.navigate(['/']);
  }
}
