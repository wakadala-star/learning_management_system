import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';
import { DataService } from '../../../core/services/data.service';
import { Grade } from '../../../core/models/user.model';

@Component({
  selector: 'app-student-results',
  imports: [FormsModule, NgClass],
  templateUrl: './student-results.html',
  styleUrls: ['./student-results.css'],
})
export class StudentResultsComponent {
  protected readonly filterCourse = signal('');
  protected readonly filterType = signal('');

  protected readonly grades = computed(() => {
    const userId = this.auth.user()?.id;
    if (!userId) return [];
    return this.data.getStudentGrades(userId);
  });

  protected readonly courses = computed(() => {
    const courseIds = [...new Set(this.grades().map(g => g.courseId))];
    return courseIds.map(id => {
      const course = this.data.courses().find(c => c.id === id);
      return { id, name: course?.name ?? 'Unknown', code: course?.code ?? '' };
    });
  });

  protected readonly filteredGrades = computed(() => {
    let result = this.grades();
    const course = this.filterCourse();
    const type = this.filterType();
    if (course) result = result.filter(g => g.courseId === course);
    if (type) result = result.filter(g => g.assessmentType === type);
    return result;
  });

  protected readonly groupedGrades = computed(() => {
    const grades = this.filteredGrades();
    const groups = new Map<string, Grade[]>();
    for (const grade of grades) {
      const course = this.data.courses().find(c => c.id === grade.courseId);
      const key = course?.name ?? 'Unknown Course';
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key)!.push(grade);
    }
    return [...groups.entries()].map(([courseName, items]) => ({ courseName, grades: items }));
  });

  protected readonly totalAssessments = computed(() => this.filteredGrades().length);

  protected readonly averageScore = computed(() => {
    const grades = this.filteredGrades();
    if (grades.length === 0) return 0;
    return Math.round(grades.reduce((sum, g) => sum + g.percentage, 0) / grades.length);
  });

  protected readonly highestScore = computed(() => {
    const grades = this.filteredGrades();
    if (grades.length === 0) return 0;
    return Math.max(...grades.map(g => g.percentage));
  });

  protected readonly passRate = computed(() => {
    const grades = this.filteredGrades();
    if (grades.length === 0) return 0;
    const passed = grades.filter(g => g.percentage >= 60).length;
    return Math.round((passed / grades.length) * 100);
  });

  constructor(
    protected readonly auth: AuthService,
    protected readonly data: DataService,
  ) {}

  onFilterCourse(event: Event): void {
    this.filterCourse.set((event.target as HTMLSelectElement).value);
  }

  onFilterType(event: Event): void {
    this.filterType.set((event.target as HTMLSelectElement).value);
  }

  getScoreColor(percentage: number): string {
    if (percentage >= 90) return 'text-green-600';
    if (percentage >= 80) return 'text-blue-600';
    if (percentage >= 70) return 'text-yellow-600';
    return 'text-red-600';
  }

  getScoreBarColor(percentage: number): string {
    if (percentage >= 90) return 'bg-green-500';
    if (percentage >= 80) return 'bg-blue-500';
    if (percentage >= 70) return 'bg-yellow-500';
    return 'bg-red-500';
  }

  getBadgeClass(type: string): string {
    switch (type) {
      case 'quiz': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'exam': return 'bg-red-50 text-red-700 border-red-200';
      case 'assignment': return 'bg-green-50 text-green-700 border-green-200';
      case 'project': return 'bg-purple-50 text-purple-700 border-purple-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  }
}
