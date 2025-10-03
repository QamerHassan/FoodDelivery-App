// src/components/FloatingCart.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./FloatingCart.css";

function FloatingCart({ cartItems }) {
  const navigate = useNavigate();

  // calculate total quantity
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div
      className="floating-cart"
      onClick={() => navigate("/cart")}
    >
      🛒
      {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
    </div>
  );
}

export default FloatingCart;
