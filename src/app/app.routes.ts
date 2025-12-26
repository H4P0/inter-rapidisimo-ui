import { Routes } from '@angular/router';
import { LoginComponent } from './features/login/login.component';
import { RegistrationComponent } from './features/registration/registration.component';
import { authGuard } from './core/guards/auth.guard';
import { StudentListComponent } from './features/student-list/student-list.component';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {
    path: 'registration',
    component: RegistrationComponent,
    canActivate: [authGuard],
  },
  {
    path: 'student-list',
    component: StudentListComponent,
    canActivate: [authGuard],
  },
  { path: '**', redirectTo: '/login' },
];
