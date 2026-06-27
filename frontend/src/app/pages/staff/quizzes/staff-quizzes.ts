import { Component, computed, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';
import { DataService } from '../../../core/services/data.service';

@Component({
  selector: 'app-staff-quizzes',
  imports: [DatePipe],
  templateUrl: './staff-quizzes.html',
  styleUrl: './staff-quizzes.css'
})
export class StaffQuizzesComponent {
  protected readonly selectedStatus = signal('');
  protected readonly expandedQuizId = signal<string | null>(null);

  protected readonly myQuizzes = computed(() => {
    const name = this.auth.user()?.name ?? '';
    const courseIds = this.data.courses()
      .filter(c => c.instructor === name)
      .map(c => c.id);
    const status = this.selectedStatus();
    const users = this.auth.getAllUsers();

    return this.data.quizzes()
      .filter(q => courseIds.includes(q.courseId))
      .filter(q => !status || q.status === status)
      .map(q => {
        const attempts = this.data.getQuizAttempts(q.id);
        const avgScore = attempts.length > 0
          ? Math.round(attempts.reduce((s, a) => s + a.percentage, 0) / attempts.length)
          : 0;
        const attemptsWithNames = attempts.map(a => {
          const student = users.find(u => u.id === a.studentId);
          return { ...a, studentName: student?.name ?? 'Unknown' };
        });
        return { ...q, attemptsCount: attempts.length, avgScore, attemptsWithNames };
      });
  });

  protected toggleExpand(quizId: string): void {
    this.expandedQuizId.set(this.expandedQuizId() === quizId ? null : quizId);
  }

  constructor(public auth: AuthService, public data: DataService) {}
}
