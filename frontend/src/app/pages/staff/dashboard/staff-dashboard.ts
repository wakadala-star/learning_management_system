import { Component, computed } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { DataService } from '../../../core/services/data.service';

@Component({
  selector: 'app-staff-dashboard',
  imports: [],
  templateUrl: './staff-dashboard.html',
  styleUrl: './staff-dashboard.css'
})
export class StaffDashboardComponent {
  protected readonly myCourses = computed(() => {
    const name = this.auth.user()?.name ?? '';
    return this.data.courses().filter(c => c.instructor === name);
  });

  protected readonly stats = computed(() => {
    const courses = this.myCourses();
    const totalStudents = courses.reduce((sum, c) => sum + c.enrolled, 0);
    const activeQuizzes = this.data.quizzes().filter(q =>
      courses.some(c => c.id === q.courseId) && q.status === 'active'
    ).length;

    const courseIds = courses.map(c => c.id);
    const grades = this.data.grades().filter(g => courseIds.includes(g.courseId));
    const avgScore = grades.length > 0
      ? Math.round(grades.reduce((sum, g) => sum + g.percentage, 0) / grades.length)
      : 0;

    return [
      { label: 'My Courses', value: courses.length.toString(), icon: 'courses', color: 'purple' },
      { label: 'Total Students', value: totalStudents.toString(), icon: 'students', color: 'blue' },
      { label: 'Active Quizzes', value: activeQuizzes.toString(), icon: 'quizzes', color: 'green' },
      { label: 'Avg Student Score', value: avgScore + '%', icon: 'score', color: 'yellow' },
    ];
  });

  protected readonly recentGrades = computed(() => {
    const courseIds = this.myCourses().map(c => c.id);
    const grades = this.data.grades().filter(g => courseIds.includes(g.courseId));
    const users = this.auth.getAllUsers();
    return grades.slice(-5).reverse().map(g => {
      const student = users.find(u => u.id === g.studentId);
      const course = this.data.courses().find(c => c.id === g.courseId);
      return { ...g, studentName: student?.name ?? 'Unknown', courseName: course?.name ?? '' };
    });
  });

  protected readonly upcomingQuizzes = computed(() => {
    const courseIds = this.myCourses().map(c => c.id);
    return this.data.quizzes().filter(q =>
      courseIds.includes(q.courseId) && (q.status === 'upcoming' || q.status === 'active')
    );
  });

  constructor(public auth: AuthService, public data: DataService) {}
}
