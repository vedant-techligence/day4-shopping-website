import { useNavigate } from "react-router-dom";

import { useCart } from "../hooks/useCart";
import CartItemCard from "./CartItemCard";

import "./cartDrawer.css";

export default function CartDrawer() {
  const navigate = useNavigate();
  const { items, total, dispatch } = useCart();

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
  }  

  return (
    <div className="cart-drawer">
      <div className="cart-header">
        <h2>Your Cart</h2>
        <button className="close-drawer-button" onClick={() => dispatch({ type: "TOGGLE_CART" })}>
          ✕
        </button>
      </div>

      {items.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty.</p>
          <button className="continue-shopping-button" onClick={() => navigate("/")}>
            Continue Shopping
          </button>
        </div>
      ) : (
        <div>
          {items.map((item) => (
            <CartItemCard key={item.id} item={item} />
          ))}
        </div>
      )}

      <h3>Total: ${total.toFixed(2)}</h3>
      <button className="checkout-button" disabled={items.length === 0} onClick={() => navigate("/checkout")}>
        Checkout
      </button>

      <button className="clear-cart-button" onClick={clearCart} disabled={items.length === 0}>
        Clear Cart
      </button>
    </div>
  );
}