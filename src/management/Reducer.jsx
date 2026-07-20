const Reducer = (state, action) => {
  switch (action.type) {
    case "REMOVE_ITEM":
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.payload),
      };

    case "PLUS":
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.payload
            ? { ...item, quantity: Math.min(item.quantity + 1, 10) }
            : item
        ),
      };

    case "MINUS":
      return {
        ...state,
        cart: state.cart
          .map((item) =>
            item.id === action.payload
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
          .filter((item) => item.quantity > 0),
      };

    case "RECALCULATE": {
      const total = state.cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
      const amount = state.cart.reduce(
        (sum, item) => sum + item.quantity,
        0
      );
      return { ...state, total, amount };
    }

    default:
      return state;
  }
};

export default Reducer;
