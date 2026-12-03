
import { Component, inject } from '@angular/core';
import { CartService } from '../cart';

@Component({
  selector: 'app-products',
  standalone: true,
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class ProductsComponent {
  cartService = inject(CartService);
}
