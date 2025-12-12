import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {
  FormControl,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../../Core/auth/auth.service';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
  ],
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css'],
})
export class ResetPasswordComponent {
  email = history.state?.email || '';
  form = new FormGroup({
    newPassword: new FormControl('', [
      Validators.required,
      Validators.minLength(6),
    ]),
  });

  constructor(private router: Router, private auth: AuthService) {}

  async submit() {
    if (!this.form.valid) {
      this.form.markAllAsTouched();
      return;
    }

    const newPassword = this.form.value.newPassword as string;

    try {
      await this.auth.completeNewPassword(newPassword);
      alert('Senha atualizada com sucesso! Faça login novamente.');
      this.router.navigate(['/login']);
    } catch (err) {
      console.error(err);
      alert('Falha ao redefinir senha.');
    }
  }
}
