import React, { useEffect, useState } from "react";
import API from "../api/axios";
import "./Restaurants.css";

const Restaurants = () => {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    API.get("restaurants/").then((res) => setRestaurants(res.data));
  }, []);

  return (
    <div className="restaurants-container">
      {restaurants.map((r) => (
        <div className="restaurant-card" key={r.id}>
          {r.image && <img src={r.image} alt={r.name} />}
          <h3>{r.name}</h3>
          <p>{r.address}</p>
        </div>
      ))}
    </div>
  );
};

export default Restaurants;
