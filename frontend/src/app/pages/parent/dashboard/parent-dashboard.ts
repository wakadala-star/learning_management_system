import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';
import { DataService } from '../../../core/services/data.service';

@Component({
  selector: 'app-parent-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './parent-dashboard.html',
  styleUrls: ['./parent-dashboard.css']
})
export class ParentDashboardComponent {
  private authService = inject(AuthService);
  private dataService = inject(DataService);

  childrenIds = signal<string[]>(['3', '7']);
  
  children = computed(() => {
    const allUsers = this.authService.getAllUsers();
    const childrenIds = this.childrenIds();
    return allUsers.filter(user => childrenIds.includes(user.id));
  });

  totalFees = computed(() => {
    const fees = this.dataService.fees();
    const childrenIds = this.childrenIds();
    return fees
      .filter(fee => childrenIds.includes(fee.studentId))
      .reduce((sum, fee) => sum + fee.amount, 0);
  });

  pendingFees = computed(() => {
    const fees = this.dataService.fees();
    const childrenIds = this.childrenIds();
    return fees
      .filter(fee => childrenIds.includes(fee.studentId) && fee.status !== 'paid')
      .reduce((sum, fee) => sum + fee.balance, 0);
  });

  averageGrade = computed(() => {
    const grades = this.dataService.grades();
    const childrenIds = this.childrenIds();
    const childrenGrades = grades.filter(grade => childrenIds.includes(grade.studentId));
    if (childrenGrades.length === 0) return 0;
    const sum = childrenGrades.reduce((acc, grade) => acc + grade.percentage, 0);
    return Math.round(sum / childrenGrades.length);
  });

  recentGrades = computed(() => {
    const grades = this.dataService.grades();
    const childrenIds = this.childrenIds();
    return grades
      .filter(grade => childrenIds.includes(grade.studentId))
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5);
  });

  recentFees = computed(() => {
    const fees = this.dataService.fees();
    const childrenIds = this.childrenIds();
    return fees
      .filter(fee => childrenIds.includes(fee.studentId))
      .sort((a, b) => new Date(b.dueDate).getTime() - new Date(a.dueDate).getTime())
      .slice(0, 5);
  });

  getChildName(studentId: string): string {
    const allUsers = this.authService.getAllUsers();
    const child = allUsers.find(user => user.id === studentId);
    return child ? child.name : 'Unknown';
  }

  getGradeColor(percentage: number): string {
    if (percentage >= 90) return 'text-green-600';
    if (percentage >= 80) return 'text-blue-600';
    if (percentage >= 70) return 'text-yellow-600';
    return 'text-red-600';
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'partial': return 'bg-yellow-100 text-yellow-800';
      case 'unpaid': return 'bg-gray-100 text-gray-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  getChildFeeStatus(studentId: string): string {
    const fees = this.dataService.fees();
    const childFees = fees.filter(fee => fee.studentId === studentId);
    const hasUnpaid = childFees.some(fee => fee.status === 'unpaid' || fee.status === 'partial');
    const hasOverdue = childFees.some(fee => fee.status === 'overdue');
    
    if (hasOverdue) return 'overdue';
    if (hasUnpaid) return 'unpaid';
    return 'paid';
  }

  getChildAverageGrade(studentId: string): number {
    const grades = this.dataService.grades();
    const childGrades = grades.filter(grade => grade.studentId === studentId);
    if (childGrades.length === 0) return 0;
    const sum = childGrades.reduce((acc, grade) => acc + grade.percentage, 0);
    return Math.round(sum / childGrades.length);
  }
}