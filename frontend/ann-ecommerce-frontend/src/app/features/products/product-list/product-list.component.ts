import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { ProductService } from '../product.service';
import { Product } from '../product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatDividerModule, MatButtonModule, MatIconModule, MatSnackBarModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css',
})
export class ProductListComponent {
  products: Product[] = [];

  constructor(private router: Router, private productService: ProductService, private snackBar: MatSnackBar) {}

  ngOnInit() {
    this.productService.getProducts().subscribe({
      next: (products) => (this.products = products),
      error: (err) => console.error('Erro carregando produtos', err),
    });
  }

  viewDetails(id: string) {
    this.router.navigate(['/products', id]);
  }

  editProduct(p: Product, event: Event) {
    event.stopPropagation();
    this.router.navigate(['/products/edit', p.id]);
  }

  deleteProduct(p: Product, event: Event) {
    event.stopPropagation();
    if (!confirm(`Tem certeza que deseja excluir "${p.name}"?`)) {
      return;
    }
    this.productService.deleteProduct(p.id).subscribe({
      next: () => {
        this.snackBar.open('Produto excluído com sucesso', 'Fechar', { duration: 2000 });
        this.loadProducts();
      },
      error: (err) => {
        console.error(err);
        this.snackBar.open('Erro ao excluir produto', 'Fechar', { duration: 3000 });
      }
    });
  }

  private loadProducts() {
    this.productService.getProducts().subscribe({
      next: (products) => (this.products = products),
      error: (err) => console.error('Erro carregando produtos', err),
    });
  }
}
