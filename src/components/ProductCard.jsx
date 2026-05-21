// product = {id, title, price, description, image}

import React from "react";
import "./productCard.css";

function ProductCard({ product, onAddToCart }) {
  const addToCart = () => {
    onAddToCart(product);
  };

  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} className="product-image" />
      <h3 className="product-title">{product.title}</h3>
      <p className="product-description">{product.description}</p>
      <p className="product-price">${product.price}</p>

      <button className="add-to-cart-button" onClick={addToCart}>
        Add to Cart
      </button>
    </div>
  );
}

export default React.memo(ProductCard);