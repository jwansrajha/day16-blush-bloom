
import { Component } from '@angular/core';
import { HeaderComponent } from './header/header';
import { ProductsComponent } from './products/products';
import { CartComponent } from './cart/cart';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    ProductsComponent,
    CartComponent
  ],
  template: `
    <div class="container">
      <app-header></app-header>
      <app-products></app-products>
      <app-cart></app-cart>
    </div>
  `
})
export class App {}
