import { Component } from '@angular/core';
import {
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { confirmResetPassword } from '@aws-amplify/auth';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';

@Component({
  selector: 'app-confirm-reset',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
  ],
  templateUrl: './confirm-reset.component.html',
})
export class ConfirmResetComponent {
  email = history.state?.email || '';

  form = new FormGroup({
    code: new FormControl('', [Validators.required, Validators.minLength(6)]),
    newPassword: new FormControl('', [
      Validators.required,
      Validators.minLength(8),
      Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/),
    ]),
  });

  constructor(private router: Router) {}

  async submit() {
    const code = this.form.value.code as string;
    const pwd = this.form.value.newPassword as string;

    try {
      await confirmResetPassword({
        username: this.email,
        confirmationCode: code,
        newPassword: pwd,
      });

      alert('Senha redefinida com sucesso!');
      this.router.navigate(['/login']);
    } catch (error) {
      console.error(error);
      alert('Erro ao confirmar código');
    }
  }
}
