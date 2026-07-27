import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { AuthService } from '@core/services';

/**
 * Guard: Check if a user is logged in.
 * If not, triggers a full logout and state reset.
 */
export const isAuthenticatedGuard: CanActivateFn = () => {
  const authService = inject(AuthService);

  if (authService.currentUser()) {
    return true;
  }

  // Trigger state cleanup and redirect to /login
  authService.logout();
  return false;
};

/**
 * Guard: Check if the logged-in user has the 'admin' role.
 * If not, triggers a full logout to ensure no unauthorized access.
 */
export const isAuthorizedGuard: CanActivateFn = () => {
  const authService = inject(AuthService);

  const user = authService.currentUser();

  if (user?.role === 'admin') {
    return true;
  }

  alert('Unauthorized: You do not have the required admin role to access this area.');

  // Reset state and kick user back to login
  authService.logout();
  return false;
};
