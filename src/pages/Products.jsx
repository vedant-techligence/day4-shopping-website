import ProductList from "../components/ProductList";
import CartDrawer from "../components/CartDrawer";
import { useCart } from "../hooks/useCart";
import "./products.css";

export default function Products() {
  const { isOpen } = useCart();

  return (
    <div className="products-page">
      <h1>Products</h1>
      <ProductList />
      {isOpen && <CartDrawer />}
    </div>
  );
}