import { useState, useEffect } from "react";
import axios from "../axios";
import NavBar from "../components/NavBar";

function View() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getProducts();
  }, []);

  async function getProducts() {
    try {
      const response = await axios.get("/products");
      setProducts(response.data.products);
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <>
      <NavBar />
      <h2>View Products</h2>
      {error !== "" && error}
      {products.map((product, index) => {
        return (
          <p key={index}>
            {product.id}. {product.name} - ${product.price}
          </p>
        );
      })}
    </>
  );
}

export default View;
