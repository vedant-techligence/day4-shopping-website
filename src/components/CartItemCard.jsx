import { useCart } from "../hooks/useCart";

import "./cartItemCard.css";

export default function CartItemCard({ item }) {
  const { dispatch } = useCart();

  const increaseQuantity = () => {
    dispatch({ type: "UPDATE_QUANTITY", payload: { id: item.id, quantity: item.quantity + 1 } });
  };

  const decreaseQuantity = () => {
    if (item.quantity > 1) {
      dispatch({ type: "UPDATE_QUANTITY", payload: { id: item.id, quantity: item.quantity - 1 } });
    } else {
      dispatch({ type: "REMOVE_ITEM", payload: { id: item.id } });
    }
  };

  return (
    <div className="cart-item-card">
      <img src={item.image} alt={item.title} className="cart-item-image" />
      <div className="cart-item-details">
        <h3>{item.title}</h3>
        <p>Price: ${item.price}</p>
        <p>Quantity: {item.quantity}</p>

        <div className="quantity-controls">
          <button className="decrease-button" onClick={decreaseQuantity}>-</button>
          <button className="increase-button" onClick={increaseQuantity}>+</button>
        </div>
      </div>
    </div>
  );
}
