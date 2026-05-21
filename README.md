# 🛒 Shopping Cart — Day 4 Assignment

A product listing and shopping cart app built with React, using Context + useReducer for state management. No external state libraries.

## Features

- Browse products fetched from [Fake Store API](https://fakestoreapi.com/products)
- Add / remove items from cart
- Update item quantity (+ / −)
- Cart drawer/sidebar with running total
- Checkout summary page
- `React.memo` on product cards to prevent unnecessary re-renders

## Tech Stack

- React 18
- React Router v6
- Context API + useReducer
- Custom hooks: `useCart`, `useProducts`

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── ProductList.jsx
│   ├── ProductCard.jsx
│   ├── CartDrawer.jsx
│   └── CartItemCard.jsx
├── context/
│   ├── CartContext.jsx
│   ├── CartProvider.jsx
│   └── cartReducer.jsx
├── hooks/
│   ├── useCart.jsx
│   └── useProducts.jsx
├── pages/
│   ├── Products.jsx
│   └── Checkout.jsx
├── App.jsx
└── main.jsx
```

## Getting Started

```bash
npm install
npm run dev
```

## Cart Actions

| Action | Description |
|---|---|
| `ADD_ITEM` | Adds item or increments quantity if already in cart |
| `REMOVE_ITEM` | Removes item from cart |
| `UPDATE_QUANTITY` | Sets item quantity directly |
| `CLEAR_CART` | Empties the cart |
| `TOGGLE_CART` | Opens / closes the cart drawer |