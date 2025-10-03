import React, { useEffect, useState } from "react";
import API from "../api/axios";

const FoodList = ({ addToCart }) => {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    API.get("foods/").then((res) => setFoods(res.data));
  }, []);

  return (
    <div>
      <h2>Available Foods</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {foods.map((food) => (
          <div key={food.id} style={{ border: "1px solid #ccc", padding: "10px" }}>
            <img src={food.image} alt={food.name} width="100" />
            <h3>{food.name}</h3>
            <p>{food.description}</p>
            <p>${food.price}</p>
            <button onClick={() => addToCart(food)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FoodList;
