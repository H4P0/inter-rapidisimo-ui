import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root',
})
export class AlertService {
  private toastConfig = Swal.mixin({
    toast: true,
    position: 'top-end',
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
    didOpen: (toast) => {
      toast.addEventListener('mouseenter', Swal.stopTimer);
      toast.addEventListener('mouseleave', Swal.resumeTimer);
    },
  });

  success(message: string) {
    this.toastConfig.fire({
      icon: 'success',
      title: message,
      background: 'var(--bs-body-bg)',
      color: 'var(--bs-body-color)',
    });
  }

  error(message: string) {
    this.toastConfig.fire({
      icon: 'error',
      title: message,
      background: 'var(--bs-body-bg)',
      color: 'var(--bs-body-color)',
    });
  }

  loading(message: string) {
    Swal.fire({
      title: message,
      allowOutsideClick: false,
      showConfirmButton: false,
      width: '300px',
      background: 'var(--bs-body-bg)',
      color: 'var(--bs-body-color)',
      didOpen: () => {
        Swal.showLoading();
      },
    });
  }

  close() {
    Swal.close();
  }
}
