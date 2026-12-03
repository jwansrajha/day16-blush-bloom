
import { Component, inject } from '@angular/core';
import { CartService } from '../cart';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class HeaderComponent {
  cartService = inject(CartService);
}
