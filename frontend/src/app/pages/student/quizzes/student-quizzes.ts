import { Component, computed, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';
import { DataService } from '../../../core/services/data.service';

@Component({
  selector: 'app-student-quizzes',
  imports: [NgClass],
  templateUrl: './student-quizzes.html',
  styleUrls: ['./student-quizzes.css'],
})
export class StudentQuizzesComponent {
  protected readonly filterStatus = signal('');

  protected readonly quizzes = computed(() => {
    const all = this.data.quizzes();
    const status = this.filterStatus();
    if (!status) return all;
    return all.filter(q => q.status === status);
  });

  protected readonly upcomingCount = computed(() => this.data.quizzes().filter(q => q.status === 'upcoming').length);
  protected readonly activeCount = computed(() => this.data.quizzes().filter(q => q.status === 'active').length);
  protected readonly completedCount = computed(() => this.data.quizzes().filter(q => q.status === 'completed').length);

  constructor(
    protected readonly auth: AuthService,
    protected readonly data: DataService,
  ) {}

  onFilterChange(event: Event): void {
    this.filterStatus.set((event.target as HTMLSelectElement).value);
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'upcoming': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'active': return 'bg-green-50 text-green-700 border-green-200';
      case 'completed': return 'bg-blue-50 text-blue-700 border-blue-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  }

  getAttemptsCount(quizId: string): number {
    return this.data.getQuizAttempts(quizId).filter(a => a.studentId === this.auth.user()?.id).length;
  }

  getBestScore(quizId: string): number | null {
    const attempts = this.data.getQuizAttempts(quizId).filter(a => a.studentId === this.auth.user()?.id);
    if (attempts.length === 0) return null;
    return Math.max(...attempts.map(a => a.percentage));
  }
}
