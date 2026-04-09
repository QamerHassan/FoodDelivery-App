import React, { useState } from "react";
import API from "../api/axios";

const AddFood = () => {
  const [food, setFood] = useState({ name: "", description: "", price: "", image: "" });

  const handleChange = (e) => setFood({ ...food, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    API.post("foods/", food)
      .then(() => alert("Food added!"))
      .catch((err) => alert("Error: " + err));
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" onChange={handleChange} required />
      <input name="description" placeholder="Description" onChange={handleChange} />
      <input name="price" placeholder="Price" type="number" onChange={handleChange} required />
      <input name="image" placeholder="Image URL" onChange={handleChange} />
      <button type="submit">Add Food</button>
    </form>
  );
};

export default AddFood;
