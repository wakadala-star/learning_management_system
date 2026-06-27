import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { UserRole } from '../../../core/models/user.model';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-management.html',
  styleUrls: ['./user-management.css'],
})
export class UserManagementComponent {
  private authService = inject(AuthService);

  searchTerm = signal('');
  selectedRole = signal<'all' | UserRole>('all');
  showAddModal = signal(false);
  isSubmitting = signal(false);
  successMessage = signal('');

  newUser = signal({
    name: '',
    email: '',
    phone: '',
    role: 'student' as UserRole,
  });

  filteredUsers = computed(() => {
    let users = this.authService.getAllUsers();
    const role = this.selectedRole();
    if (role !== 'all') users = users.filter(u => u.role === role);
    const term = this.searchTerm().toLowerCase();
    if (term) {
      users = users.filter(u =>
        u.name.toLowerCase().includes(term) ||
        u.email.toLowerCase().includes(term) ||
        (u.phone && u.phone.includes(term))
      );
    }
    return users;
  });

  onSearch(event: Event): void {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }

  onRoleChange(event: Event): void {
    this.selectedRole.set((event.target as HTMLSelectElement).value as 'all' | UserRole);
  }

  updateNewUser(field: string, value: string): void {
    this.newUser.update(u => ({ ...u, [field]: value }));
  }

  closeAddModal(): void {
    this.showAddModal.set(false);
    this.newUser.set({ name: '', email: '', phone: '', role: 'student' });
    this.isSubmitting.set(false);
  }

  submitNewUser(): void {
    const user = this.newUser();
    if (!user.name || !user.email) return;
    this.isSubmitting.set(true);
    setTimeout(() => {
      this.authService.createUser(user);
      this.isSubmitting.set(false);
      this.closeAddModal();
      this.successMessage.set('User created successfully!');
      setTimeout(() => this.successMessage.set(''), 3000);
    }, 500);
  }

  getInitial(name: string): string {
    return name.charAt(0).toUpperCase();
  }

  getRoleBadgeClass(role: UserRole): string {
    const classes: Record<UserRole, string> = {
      admin: 'bg-red-100 text-red-700',
      staff: 'bg-green-100 text-green-700',
      student: 'bg-blue-100 text-blue-700',
      parent: 'bg-purple-100 text-purple-700',
    };
    return classes[role];
  }

  getStatusBadgeClass(status: string): string {
    return status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700';
  }

  getAvatarBgClass(role: UserRole): string {
    const classes: Record<UserRole, string> = {
      admin: 'bg-red-500',
      staff: 'bg-green-500',
      student: 'bg-blue-500',
      parent: 'bg-purple-500',
    };
    return classes[role];
  }
}
