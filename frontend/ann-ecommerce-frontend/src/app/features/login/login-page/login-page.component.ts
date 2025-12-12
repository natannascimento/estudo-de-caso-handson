import { AuthService } from '../../../Core/auth/auth.service';
import { Component } from '@angular/core';
import { Router,RouterModule } from '@angular/router';
import {
  FormControl,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    RouterModule
  ],
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.css'],
})
export class LoginPageComponent {
  form = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', Validators.required),
  });

  constructor(private router: Router, private auth: AuthService) {}

  async login() {
    if (!this.form.valid) {
      this.form.markAllAsTouched();
      return;
    }

    const { email, password } = this.form.value;

    try {
      const { requiresNewPassword, passwordResetRequired } =
        await this.auth.login(email!, password!);

      if (requiresNewPassword) {
        this.router.navigate(['/reset-password'], { state: { email } });
        return;
      }

      if (passwordResetRequired) {
        this.router.navigate(['/forgot-password'], { state: { email } });
        return;
      }

      this.router.navigate(['/products']);

    } catch (err) {
      alert('Falha ao fazer login.');
      console.error(err);
    }
  }
}
