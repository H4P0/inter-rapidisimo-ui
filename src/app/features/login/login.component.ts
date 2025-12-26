import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';
import { StudentService } from '../../core/services/student.service';
import { AlertService } from '../../core/services/alert.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  private studentService = inject(StudentService);
  private alertService = inject(AlertService);

  isLogin = signal(true);
  loading = signal(false);
  shakeError = signal(false);

  user = { fullName: '', email: '', password: '' };

  toggleMode() {
    this.isLogin.set(!this.isLogin());
    this.shakeError.set(false);
  }

  handleAuth() {
    this.shakeError.set(false);
    this.loading.set(true);
    this.alertService.loading(this.isLogin() ? 'Validando...' : 'Registrando...');

    if (this.isLogin()) {
      this.loginLogic();
    } else {
      this.registerLogic();
    }
  }

  private triggerError(msg: string) {
    this.loading.set(false);
    this.shakeError.set(true);
    this.alertService.error(msg);
    setTimeout(() => this.shakeError.set(false), 600);
  }

  private loginLogic() {
    this.authService.login({ email: this.user.email, password: this.user.password }).subscribe({
      next: (res) => {
        this.studentService.getStudentEnrollments(res.userId).subscribe((enrollments) => {
          this.alertService.close();
          this.alertService.success(`¡Bienvenido, ${res.fullName}!`);

          if (enrollments.length >= 3) {
            this.router.navigate(['/student-list']);
          } else {
            this.router.navigate(['/registration']);
          }
        });
      },
      error: () => this.triggerError('Credenciales inválidas'),
    });
  }

  private registerLogic() {
    this.authService.register(this.user).subscribe({
      next: () => {
        this.alertService.success('¡Registro exitoso!');
        this.isLogin.set(true);
        this.loginLogic();
      },
      error: (err) => {
        const msg = err.status === 409 ? 'El correo ya existe' : 'Error de servidor';
        this.triggerError(msg);
      },
    });
  }
}
