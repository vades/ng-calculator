import { Routes } from '@angular/router';

export const CALCULATOR_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./calculator').then((m) => m.Calculator),
  },
];
