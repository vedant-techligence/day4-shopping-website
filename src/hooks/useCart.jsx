import { useContext, useMemo } from "react";
import { CartContext } from "../context/CartContext";

export function useCart() {
  const { items, isOpen, dispatch } = useContext(CartContext);

  const total = useMemo(() => {
    return items.reduce((acc, item) => {
      return acc + item.price * item.quantity;
    }, 0);
  }, [items]);

  return {
    items,
    isOpen,
    total,
    dispatch,
  };
}