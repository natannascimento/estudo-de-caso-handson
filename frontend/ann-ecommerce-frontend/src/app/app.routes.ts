import { Routes } from '@angular/router';
import { LoginPageComponent } from './features/login/login-page/login-page.component';
import { ProductListComponent } from './features/products/product-list/product-list.component';
import { ProductDetailsComponent } from './features/products/product-details/product-details.component';
import { ResetPasswordComponent } from './features/login/reset-password/reset-password.component';
import { ForgotPasswordComponent } from './features/login/forgot-password/forgot-password.component';
import { ConfirmResetComponent } from './features/login/confirm-reset/confirm-reset.component';

import { AddProductComponent } from './features/products/add-product/add-product.component';
import { ProductEditComponent } from './features/products/product-edit/product-edit.component';
import { AuthGuard } from './Core/guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginPageComponent },
  { path: 'forgot-password', component: ForgotPasswordComponent },
  { path: 'confirm-reset', component: ConfirmResetComponent },
  { path: 'reset-password', component: ResetPasswordComponent },

  {
    path: 'products/add',
    component: AddProductComponent,
    canActivate: [AuthGuard],
  },
  {
    path: 'products/edit/:id',
    component: ProductEditComponent,
    canActivate: [AuthGuard],
  },
  {
    path: 'products/:id',
    component: ProductDetailsComponent,
    canActivate: [AuthGuard],
  },
  {
    path: 'products',
    component: ProductListComponent,
    canActivate: [AuthGuard],
  },

  { path: '', redirectTo: 'login', pathMatch: 'full' },
];
