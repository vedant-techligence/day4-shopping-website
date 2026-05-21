import { Link } from "react-router-dom";
import "./navbar.css";
import { useCart } from "../hooks/useCart";

export default function Navbar() {
  const { items, dispatch } = useCart();

  return (
    <nav className="navbar">
      <h2>Shop</h2>

      <div className="nav-links">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/checkout" className="nav-link">Checkout</Link>

        <button className="cart-toggle-button" onClick={() => dispatch({ type: "TOGGLE_CART" })}>
          Cart ({items.reduce((sum, item) => sum + item.quantity, 0)})
        </button>
      </div>
    </nav>
  );
}