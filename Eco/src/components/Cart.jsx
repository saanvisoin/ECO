import React, { useState, useEffect } from "react";
import "../styles/shop.css"; // Reuse your shop/cart styles

export default function Cart() {
  const [cart, setCart] = useState([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  // Update localStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const changeQuantity = (index, delta) => {
    const updatedCart = [...cart];
    updatedCart[index].quantity += delta;
    if (updatedCart[index].quantity <= 0) {
      updatedCart.splice(index, 1);
    }
    setCart(updatedCart);
  };

  const removeItem = (index) => {
    const updatedCart = [...cart];
    updatedCart.splice(index, 1);
    setCart(updatedCart);
  };

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div>
      <header>
        <h1>Your Cart</h1>
        <i
          className="fas fa-home cart-icon"
          onClick={() => (window.location.href = "/shop")}
        ></i>
      </header>

      <div className="cart-container">
        {cart.length === 0 && <p style={{ textAlign: "center" }}>Cart is empty!</p>}

        {cart.map((item, index) => (
          <div key={index} className="cart-item">
            <img src={item.img} alt={item.name} />
            <div className="cart-info">
              <h3>{item.name}</h3>
              <p className="price">₹{item.price}</p>
              <div className="quantity">
                <button onClick={() => changeQuantity(index, -1)}>-</button>
                <span style={{ margin: "0 10px" }}>{item.quantity}</span>
                <button onClick={() => changeQuantity(index, 1)}>+</button>
              </div>
            </div>
            <button className="delete-btn" onClick={() => removeItem(index)}>
              Delete
            </button>
          </div>
        ))}
      </div>

      <div className="total" style={{ textAlign: "center", marginTop: "20px" }}>
        Total: ₹<span>{totalPrice}</span>
      </div>
    </div>
  );
}
