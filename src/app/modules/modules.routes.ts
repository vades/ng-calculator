import { Routes } from '@angular/router';
import { isAuthenticatedGuard, isAuthorizedGuard } from '@common/guards';

export const MODULES_ROUTES: Routes = [
  {
    path: 'login',
    loadChildren: () => import('./login/login.routes').then((m) => m.LOGIN_ROUTES),
  },
  {
    path: 'calculator',
    canActivate: [isAuthenticatedGuard, isAuthorizedGuard],
    loadChildren: () => import('./calculator/calculator.routes').then((m) => m.CALCULATOR_ROUTES),
  },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
];
