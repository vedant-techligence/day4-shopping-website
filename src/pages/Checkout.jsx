import { useNavigate } from "react-router-dom";

import { useCart } from "../hooks/useCart";
import CartItemCard from "../components/CartItemCard";

import "./checkout.css";

export default function Checkout() {
  const navigate = useNavigate();
  const { items, total } = useCart();

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>
      {items.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty. Please add some products before checking out.</p>
          <button className="continue-shopping-button" onClick={() => navigate("/")}>
            Continue Shopping
          </button>
        </div>

      ) : (
        <div>
          <h2>Order Summary</h2>
          <div className="order-summary">
            {items.map((item) => (
              <CartItemCard key={item.id} item={item} />
            ))}
          </div>
          <h3>Total: ${total.toFixed(2)}</h3>
        </div>
      )}

      {items.length > 0 && (
        <button className="buy-now-button">Buy Now</button>
      )}

      {items.length > 0 && (
        <button className="continue-shopping-button" onClick={() => navigate("/")}>
          Continue Shopping
        </button>
)}
    </div>
  );
}