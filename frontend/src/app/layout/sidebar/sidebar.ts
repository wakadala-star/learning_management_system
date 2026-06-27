import { Component, input, output, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

interface NavItem {
  label: string;
  route: string;
  icon: string;
}

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar {
  collapsed = input(false);
  toggle = output();

  protected readonly roleNavItems = signal<Record<string, NavItem[]>>({
    admin: [
      { label: 'Dashboard', route: '/admin', icon: 'home' },
      { label: 'Users', route: '/admin/users', icon: 'users' },
      { label: 'Courses', route: '/admin/courses', icon: 'courses' },
      { label: 'Results', route: '/admin/results', icon: 'results' },
      { label: 'Fees', route: '/admin/fees', icon: 'fees' },
      { label: 'Quizzes', route: '/admin/quizzes', icon: 'quizzes' },
    ],
    staff: [
      { label: 'Dashboard', route: '/staff', icon: 'home' },
      { label: 'My Courses', route: '/staff/courses', icon: 'courses' },
      { label: 'Results', route: '/staff/results', icon: 'results' },
      { label: 'Quizzes', route: '/staff/quizzes', icon: 'quizzes' },
    ],
    student: [
      { label: 'Dashboard', route: '/student', icon: 'home' },
      { label: 'My Courses', route: '/student/courses', icon: 'courses' },
      { label: 'Results', route: '/student/results', icon: 'results' },
      { label: 'Fees', route: '/student/fees', icon: 'fees' },
      { label: 'Quizzes', route: '/student/quizzes', icon: 'quizzes' },
    ],
    parent: [
      { label: 'Dashboard', route: '/parent', icon: 'home' },
      { label: 'Children', route: '/parent/children', icon: 'users' },
      { label: 'Results', route: '/parent/results', icon: 'results' },
      { label: 'Fees', route: '/parent/fees', icon: 'fees' },
    ],
  });

  constructor(public auth: AuthService) {}

  get navItems(): NavItem[] {
    return this.roleNavItems()[this.auth.userRole() ?? 'student'];
  }
}
