import React, { useEffect, useState } from "react";
import AddFood from "../components/AddFood";
import API from "../api/axios";
import "./Dashboard.css";

const Dashboard = () => {
  const [orders, setOrders] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [restaurantName, setRestaurantName] = useState("");
  const [restaurantAddress, setRestaurantAddress] = useState("");
  const [restaurantImage, setRestaurantImage] = useState("");

  useEffect(() => {
    fetchOrders();
    fetchRestaurants();
  }, []);

  const fetchOrders = () => {
    API.get("orders/").then((res) => setOrders(res.data));
  };

  const fetchRestaurants = () => {
    API.get("restaurants/").then((res) => setRestaurants(res.data));
  };

  const handleAddRestaurant = (e) => {
    e.preventDefault();
    API.post("restaurants/", {
      name: restaurantName,
      address: restaurantAddress,
      image: restaurantImage,
    })
      .then(() => {
        alert("Restaurant added!");
        setRestaurantName("");
        setRestaurantAddress("");
        setRestaurantImage("");
        fetchRestaurants();
      })
      .catch(() => alert("Error adding restaurant"));
  };

  const handleDeleteRestaurant = (id) => {
    API.delete(`restaurants/${id}/`)
      .then(() => fetchRestaurants())
      .catch(() => alert("Error deleting restaurant"));
  };

  return (
    <div className="dashboard">
      <h1>Admin Dashboard</h1>

      {/* Add Food */}
      <section>
        <h2>Add New Food</h2>
        <AddFood />
      </section>

      {/* Orders */}
      <section>
        <h2>All Orders</h2>
        {orders.length === 0 ? (
          <p>No orders yet.</p>
        ) : (
          orders.map((order) => (
            <div key={order.id} style={{ borderBottom: "1px solid #ddd", padding: "10px" }}>
              <p><strong>Order ID:</strong> {order.id}</p>
              <p><strong>User:</strong> {order.user.username}</p>
              <p>
                <strong>Foods:</strong>{" "}
                {order.foods.map((f) => f.name).join(", ")}
              </p>
              <p><strong>Total:</strong> ${order.total_price}</p>
            </div>
          ))
        )}
      </section>

      {/* Restaurants */}
      <section>
        <h2>Manage Restaurants</h2>
        <form onSubmit={handleAddRestaurant}>
          <input
            placeholder="Name"
            value={restaurantName}
            onChange={(e) => setRestaurantName(e.target.value)}
            required
          />
          <input
            placeholder="Address"
            value={restaurantAddress}
            onChange={(e) => setRestaurantAddress(e.target.value)}
          />
          <input
            placeholder="Image URL"
            value={restaurantImage}
            onChange={(e) => setRestaurantImage(e.target.value)}
          />
          <button type="submit">Add Restaurant</button>
        </form>

        <div style={{ marginTop: "20px" }}>
          {restaurants.map((r) => (
            <div key={r.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #ddd", padding: "5px 0" }}>
              <span>{r.name}</span>
              <button onClick={() => handleDeleteRestaurant(r.id)} style={{ backgroundColor: "#ff4757", color: "#fff", border: "none", borderRadius: "5px", padding: "5px 10px" }}>Delete</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
