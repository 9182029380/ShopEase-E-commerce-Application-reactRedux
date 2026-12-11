# ShopEase — React + Redux Toolkit E-commerce Demo

A simple responsive e-commerce frontend using React, Redux Toolkit, React Router, and the public DummyJSON products API.

## Features
- Fetches product data asynchronously with `createAsyncThunk`
- Product listing with search and category filters
- Add products to cart
- Increase/decrease quantity and remove items
- Cart count and subtotal calculated from Redux state
- Cart is saved in browser `localStorage`
- Responsive layout and demo checkout

## Requirements
- Node.js 18 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## API
`GET https://dummyjson.com/products?limit=30`

No API key is required. Internet access is needed to load products and product images.

## Redux structure
```text
src/
  app/store.js
  features/
    products/productsSlice.js
    cart/cartSlice.js
  components/
    Header.jsx
    ProductCard.jsx
  pages/
    ProductsPage.jsx
    CartPage.jsx
  App.jsx
  main.jsx
  styles.css
```

## Main Redux actions
- `fetchProducts()` — async API request
- `addToCart(product)`
- `increaseQuantity(productId)`
- `decreaseQuantity(productId)`
- `removeFromCart(productId)`
- `clearCart()`

This is a learning/demo project. Checkout is simulated and does not process payments.
