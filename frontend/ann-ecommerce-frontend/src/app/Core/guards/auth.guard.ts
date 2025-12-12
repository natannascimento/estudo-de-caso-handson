
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { getCurrentUser } from '@aws-amplify/auth';
import { AuthService } from '../auth/auth.service';
import { firstValueFrom } from 'rxjs';

export const AuthGuard: CanActivateFn = async () => {
  const router = inject(Router);
  const auth = inject(AuthService);

  try {
    await getCurrentUser();
    return true;
  } catch {
    // não autenticado → tenta o fallback
  }

  const isAuth = await firstValueFrom(auth.isAuthenticated$);

  if (isAuth) {
    return true;
  }

  router.navigate(['/login']);
  return false;
};
