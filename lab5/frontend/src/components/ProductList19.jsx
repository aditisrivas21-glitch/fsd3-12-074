import { use, Suspense } from "react";
import Product from "./Product";
import { ErrorBoundary } from "react-error-boundary";

const fetchProducts = async () => {
  const resp = await fetch("https://dummyjsn.com/products");
  if (!resp.ok) {
    throw new Error("products not able to fetch");
  }
  const data = await resp.json();
  return data.products;
};

const fetchPromise = fetchProducts();

const ProductList19 = () => {
  const products = use(fetchPromise);
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-2xl font-bold tracking-tight text-gray-900">
        Total {products.length} {products.length === 1 ? "product" : "products"}{" "}
        found from React19
      </h1>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((item) => (
          <Product key={item.id} {...item} />
        ))}
      </div>
    </section>
  );
};

const LoadProductList = () => {
  return (
    <ErrorBoundary fallback={<h3>Something went wrong</h3>}>
      <Suspense fallback={<h2>Loading Products...</h2>}>
        <ProductList19 />
      </Suspense>
    </ErrorBoundary>
  );
};
export default LoadProductList;
