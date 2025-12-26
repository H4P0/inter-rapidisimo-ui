import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentService } from '../../core/services/student.service';
import { SignalRService } from '../../core/services/signalr.service';
import { AuthService } from '../../core/services/auth.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss'],
})
export class StudentListComponent implements OnInit {
  private studentService = inject(StudentService);
  private signalRService = inject(SignalRService);
  private authService = inject(AuthService);

  private allStudents = signal<any[]>([]);
  searchTerm = signal<string>('');
  loading = signal<boolean>(true);

  filteredStudents = computed(() => {
    const me = this.authService.currentUser();
    const search = this.searchTerm().toLowerCase();
    const list = this.allStudents();

    if (!me) return [];

    const myData = list.find((s) => s.id === me.userId);
    if (!myData) return [];
    const mySubjectNames = myData.subjectNames || [];

    return list
      .filter((student) => student.id !== me.userId)
      .map((student) => {
        const commonSubjects = student.subjectNames.filter((name: string) =>
          mySubjectNames.includes(name)
        );
        return { ...student, subjectNames: commonSubjects };
      })
      .filter(
        (student) =>
          student.subjectNames.length > 0 && student.fullName.toLowerCase().includes(search)
      );
  });

  constructor() {
    this.signalRService.enrollmentUpdate$
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.loadData());
  }

  ngOnInit() {
    this.signalRService.startConnection();
    this.loadData();
  }

  loadData() {
    this.loading.set(true);
    this.studentService.getStudents().subscribe({
      next: (data) => {
        this.allStudents.set(data);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }
}
