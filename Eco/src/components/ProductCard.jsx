import React from "react";

export default function ProductCard({ product, addToCart }) {
  return (
    <div className="product">
      <img src={product.img} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <div className="price">₹{product.price}</div>
      <button className="add-to-cart" onClick={() => addToCart(product)}>
        <i className="fas fa-cart-plus"></i> Add to Cart
      </button>
    </div>
  );
}
