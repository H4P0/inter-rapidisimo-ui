import { Component, OnInit, signal, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { StudentService } from '../../core/services/student.service';
import { AuthService } from '../../core/services/auth.service';
import { AlertService } from '../../core/services/alert.service';
import { forkJoin } from 'rxjs';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './registration.component.html',
  styleUrl: './registration.component.scss',
})
export class RegistrationComponent implements OnInit {
  private studentService = inject(StudentService);
  private authService = inject(AuthService);
  private router = inject(Router);
  private alertService = inject(AlertService);

  subjects = signal<any[]>([]);
  enrolledIds = signal<number[]>([]);
  selectedIds = signal<number[]>([]);
  loading = signal(false);
  searchTerm = signal('');

  filteredSubjects = computed(() => {
    const term = this.searchTerm().toLowerCase();
    return this.subjects().filter(
      (s) => s.name.toLowerCase().includes(term) || s.professorName.toLowerCase().includes(term)
    );
  });

  totalSelected = computed(() => this.selectedIds().length);
  isOverLimit = computed(() => this.totalSelected() > 3);

  newSubjectsToInscribe = computed(() => {
    return this.subjects().filter(
      (s) => this.selectedIds().includes(s.id) && !this.enrolledIds().includes(s.id)
    );
  });

  hasChanges = computed(() => this.newSubjectsToInscribe().length > 0);

  selectedSubjectNames = computed(() => {
    return this.subjects()
      .filter((s) => this.selectedIds().includes(s.id))
      .map((s) => s.name.toLowerCase());
  });

  selectedProfessors = computed(() => {
    return this.subjects()
      .filter((s) => this.selectedIds().includes(s.id))
      .map((s) => s.professorName.toLowerCase());
  });

  ngOnInit() {
    this.loadInitialData();
  }

  private loadInitialData() {
    const user = this.authService.currentUser();
    if (!user) return;

    this.loading.set(true);
    forkJoin({
      all: this.studentService.getSubjects(),
      mine: this.studentService.getStudentEnrollments(user.userId),
    }).subscribe({
      next: ({ all, mine }) => {
        this.subjects.set(all);
        const ids = mine.map((e: any) => e.subjectId);
        this.enrolledIds.set(ids);
        this.selectedIds.set([...ids]);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.alertService.error('Error al cargar las materias.');
      },
    });
  }

  checkConflict(subject: any) {
    if (this.selectedIds().includes(subject.id)) return { conflict: false };

    const professorConflict = this.selectedProfessors().includes(
      subject.professorName.toLowerCase()
    );
    if (professorConflict) return { conflict: true, type: 'professor' };

    const subjectConflict = this.selectedSubjectNames().includes(subject.name.toLowerCase());
    if (subjectConflict) return { conflict: true, type: 'subject' };

    return { conflict: false };
  }

  toggleSubject(subjectId: number) {
    const subject = this.subjects().find((s) => s.id === subjectId);
    if (!subject || this.enrolledIds().includes(subjectId)) return;

    const current = this.selectedIds();
    const isSelected = current.includes(subjectId);

    if (isSelected) {
      this.selectedIds.set(current.filter((id) => id !== subjectId));
    } else {
      const check = this.checkConflict(subject);

      if (check.conflict) {
        const errorMsg =
          check.type === 'professor'
            ? `Ya tienes una materia con el profesor ${subject.professorName}`
            : `Ya has seleccionado la materia ${subject.name} con otro profesor`;
        this.alertService.error(errorMsg);
        return;
      }

      if (this.totalSelected() < 3) {
        this.selectedIds.set([...current, subjectId]);
      } else {
        this.alertService.error('Límite de 3 materias alcanzado');
      }
    }
  }

  onSubmit() {
    if (this.isOverLimit() || this.loading() || !this.hasChanges()) return;

    const newIds = this.newSubjectsToInscribe().map((s) => s.id);
    this.loading.set(true);
    this.alertService.loading('Procesando inscripción...');

    this.studentService.registerSubjects(newIds).subscribe({
      next: () => {
        this.alertService.success('¡Inscripción exitosa!');
        this.router.navigate(['/student-list']);
      },
      error: () => this.loading.set(false),
    });
  }
}
