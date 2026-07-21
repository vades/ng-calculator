import { Routes } from '@angular/router';

export const MODULES_ROUTES: Routes = [
  {
    path: '',
    loadChildren: () => import('./login/login.routes').then((m) => m.LOGIN_ROUTES),
  },
  {
    path: 'calculator',
    loadChildren: () => import('./calculator/calculator.routes').then((m) => m.CALCULATOR_ROUTES),
  },
];
