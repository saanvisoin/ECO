import React, { useState, useEffect } from "react";
import ProductCard from "./ProductCard";
import "../styles/shop.css";

export default function Shop() {
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([
    {
      name: "Three Stem Bamboo Plant",
      description: "Perfect for your home or office",
      price: 350,
      img: "https://naulokoseli.com/wp-content/uploads/2023/05/WhatsApp-Image-2023-05-08-at-16.23.48.jpg",
    },
    {
      name: "Money Plant",
      description: "Attracts Money",
      price: 150,
      img: "https://kyari.co/cdn/shop/files/Artboard_1_0c3b9224-c2a4-4896-b33a-864d289bde73.jpg?v=1748342330&width=480",
    },
    {
      name: "Peace Lily",
      description: "Brings peace",
      price: 500,
      img: "https://radhakrishnaagriculture.in/cdn/shop/files/peacelily.jpg?v=1709184309",
    },
    // Add more products here similarly...
  ]);

  // Load cart from localStorage on component mount
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  // Add product to cart
  const addToCart = (product) => {
    const existing = cart.find((item) => item.name === product.name);
    let updatedCart;
    if (existing) {
      updatedCart = cart.map((item) =>
        item.name === product.name
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      updatedCart = [...cart, { ...product, quantity: 1 }];
    }

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    alert(`${product.name} added to cart!`);
  };

  return (
    <div>
      <header>
        <h1>Eco Roots Shop</h1>
        <p>Buy Plants & Planting Essentials</p>
        <i
          className="fas fa-shopping-cart cart-icon"
          onClick={() => (window.location.href = "/cart")}
        ></i>
      </header>

      <section className="shop-container">
        {products.map((product, index) => (
          <ProductCard key={index} product={product} addToCart={addToCart} />
        ))}
      </section>
    </div>
  );
}
