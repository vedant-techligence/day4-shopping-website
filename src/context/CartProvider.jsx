import { useReducer } from "react";

import { cartReducer, initialState } from "./cartReducer";
import { CartContext } from "./CartContext";

export function CartContextProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  return (
    <CartContext.Provider value={{ ...state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}
