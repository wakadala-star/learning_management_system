import { Component, output, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { DataService } from '../../core/services/data.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  toggleSidebar = output();
  protected readonly showNotifications = signal(false);
  protected readonly showProfile = signal(false);

  constructor(public auth: AuthService, public data: DataService) {}

  toggleNotifications(): void {
    this.showNotifications.update(v => !v);
    this.showProfile.set(false);
  }

  toggleProfile(): void {
    this.showProfile.update(v => !v);
    this.showNotifications.set(false);
  }

  getRoleBadge(): string {
    const role = this.auth.userRole();
    if (role === 'admin') return 'Administrator';
    if (role === 'staff') return 'Staff';
    if (role === 'student') return 'Student';
    if (role === 'parent') return 'Parent';
    return '';
  }

  getDashboardRoute(): string {
    const role = this.auth.userRole();
    if (role === 'admin') return '/admin';
    if (role === 'staff') return '/staff';
    if (role === 'student') return '/student';
    if (role === 'parent') return '/parent';
    return '/';
  }
}
