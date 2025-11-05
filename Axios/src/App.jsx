import { useState, useEffect } from "react";
import axios from "./axios";

import "./App.css";

function App() {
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
      {error !== "" && error}
      {products.map((product, index) => {
        return (
          <h3 key={index}>
            {product.title} - ${product.price}
          </h3>
        );
      })}
    </>
  );
}

export default App;
