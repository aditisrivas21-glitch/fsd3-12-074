import React, { useState, useEffect } from "react";

const ProductList = () => {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    const resp = await fetch("https://dummyjson.com/products");
    const data = await resp.json();

    setProducts(data.products);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div>
      <h1>Total {products.length} products found</h1>

      {products.map((product) => {
        const { id, title, thumbnail, price, rating, description } = product;

        return (
          <div key={id}>
            <h2>{title}</h2>

            <img src={thumbnail} alt={title} width="150" />

            <p>Price: ${price}</p>
            <p>Rating: {rating}</p>
            <p>Description: {description}</p>
          </div>
        );
      })}
    </div>
  );
};

export default ProductList;
