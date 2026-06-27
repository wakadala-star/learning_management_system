import { Component, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { DataService } from '../../../core/services/data.service';

@Component({
  selector: 'app-student-dashboard',
  imports: [RouterLink],
  templateUrl: './student-dashboard.html',
  styleUrl: './student-dashboard.css'
})
export class StudentDashboard {
  protected readonly stats = computed(() => [
    { label: 'Enrolled Courses', value: '5', icon: 'courses', color: 'blue' },
    { label: 'Average Grade', value: '85%', icon: 'grade', color: 'green' },
    { label: 'Pending Fees', value: '$1,200', icon: 'fees', color: 'yellow' },
    { label: 'Quizzes Taken', value: '12', icon: 'quizzes', color: 'purple' },
  ]);

  protected readonly upcomingQuizzes = computed(() => [
    { title: 'Mid-term Exam', course: 'Advanced Mathematics', date: '2026-07-01', duration: '2 hours' },
    { title: 'Physics Lab Quiz', course: 'Physics 101', date: '2026-07-03', duration: '45 minutes' },
    { title: 'Programming Test', course: 'Computer Science', date: '2026-07-05', duration: '1.5 hours' },
  ]);

  protected readonly recentGrades = computed(() => [
    { course: 'Advanced Mathematics', assignment: 'Homework 5', grade: '92/100', score: 92 },
    { course: 'Physics 101', assignment: 'Lab Report 3', grade: '88/100', score: 88 },
    { course: 'Computer Science', assignment: 'Project 2', grade: '95/100', score: 95 },
    { course: 'Chemistry', assignment: 'Quiz 4', grade: '78/100', score: 78 },
  ]);

  constructor(public auth: AuthService, public data: DataService) {}
}
