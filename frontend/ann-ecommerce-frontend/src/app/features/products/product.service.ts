
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Product } from './product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private http = inject(HttpClient);
  private api = environment.apiBaseUrl || ''; // temporário até API real

  getProducts() {
    return this.http.get<Product[]>(`${this.api}/products`);
  }

  getProduct(id: string) {
    return this.http.get<Product>(`${this.api}/products/${id}`);
  }

  createProduct(data: Partial<Product>) {
    return this.http.post<Product>(`${this.api}/products`, data);
  }

  updateProduct(id: string, data: Partial<Product>) {
    return this.http.put<Product>(`${this.api}/products/${id}`, data);
  }

  deleteProduct(id: string) {
    return this.http.delete(`${this.api}/products/${id}`);
  }
}
