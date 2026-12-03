
import { Injectable, signal, computed } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {

  products: Product[] = [
    { id: 1, name: 'Pink Lip Gloss', price: 12, image: '💄' },
    { id: 2, name: 'Rose Blush', price: 18, image: '🌸' },
    { id: 3, name: 'Face Serum', price: 25, image: '🧴' },
    { id: 4, name: 'Perfume', price: 35, image: '🎀' }
  ];

  cart = signal<Product[]>([]);

  count = computed(() => this.cart().length);

  total = computed(() =>
    this.cart().reduce((sum, product) => sum + product.price, 0)
  );

  addToCart(product: Product) {
    this.cart.update(items => [...items, product]);
  }

  removeFromCart(index: number) {
    this.cart.update(items =>
      items.filter((_, i) => i !== index)
    );
  }
}
