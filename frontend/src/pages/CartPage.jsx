import React, { useState, useEffect } from "react";

const CartPage = ({ cart, setCart }) => {
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const sum = cart.reduce((acc, item) => acc + item.price, 0);
    setTotal(sum.toFixed(2));
  }, [cart]);

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const clearCart = () => setCart([]);

  if (cart.length === 0) return <p>Your cart is empty.</p>;

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>
      {cart.map((item, idx) => (
        <div key={idx} className="cart-item">
          <span>{item.name} - ${item.price}</span>
          <button onClick={() => removeFromCart(idx)}>Remove</button>
        </div>
      ))}
      <div className="cart-total">Total: ${total}</div>
      <button className="cart-clear-btn" onClick={clearCart}>Clear Cart</button>
    </div>
  );
};

export default CartPage;
