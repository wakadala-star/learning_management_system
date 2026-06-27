import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../../core/services/data.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-quiz-management',
  imports: [CommonModule, FormsModule],
  templateUrl: './quiz-management.html',
  styleUrl: './quiz-management.css'
})
export class QuizManagementComponent {
  protected readonly searchTerm = signal('');
  protected readonly selectedStatus = signal('all');
  protected readonly expandedQuiz = signal<string | null>(null);

  protected readonly filteredQuizzes = computed(() => {
    const term = this.searchTerm().toLowerCase();
    const status = this.selectedStatus();
    return this.data.quizzes().filter(q => {
      const matchesSearch = !term || q.title.toLowerCase().includes(term) || q.courseName.toLowerCase().includes(term);
      const matchesStatus = status === 'all' || q.status === status;
      return matchesSearch && matchesStatus;
    });
  });

  protected readonly totalQuizzes = computed(() => this.data.quizzes().length);
  protected readonly activeQuizzes = computed(() => this.data.quizzes().filter(q => q.status === 'active').length);
  protected readonly completedQuizzes = computed(() => this.data.quizzes().filter(q => q.status === 'completed').length);

  protected readonly avgScore = computed(() => {
    const allAttempts = this.data.quizzes().flatMap(q => this.data.getQuizAttempts(q.id));
    if (allAttempts.length === 0) return 0;
    return Math.round(allAttempts.reduce((sum, a) => sum + a.percentage, 0) / allAttempts.length);
  });

  constructor(public data: DataService, public auth: AuthService) {}

  getAttempts(quizId: string) {
    return this.data.getQuizAttempts(quizId).map(a => ({
      ...a,
      studentName: this.getStudentName(a.studentId)
    }));
  }

  getStudentName(studentId: string): string {
    return this.auth.getAllUsers().find(u => u.id === studentId)?.name ?? 'Unknown';
  }

  toggleQuiz(quizId: string) {
    this.expandedQuiz.update(current => current === quizId ? null : quizId);
  }

  formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  formatSubmittedAt(dateStr: string): string {
    return new Date(dateStr).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  formatTimeTaken(minutes: number): string {
    return `${minutes} min`;
  }
}
