import React, { useEffect, useState } from "react";
import CartPage from "./CartPage";

const HomePage = () => {
  const [foods, setFoods] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/foods/")
      .then(res => res.json())
      .then(data => setFoods(data))
      .catch(err => console.error(err));

    fetch("http://127.0.0.1:8000/api/restaurants/")
      .then(res => res.json())
      .then(data => setRestaurants(data))
      .catch(err => console.error(err));
  }, []);

  const addToCart = (item) => setCart([...cart, item]);

  return (
    <div className="container">
      <button onClick={() => setShowCart(!showCart)}>Cart ({cart.length})</button>
      {showCart && <CartPage cart={cart} setCart={setCart} />}

      <h2>Featured Foods</h2>
      <div className="food-list">
        {foods.length === 0 ? "No foods available" : foods.map(food => (
          <div key={food.id} className="food-card">
            <img src={`http://127.0.0.1:8000${food.image}`} alt={food.name} />
            <h3>{food.name}</h3>
            <p>${food.price}</p>
            <p>{food.description}</p>
            <button onClick={() => addToCart(food)}>Add to Cart</button>
          </div>
        ))}
      </div>

      <h2>Top Restaurants</h2>
      <div className="restaurant-list">
        {restaurants.length === 0 ? "No restaurants available" : restaurants.map(r => (
          <div key={r.id} className="restaurant-card">
            <img src={`http://127.0.0.1:8000${r.logo}`} alt={r.name} />
            <h4>{r.name}</h4>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
