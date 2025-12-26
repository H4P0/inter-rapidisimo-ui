import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private http = inject(HttpClient);
  private authService = inject(AuthService);

  private apiUrl = 'https://localhost:7164/api/students';

  getSubjects(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/subjects`);
  }

  registerSubjects(subjectIds: number[]): Observable<any> {
    const user = this.authService.currentUser();
    const studentId = user?.userId;

    if (!studentId) {
      throw new Error('No se encontró un ID de estudiante válido en la sesión.');
    }

    const payload = {
      studentId: studentId,
      subjectIds: subjectIds,
    };

    return this.http.post(`${this.apiUrl}/register-subjects`, payload);
  }

  getStudents(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getStudentEnrollments(studentId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/${studentId}/enrollments`);
  }
}
