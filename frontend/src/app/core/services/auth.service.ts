import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { User, UserRole } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly currentUser = signal<User | null>(null);

  readonly user = this.currentUser.asReadonly();
  readonly isLoggedIn = computed(() => this.currentUser() !== null);
  readonly userRole = computed(() => this.currentUser()?.role ?? null);

  private readonly mockUsers: User[] = [
    { id: '1', name: 'Admin User', email: 'admin@learnhub.com', role: 'admin', phone: '+1 234 567 8900', joinDate: '2024-01-15', status: 'active' },
    { id: '2', name: 'Sarah Johnson', email: 'sarah@learnhub.com', role: 'staff', phone: '+1 234 567 8901', joinDate: '2024-03-10', status: 'active' },
    { id: '3', name: 'John Smith', email: 'john@student.com', role: 'student', phone: '+1 234 567 8902', joinDate: '2024-09-01', status: 'active' },
    { id: '4', name: 'Emily Davis', email: 'emily@student.com', role: 'student', phone: '+1 234 567 8903', joinDate: '2024-09-01', status: 'active' },
    { id: '5', name: 'Michael Brown', email: 'michael@staff.com', role: 'staff', phone: '+1 234 567 8904', joinDate: '2024-02-20', status: 'active' },
    { id: '6', name: 'Lisa Wilson', email: 'lisa@parent.com', role: 'parent', phone: '+1 234 567 8905', joinDate: '2024-09-01', status: 'active' },
    { id: '7', name: 'David Lee', email: 'david@student.com', role: 'student', phone: '+1 234 567 8906', joinDate: '2024-09-01', status: 'active' },
    { id: '8', name: 'Rachel Green', email: 'rachel@staff.com', role: 'staff', phone: '+1 234 567 8907', joinDate: '2024-04-05', status: 'active' },
  ];

  constructor(private router: Router) {
    const saved = localStorage.getItem('lms_user');
    if (saved) {
      try { this.currentUser.set(JSON.parse(saved)); } catch {}
    }
  }

  login(email: string, _password: string): boolean {
    const user = this.mockUsers.find(u => u.email === email);
    if (user) {
      this.currentUser.set(user);
      localStorage.setItem('lms_user', JSON.stringify(user));
      return true;
    }
    return false;
  }

  quickLogin(role: UserRole): void {
    const user = this.mockUsers.find(u => u.role === role);
    if (user) {
      this.currentUser.set(user);
      localStorage.setItem('lms_user', JSON.stringify(user));
    }
  }

  logout(): void {
    this.currentUser.set(null);
    localStorage.removeItem('lms_user');
    this.router.navigate(['/']);
  }

  getAllUsers(): User[] {
    return [...this.mockUsers];
  }

  getUsersByRole(role: UserRole): User[] {
    return this.mockUsers.filter(u => u.role === role);
  }

  createUser(userData: Omit<User, 'id' | 'joinDate' | 'status'>): User {
    const newUser: User = {
      ...userData,
      id: (this.mockUsers.length + 1).toString(),
      joinDate: new Date().toISOString().split('T')[0],
      status: 'active',
    };
    this.mockUsers.push(newUser);
    return newUser;
  }
}
