import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AlertService } from '../services/alert.service';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const apiInterceptor: HttpInterceptorFn = (req, next) => {
  const alertService = inject(AlertService);
  const router = inject(Router);
  const authService = inject(AuthService);

  const token = authService.currentUser()?.token;

  const authReq = token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorMessage = 'Ha ocurrido un error inesperado';

      switch (error.status) {
        case 401:
          errorMessage = 'Tu sesión ha expirado. Por favor, ingresa de nuevo.';
          authService.logout();
          router.navigate(['/login']);
          break;

        case 400:
          errorMessage = extractErrorMessage(error);
          break;

        case 403:
          errorMessage = 'No tienes permisos para realizar esta acción.';
          break;

        case 404:
          errorMessage = 'El recurso solicitado no existe.';
          break;

        case 500:
        case 503:
          errorMessage = 'El servidor está experimentando problemas. Intenta más tarde.';
          break;
      }

      alertService.close();
      alertService.error(errorMessage);

      return throwError(() => error);
    })
  );
};

function extractErrorMessage(error: HttpErrorResponse): string {
  if (error.error?.message) return error.error.message;
  if (typeof error.error === 'string') return error.error;

  if (error.error?.errors) {
    const errorList = Object.values(error.error.errors).flat();
    return errorList[0] as string;
  }

  return 'Solicitud inválida';
}
