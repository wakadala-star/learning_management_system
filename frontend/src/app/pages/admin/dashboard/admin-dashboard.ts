import { Component, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { DataService } from '../../../core/services/data.service';

@Component({
  selector: 'app-admin-dashboard',
  imports: [RouterLink],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard {
  protected readonly stats = computed(() => [
    { label: 'Total Students', value: '156', icon: 'users', color: 'blue', change: '+12 this month' },
    { label: 'Total Staff', value: '24', icon: 'staff', color: 'green', change: '+2 this month' },
    { label: 'Active Courses', value: this.data.courses().length.toString(), icon: 'courses', color: 'purple', change: '3 new' },
    { label: 'Revenue', value: 'UGX ' + this.data.getTotalRevenue().toLocaleString(), icon: 'revenue', color: 'yellow', change: '+8.5% vs last month' },
  ]);

  protected readonly recentStudents = computed(() => [
    { name: 'John Doe', email: 'john@student.com', course: 'Advanced Mathematics', status: 'Active' },
    { name: 'Jane Smith', email: 'jane@student.com', course: 'Physics 101', status: 'Active' },
    { name: 'Mike Johnson', email: 'mike@student.com', course: 'Computer Science', status: 'Pending' },
    { name: 'Sarah Williams', email: 'sarah@student.com', course: 'Chemistry', status: 'Active' },
    { name: 'Tom Brown', email: 'tom@student.com', course: 'Biology', status: 'Inactive' },
  ]);

  constructor(public auth: AuthService, public data: DataService) {}
}
