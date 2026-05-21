import ProductCard from "./ProductCard";
import { useProducts } from "../hooks/useProducts";
import { useCart } from "../hooks/useCart";

import "./productList.css";

export default function ProductList() {
  const { products, loading, error } = useProducts();
  const { dispatch } = useCart();

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAddToCart={(p) => dispatch({ type: "ADD_ITEM", payload: p })} />
      ))}
    </div>
  );
}