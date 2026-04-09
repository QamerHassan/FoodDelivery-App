import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Checkout.css";

const Checkout = () => {
  const { cart, clearCart } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = () => {
    alert("Checkout successful!");
    clearCart();
  };

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>
      {cart.length === 0 ? <p>Your cart is empty</p> : (
        <div>
          {cart.map(item => (
            <div key={item.id} className="checkout-item">
              <p>{item.name} - ${item.price}</p>
            </div>
          ))}
          <h3>Total: ${total.toFixed(2)}</h3>
          <button onClick={handleCheckout}>Place Order</button>
        </div>
      )}
    </div>
  );
};

export default Checkout;
