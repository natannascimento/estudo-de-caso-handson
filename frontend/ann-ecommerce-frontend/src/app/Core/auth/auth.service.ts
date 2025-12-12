
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import {
  signIn,
  signOut,
  getCurrentUser,
  confirmSignIn,
  fetchAuthSession,
} from '@aws-amplify/auth';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  isAuthenticated$ = new BehaviorSubject<boolean>(false);

  constructor(private router: Router) {
    this.checkInitialSession();
  }

  async checkInitialSession() {
    try {
      await getCurrentUser();
      this.isAuthenticated$.next(true);
    } catch {
      this.isAuthenticated$.next(false);
    }
  }

  async cleanSession() {
    try {
      const user = await getCurrentUser();
      if (user) {
        await signOut();
      }
    } catch {
      // OK se não houver usuário autenticado
    }
  }

  async login(email: string, password: string) {
    await this.cleanSession();

    try {
      const result = await signIn({
        username: email,
        password: password,
      });

      if (
        result.nextStep?.signInStep ===
        'CONFIRM_SIGN_IN_WITH_NEW_PASSWORD_REQUIRED'
      ) {
        return { requiresNewPassword: true };
      }

      // usuário autenticado com sucesso
      this.isAuthenticated$.next(true);

      return { success: true };
    } catch (error: any) {
      console.error('AMPLIFY LOGIN ERROR:', error);

      if (error?.response?.status === 400) {
        return { passwordResetRequired: true };
      }

      if (error.name === 'PasswordResetRequiredException') {
        return { passwordResetRequired: true };
      }

      if (error.name === 'NotAuthorizedException') {
        throw new Error('Credenciais inválidas.');
      }

      throw error;
    }
  }

  async completeNewPassword(newPassword: string) {
    return await confirmSignIn({
      challengeResponse: newPassword,
    });
  }

  async logout() {
    await signOut();
    this.isAuthenticated$.next(false);
    this.router.navigate(['/login']);
  }

  async getUser() {
    try {
      return await getCurrentUser();
    } catch {
      return null;
    }
  }

  async getJwtToken() {
    const session = await fetchAuthSession();
    return session.tokens?.idToken?.toString() ?? null;
  }
}
