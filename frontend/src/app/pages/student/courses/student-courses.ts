import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { DataService } from '../../../core/services/data.service';
import { Course } from '../../../core/models/user.model';

@Component({
  selector: 'app-student-courses',
  imports: [FormsModule],
  templateUrl: './student-courses.html',
  styleUrls: ['./student-courses.css'],
})
export class StudentCoursesComponent {
  protected readonly searchTerm = signal('');

  protected readonly courses = computed(() => {
    const userId = this.auth.user()?.id;
    if (!userId) return [];
    const all = this.data.getStudentCourses(userId);
    const term = this.searchTerm().toLowerCase();
    if (!term) return all;
    return all.filter(c =>
      c.name.toLowerCase().includes(term) ||
      c.code.toLowerCase().includes(term) ||
      c.instructor.toLowerCase().includes(term) ||
      c.category.toLowerCase().includes(term)
    );
  });

  protected readonly enrolledCount = computed(() => this.courses().length);

  constructor(
    protected readonly auth: AuthService,
    protected readonly data: DataService,
  ) {}

  onSearch(event: Event): void {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }

  getEnrollmentPercent(course: Course): number {
    return Math.round((course.enrolled / course.maxEnrolled) * 100);
  }
}
