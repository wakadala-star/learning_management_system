import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';
import { DataService } from '../../../core/services/data.service';

@Component({
  selector: 'app-staff-courses',
  imports: [FormsModule, DecimalPipe],
  templateUrl: './staff-courses.html',
  styleUrl: './staff-courses.css'
})
export class StaffCoursesComponent {
  protected readonly searchQuery = signal('');
  protected readonly showCreateModal = signal(false);
  protected readonly isSubmitting = signal(false);
  protected readonly successMessage = signal('');
  protected readonly uploadedFiles = signal<{ name: string; type: string; size: string }[]>([]);

  protected readonly newCourse = signal({
    name: '',
    code: '',
    description: '',
    category: '',
    credits: 3,
    maxEnrolled: 30,
    schedule: '',
  });

  protected readonly myCourses = computed(() => {
    const name = this.auth.user()?.name ?? '';
    const query = this.searchQuery().toLowerCase();
    return this.data.courses()
      .filter(c => c.instructor === name)
      .filter(c =>
        !query ||
        c.name.toLowerCase().includes(query) ||
        c.code.toLowerCase().includes(query) ||
        c.description.toLowerCase().includes(query)
      );
  });

  protected onSearch(event: Event): void {
    this.searchQuery.set((event.target as HTMLInputElement).value);
  }

  updateNewCourse(field: string, value: string | number): void {
    this.newCourse.update(c => ({ ...c, [field]: value }));
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files) return;
    const newFiles = Array.from(input.files).map(f => ({
      name: f.name,
      type: f.type,
      size: this.formatFileSize(f.size),
    }));
    this.uploadedFiles.update(files => [...files, ...newFiles]);
  }

  removeFile(index: number): void {
    this.uploadedFiles.update(files => files.filter((_, i) => i !== index));
  }

  formatFileSize(bytes: number): string {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1048576).toFixed(1) + ' MB';
  }

  getFileIcon(type: string): string {
    if (type.includes('video')) return 'video';
    if (type.includes('audio')) return 'audio';
    if (type.includes('pdf')) return 'pdf';
    if (type.includes('word') || type.includes('document')) return 'doc';
    if (type.includes('sheet') || type.includes('excel')) return 'sheet';
    return 'file';
  }

  closeCreateModal(): void {
    this.showCreateModal.set(false);
    this.newCourse.set({ name: '', code: '', description: '', category: '', credits: 3, maxEnrolled: 30, schedule: '' });
    this.uploadedFiles.set([]);
    this.isSubmitting.set(false);
  }

  submitNewCourse(): void {
    const course = this.newCourse();
    if (!course.name || !course.code) return;
    this.isSubmitting.set(true);
    setTimeout(() => {
      this.data.addCourse({
        ...course,
        instructor: this.auth.user()?.name ?? '',
        enrolled: 0,
        status: 'active',
      });
      this.isSubmitting.set(false);
      this.closeCreateModal();
      this.successMessage.set('Course created successfully!');
      setTimeout(() => this.successMessage.set(''), 3000);
    }, 500);
  }

  constructor(public auth: AuthService, public data: DataService) {}
}
