import { Component, inject } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-toolbar',
  standalone: true,
  imports: [MatToolbarModule, MatButtonModule, RouterModule],
  template: `
    <mat-toolbar color="primary">
      <span style="flex: 1;">ANN Traders</span>

      <a mat-button routerLink="/products">Produtos</a>

      <a mat-button routerLink="/products/add">Adicionar Produto</a>

      <button mat-button (click)="logout()">Logout</button>
    </mat-toolbar>
  `,
})
export class ToolbarComponent {
  private auth = inject(AuthService);

  async logout() {
    await this.auth.logout();
  }
}
