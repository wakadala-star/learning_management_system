import { Injectable, signal } from '@angular/core';
import { Course, Grade, FeeRecord, Quiz, QuizAttempt, Notification, Student, User, UserRole } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class DataService {
  private readonly _courses = signal<Course[]>([
    { id: '1', name: 'Advanced Web Development', code: 'CS301', description: 'Modern web development with Angular, React, and Node.js', instructor: 'Sarah Johnson', category: 'Web Development', credits: 4, enrolled: 35, maxEnrolled: 40, status: 'active', schedule: 'Mon/Wed 10:00-11:30' },
    { id: '2', name: 'Data Science Fundamentals', code: 'DS201', description: 'Introduction to data analysis, statistics, and machine learning', instructor: 'Michael Brown', category: 'Data Science', credits: 3, enrolled: 28, maxEnrolled: 30, status: 'active', schedule: 'Tue/Thu 14:00-15:30' },
    { id: '3', name: 'Mobile App Development', code: 'CS302', description: 'Build mobile apps with React Native and Flutter', instructor: 'Rachel Green', category: 'Mobile Development', credits: 4, enrolled: 22, maxEnrolled: 35, status: 'active', schedule: 'Mon/Wed 14:00-15:30' },
    { id: '4', name: 'Cloud Computing & DevOps', code: 'CS401', description: 'AWS, Docker, Kubernetes, and CI/CD pipelines', instructor: 'Sarah Johnson', category: 'Cloud & DevOps', credits: 3, enrolled: 18, maxEnrolled: 25, status: 'active', schedule: 'Tue/Thu 10:00-11:30' },
    { id: '5', name: 'Cybersecurity Essentials', code: 'SEC201', description: 'Network security, ethical hacking, and security best practices', instructor: 'Michael Brown', category: 'Cybersecurity', credits: 3, enrolled: 20, maxEnrolled: 30, status: 'active', schedule: 'Fri 09:00-12:00' },
    { id: '6', name: 'Artificial Intelligence', code: 'AI301', description: 'Machine learning, deep learning, and neural networks', instructor: 'Rachel Green', category: 'AI & Machine Learning', credits: 4, enrolled: 25, maxEnrolled: 30, status: 'active', schedule: 'Wed/Fri 14:00-15:30' },
  ]);

  private readonly _grades = signal<Grade[]>([
    { id: '1', studentId: '3', courseId: '1', assessmentType: 'quiz', assessmentName: 'Quiz 1: HTML & CSS Basics', score: 85, maxScore: 100, percentage: 85, letterGrade: 'B+', date: '2025-01-15', term: 'Fall 2025' },
    { id: '2', studentId: '3', courseId: '1', assessmentType: 'exam', assessmentName: 'Midterm Exam', score: 78, maxScore: 100, percentage: 78, letterGrade: 'C+', date: '2025-02-20', term: 'Fall 2025' },
    { id: '3', studentId: '3', courseId: '1', assessmentType: 'assignment', assessmentName: 'Project: Portfolio Website', score: 92, maxScore: 100, percentage: 92, letterGrade: 'A-', date: '2025-03-10', term: 'Fall 2025' },
    { id: '4', studentId: '3', courseId: '2', assessmentType: 'quiz', assessmentName: 'Quiz 1: Statistics Basics', score: 70, maxScore: 100, percentage: 70, letterGrade: 'C', date: '2025-01-18', term: 'Fall 2025' },
    { id: '5', studentId: '3', courseId: '2', assessmentType: 'exam', assessmentName: 'Midterm Exam', score: 82, maxScore: 100, percentage: 82, letterGrade: 'B', date: '2025-02-22', term: 'Fall 2025' },
    { id: '6', studentId: '4', courseId: '1', assessmentType: 'quiz', assessmentName: 'Quiz 1: HTML & CSS Basics', score: 90, maxScore: 100, percentage: 90, letterGrade: 'A-', date: '2025-01-15', term: 'Fall 2025' },
    { id: '7', studentId: '4', courseId: '1', assessmentType: 'exam', assessmentName: 'Midterm Exam', score: 88, maxScore: 100, percentage: 88, letterGrade: 'B+', date: '2025-02-20', term: 'Fall 2025' },
    { id: '8', studentId: '4', courseId: '3', assessmentType: 'quiz', assessmentName: 'Quiz 1: React Native Basics', score: 95, maxScore: 100, percentage: 95, letterGrade: 'A', date: '2025-01-20', term: 'Fall 2025' },
    { id: '9', studentId: '7', courseId: '2', assessmentType: 'quiz', assessmentName: 'Quiz 1: Statistics Basics', score: 65, maxScore: 100, percentage: 65, letterGrade: 'D+', date: '2025-01-18', term: 'Fall 2025' },
    { id: '10', studentId: '7', courseId: '5', assessmentType: 'exam', assessmentName: 'Midterm Exam', score: 75, maxScore: 100, percentage: 75, letterGrade: 'C+', date: '2025-02-25', term: 'Fall 2025' },
  ]);

  private readonly _fees = signal<FeeRecord[]>([
    { id: '1', studentId: '3', studentName: 'John Smith', description: 'Tuition Fee - Fall 2025', amount: 1850000, paid: 1850000, balance: 0, dueDate: '2025-09-01', status: 'paid', payments: [{ id: 'p1', amount: 1850000, date: '2025-08-25', method: 'Bank Transfer', reference: 'TXN-001' }] },
    { id: '2', studentId: '4', studentName: 'Emily Davis', description: 'Tuition Fee - Fall 2025', amount: 1850000, paid: 1110000, balance: 740000, dueDate: '2025-09-01', status: 'partial', payments: [{ id: 'p2', amount: 740000, date: '2025-08-20', method: 'MTN Mobile Money', reference: 'TXN-002' }, { id: 'p3', amount: 370000, date: '2025-10-01', method: 'Airtel Money', reference: 'TXN-003' }] },
    { id: '3', studentId: '7', studentName: 'David Lee', description: 'Tuition Fee - Fall 2025', amount: 1850000, paid: 0, balance: 1850000, dueDate: '2025-09-01', status: 'overdue', payments: [] },
    { id: '4', studentId: '3', studentName: 'John Smith', description: 'Lab Fee - Fall 2025', amount: 185000, paid: 185000, balance: 0, dueDate: '2025-09-15', status: 'paid', payments: [{ id: 'p4', amount: 185000, date: '2025-09-10', method: 'Cash', reference: 'TXN-004' }] },
    { id: '5', studentId: '4', studentName: 'Emily Davis', description: 'Lab Fee - Fall 2025', amount: 185000, paid: 0, balance: 185000, dueDate: '2025-09-15', status: 'unpaid', payments: [] },
    { id: '6', studentId: '7', studentName: 'David Lee', description: 'Lab Fee - Fall 2025', amount: 185000, paid: 0, balance: 185000, dueDate: '2025-09-15', status: 'overdue', payments: [] },
  ]);

  private readonly _quizzes = signal<Quiz[]>([
    { id: '1', title: 'Quiz: React Components', courseId: '1', courseName: 'Advanced Web Development', duration: 30, totalQuestions: 10, totalPoints: 100, status: 'completed', startDate: '2025-01-10', endDate: '2025-01-10' },
    { id: '2', title: 'Quiz: Python Basics', courseId: '2', courseName: 'Data Science Fundamentals', duration: 45, totalQuestions: 15, totalPoints: 150, status: 'completed', startDate: '2025-01-15', endDate: '2025-01-15' },
    { id: '3', title: 'Quiz: Flutter Widgets', courseId: '3', courseName: 'Mobile App Development', duration: 30, totalQuestions: 10, totalPoints: 100, status: 'active', startDate: '2025-11-01', endDate: '2025-11-30' },
    { id: '4', title: 'Final Exam: Web Development', courseId: '1', courseName: 'Advanced Web Development', duration: 120, totalQuestions: 50, totalPoints: 500, status: 'upcoming', startDate: '2025-12-15', endDate: '2025-12-15' },
    { id: '5', title: 'Quiz: Docker Commands', courseId: '4', courseName: 'Cloud Computing & DevOps', duration: 20, totalQuestions: 10, totalPoints: 50, status: 'upcoming', startDate: '2025-12-01', endDate: '2025-12-05' },
  ]);

  private readonly _quizAttempts = signal<QuizAttempt[]>([
    { id: '1', quizId: '1', studentId: '3', answers: [1, 0, 2, 1, 0, 1, 2, 0, 1, 2], score: 80, totalPoints: 100, percentage: 80, submittedAt: '2025-01-10T10:30:00', timeTaken: 25 },
    { id: '2', quizId: '2', studentId: '3', answers: [0, 1, 1, 2, 0, 1, 0, 2, 1, 0, 2, 1, 0, 1, 2], score: 120, totalPoints: 150, percentage: 80, submittedAt: '2025-01-15T14:45:00', timeTaken: 40 },
    { id: '3', quizId: '1', studentId: '4', answers: [1, 1, 2, 0, 0, 1, 2, 1, 1, 2], score: 90, totalPoints: 100, percentage: 90, submittedAt: '2025-01-10T11:00:00', timeTaken: 22 },
  ]);

  private readonly _notifications = signal<Notification[]>([
    { id: '1', title: 'New Course Available', message: 'Artificial Intelligence course is now open for enrollment.', type: 'info', date: '2025-11-20', read: false },
    { id: '2', title: 'Fee Reminder', message: 'Tuition fee for Fall 2025 is due in 7 days.', type: 'warning', date: '2025-11-18', read: false },
    { id: '3', title: 'Quiz Scheduled', message: 'Flutter Widgets quiz is now active. Complete before Nov 30.', type: 'success', date: '2025-11-01', read: true },
    { id: '4', title: 'Grade Published', message: 'Your midterm exam grades for Web Development are available.', type: 'info', date: '2025-10-25', read: true },
  ]);

  readonly courses = this._courses.asReadonly();
  readonly grades = this._grades.asReadonly();
  readonly fees = this._fees.asReadonly();
  readonly quizzes = this._quizzes.asReadonly();
  readonly quizAttempts = this._quizAttempts.asReadonly();
  readonly notifications = this._notifications.asReadonly();

  getStudentGrades(studentId: string): Grade[] {
    return this._grades().filter(g => g.studentId === studentId);
  }

  getStudentFees(studentId: string): FeeRecord[] {
    return this._fees().filter(f => f.studentId === studentId);
  }

  getStudentCourses(studentId: string): Course[] {
    return this._courses().filter(c => c.status === 'active');
  }

  getCourseGrades(courseId: string): Grade[] {
    return this._grades().filter(g => g.courseId === courseId);
  }

  getQuizAttempts(quizId: string): QuizAttempt[] {
    return this._quizAttempts().filter(a => a.quizId === quizId);
  }

  getTotalRevenue(): number {
    return this._fees().reduce((sum, f) => sum + f.paid, 0);
  }

  getTotalPending(): number {
    return this._fees().reduce((sum, f) => sum + f.balance, 0);
  }

  markNotificationRead(id: string): void {
    this._notifications.update(n => n.map(notif => notif.id === id ? { ...notif, read: true } : notif));
  }

  getUnreadCount(): number {
    return this._notifications().filter(n => !n.read).length;
  }

  addCourse(course: Omit<Course, 'id'>): Course {
    const newCourse: Course = { ...course, id: (this._courses().length + 1).toString() };
    this._courses.update(courses => [...courses, newCourse]);
    return newCourse;
  }

  addFeeRecord(record: Omit<FeeRecord, 'id'>): FeeRecord {
    const newRecord: FeeRecord = { ...record, id: (this._fees().length + 1).toString() };
    this._fees.update(fees => [...fees, newRecord]);
    return newRecord;
  }

  processPayment(feeId: string, amount: number, method: string): void {
    this._fees.update(fees => fees.map(f => {
      if (f.id !== feeId) return f;
      const newPaid = f.paid + amount;
      const newBalance = f.amount - newPaid;
      const newStatus = newBalance <= 0 ? 'paid' : newPaid > 0 ? 'partial' : f.status;
      const payment = { id: 'p' + Date.now(), amount, date: new Date().toISOString().split('T')[0], method, reference: 'MOB-' + Date.now() };
      return { ...f, paid: newPaid, balance: Math.max(0, newBalance), status: newStatus as FeeRecord['status'], payments: [...f.payments, payment] };
    }));
  }
}
