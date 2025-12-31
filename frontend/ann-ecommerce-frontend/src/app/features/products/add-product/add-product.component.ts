import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { ProductService } from '../product.service';
import { ProductFormComponent } from '../product-form/product-form.component';
import { Product } from '../product.model';

@Component({
  selector: 'app-add-product',
  standalone: true,
  imports: [CommonModule, RouterModule, MatCardModule, ProductFormComponent, MatSnackBarModule, MatButtonModule],
  template: `
  <mat-card style="max-width: 600px; margin: 24px auto; padding: 24px;">
    <h2>Novo Produto</h2>

    <app-product-form submitLabel="Salvar" (save)="onSave($event)" (cancel)="onCancel()"></app-product-form>

  </mat-card>
  `,
  styleUrls: ['./add-product.component.css'],
})
export class AddProductComponent {
  constructor(private router: Router, private productService: ProductService, private snackBar: MatSnackBar) {}

  onSave(payload: Product) {
    this.productService.createProduct(payload).subscribe({
      next: () => {
        this.snackBar.open('Produto criado com sucesso!', 'Fechar', { duration: 2500 });
        this.router.navigate(['/products']);
      },
      error: (err) => {
        console.error(err);
        this.snackBar.open('Erro ao criar produto', 'Fechar', { duration: 3000 });
      }
    });
  }

  onCancel() {
    this.router.navigate(['/products']);
  }
}
