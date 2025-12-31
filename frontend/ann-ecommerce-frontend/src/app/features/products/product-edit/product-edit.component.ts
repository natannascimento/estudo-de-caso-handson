import { Component } from '@angular/core';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../product.service';
import { Product } from '../product.model';
import { ProductFormComponent } from '../product-form/product-form.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-edit',
  standalone: true,
  imports: [CommonModule, ProductFormComponent, MatSnackBarModule, MatCardModule],
  templateUrl: './product-edit.component.html'
})
export class ProductEditComponent {
  product?: Product | null;
  loading = false;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private snackBar: MatSnackBar,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.snackBar.open('ID inválido', 'Fechar', { duration: 3000 });
      this.router.navigate(['/products']);
      return;
    }
    this.loading = true;
    this.productService.getProduct(id).subscribe({
      next: (p: Product) => { this.product = p; this.loading = false; },
      error: () => { this.loading = false; this.snackBar.open('Erro ao carregar produto', 'Fechar', { duration: 3000 }); }
    });
  }

  onSave(payload: Product) {
    if (!this.product) return;
    this.productService.updateProduct(this.product.id, payload).subscribe({
      next: () => {
        this.snackBar.open('Produto atualizado', 'Fechar', { duration: 2000 });
        this.router.navigate(['/products']);
      },
      error: () => this.snackBar.open('Erro ao atualizar produto', 'Fechar', { duration: 3000 })
    });
  }

  onCancel() {
    this.router.navigate(['/products']);
  }
}
