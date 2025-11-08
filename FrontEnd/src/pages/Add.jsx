import NavBar from "../components/NavBar";
import { useState } from "react";
import axios from "../axios";

export default function Add() {
  const [error, setError] = useState("");
  const [product, setProduct] = useState({ name: "", price: "" });

  function handleChange(event) {
    const { id, value } = event.target;
    setProduct((prevProduct) => ({ ...prevProduct, [id]: value }));
  }

  async function addProduct(event) {
    event.preventDefault();
    try {
      await axios.post("/products", product);
      alert("Product added Successfully!!");
      setProduct({ name: "", price: "" });
    } catch (error) {
      setError(error.message);
      alert(error.message);
    }
  }

  return (
    <>
      <NavBar />
      <form onSubmit={addProduct}>
        <h2>Add Products</h2>
        <label htmlFor="name">Name</label>
        <br />
        <input
          type="text"
          id="name"
          onChange={handleChange}
          value={product.name}
        />
        <br />
        <br />
        <label htmlFor="price">Price</label>
        <br />
        <input
          type="number"
          id="price"
          onChange={handleChange}
          value={product.price}
        />
        <br />
        <br />
        <button type="submit">Add</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </>
  );
}
