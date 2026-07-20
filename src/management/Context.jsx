import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from "react";
import CartData from "../data/CartData";
import Reducer from "./Reducer";

const initState = {
  cart: CartData,
  total: 0,
  amount: 0,
};

const CartContext = createContext();

export const MyCartContext = () => {
  return useContext(CartContext);
};

const formatNumber = (num) => {
  return num.toLocaleString("en-US");
};

const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(Reducer, initState);

  useEffect(() => {
    dispatch({ type: "RECALCULATE" });
  }, [state.cart]);

  const removeItem = useCallback((id) => {
    dispatch({ type: "REMOVE_ITEM", payload: id });
  }, []);

  const toggleQuantity = useCallback((id, operator) => {
    dispatch({ type: operator === "plus" ? "PLUS" : "MINUS", payload: id });
  }, []);

  const contextValue = useMemo(
    () => ({ ...state, removeItem, toggleQuantity, formatNumber }),
    [state, removeItem, toggleQuantity]
  );

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
};

export { CartContext, CartProvider };
