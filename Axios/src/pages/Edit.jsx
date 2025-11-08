import { useEffect, useState } from "react";
import { useParams } from "react-router";
import axios from "../axios";

export default function Edit() {
  const { prodcutId } = useParams();
  const [error, setError] = useState("");
  const [product, setProduct] = useState({ name: "", price: "" });

  function handleChange(event) {
    const { id, value } = event.target;
    setProduct((prevProduct) => ({ ...prevProduct, [id]: value }));
  }

  //   async function addProduct(event) {
  //     event.preventDefault();
  //     try {
  //       await axios.post("/products", product);
  //       alert("Product added Successfully!!");
  //       setProduct({ name: "", price: "" });
  //     } catch (error) {
  //       setError(error.message);
  //       alert(error.message);
  //     }
  //   }

  useEffect(() => {
    getProductDetails();
  }, []);

  async function getProductDetails() {
    try {
      const response = await axios.get(`/products/${prodcutId}`);
      setProduct(response.data);
    } catch (error) {
      setError(error.message);
      alert(error.message);
    }
  }

  async function updateProduct(event) {
    event.preventDefault();
    try {
      await axios.put(`/products/${prodcutId}`, product);
      alert("Product updated successfully!");
    } catch (error) {
      setError(error.message);
      alert(error.message);
    }
  }

  return (
    <>
      <form onSubmit={updateProduct}>
        <h2>Edit Product</h2>
        <label>Id : {prodcutId}</label>
        <br />
        <br />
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
        <button type="submit">Save</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </>
  );
}
