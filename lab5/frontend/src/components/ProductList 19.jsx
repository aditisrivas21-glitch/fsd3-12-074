import { useState, useEffect } from "react";
import Product from "./Product";

const ProductList19 = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const resp = await fetch("https://dummyjson.com/products");
        if (!resp.ok) {
          throw new Error("Products not able to fetch");
        }
        const data = await resp.json();
        setProducts(data.products);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-8 text-center text-gray-600">
        Loading products...
      </section>
    );
  }

  if (error) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-8 text-center text-red-600">
        Error: {error}
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-2xl font-bold tracking-tight text-gray-900">
        Total {products.length} {products.length === 1 ? "product" : "products"}{" "}
        found
      </h1>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {products.map((item) => (
          <Product key={item.id} {...item} />
        ))}
      </div>
    </section>
  );
};

export default ProductList19;
