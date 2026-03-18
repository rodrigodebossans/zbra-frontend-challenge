import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/password-registration/password-registration-form/password-registration-form.component').then(
        m => m.PasswordRegistrationFormComponent,
      ),
  },
];
