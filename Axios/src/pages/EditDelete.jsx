import { useEffect, useState } from "react";
import NavBar from "../components/NavBar";
import axios from "../axios";

export default function EditDelete() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getProducts();
  }, [products]);

  async function getProducts() {
    try {
      const response = await axios.get("/products");
      setProducts(response.data.products);
    } catch (error) {
      setError(error.message);
    }
  }

  async function deleteProduct(id) {
    try {
      await axios.delete(`/products/${id}`);
      alert(`product ${id} deleted`);
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <>
      <NavBar />
      <h2>Edit/Delete Products</h2>
      {error !== "" && error}
      {products.map((product, index) => {
        return (
          <p
            key={index}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            {product.id}. {product.name} - ${product.price}
            <button
              onClick={() => deleteProduct(product.id)}
              style={{ backgroundColor: "red", color: "black" }}
            >
              Delete
            </button>
          </p>
        );
      })}
    </>
  );
}
