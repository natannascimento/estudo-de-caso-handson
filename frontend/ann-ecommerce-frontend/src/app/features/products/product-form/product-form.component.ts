import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Product } from '../product.model';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './product-form.component.html'
})
export class ProductFormComponent implements OnChanges {
  @Input() product?: Product | null;
  @Input() submitLabel = 'Salvar';
  @Output() save = new EventEmitter<Product>();
  @Output() cancel = new EventEmitter<void>();
  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      category: [''],
      price: [0, Validators.min(0)],
      description: ['']
    });
  }

  ngOnChanges(_changes: SimpleChanges): void {
    if (this.product) {
      this.form.patchValue(this.product as any);
    }
  }

  onSubmit() {
    if (this.form.invalid) return;
    const payload: Product = { ...(this.product || {}), ...this.form.value } as Product;
    this.save.emit(payload);
  }
}
