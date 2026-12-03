# Blush & Bloom — Day 16

Angular learning project for Services and Dependency Injection. Products, header and cart components share a root-provided CartService using inject(). Signals track cart contents; computed signals derive item count and total.

## Run locally

Use a Node.js version compatible with Angular 22.

```bash
npm install
npm start
```

Open http://localhost:4203.

## Try it

Add products to the cart, remove items, and check that the header count and total update. Cart state is in memory; no backend is required.
