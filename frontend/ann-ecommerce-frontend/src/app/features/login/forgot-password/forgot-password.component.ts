
import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { resetPassword } from '@aws-amplify/auth';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './forgot-password.component.html'
})
export class ForgotPasswordComponent {
  form = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email])
  });

  constructor(private router: Router) {}

  async submit() {
    if (!this.form.valid) {
      this.form.markAllAsTouched();
      return;
    }

    const email = this.form.value.email as string;

    try {
      await resetPassword({ username: email });

      this.router.navigate(['/confirm-reset'], {
        state: { email }
      });

    } catch (error) {
      console.error(error);
      alert('Erro ao solicitar reset de senha.');
    }
  }
}
