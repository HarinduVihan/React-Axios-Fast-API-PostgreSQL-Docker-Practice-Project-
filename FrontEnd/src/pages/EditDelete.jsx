import { useEffect, useState } from "react";
import NavBar from "../components/NavBar";
import axios from "../axios";
import { useNavigate } from "react-router";

export default function EditDelete() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  const navigate = useNavigate();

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

  function handleNavigate(prodcutId) {
    navigate(`/edit/${prodcutId}`);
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
            <div
              style={{
                display: "flex",
                gap: "20px",
                alignItems: "center",
              }}
            >
              <button onClick={() => handleNavigate(product.id)}>Edit</button>
              <button
                onClick={() => deleteProduct(product.id)}
                style={{ backgroundColor: "red", color: "black" }}
              >
                Delete
              </button>
            </div>
          </p>
        );
      })}
    </>
  );
}
