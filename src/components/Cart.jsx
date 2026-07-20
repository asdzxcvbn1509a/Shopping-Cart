import { memo } from "react";
import CartItem from "./CartItem";
import { MyCartContext } from "../management/Context";

const Cart = memo(() => {
  const { cart, total, formatNumber } = MyCartContext();

  if (cart.length === 0) {
    return (
      <main className="shopping-cart shopping-cart--empty" id="shopping-cart">
        <div className="empty-state">
          <div className="empty-icon">
            <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
          </div>
          <h2 className="empty-title">Your cart is empty</h2>
          <p className="empty-subtitle">Looks like you haven't added anything yet.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="shopping-cart" id="shopping-cart">
      <div className="title">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
        <span>Shopping Cart</span>
        <span className="item-count">{cart.length} {cart.length === 1 ? "item" : "items"}</span>
      </div>
      <div className="cart-items">
        {cart.map((data) => (
          <CartItem {...data} key={data.id} />
        ))}
      </div>
      <div className="footer">
        <span className="footer-label">Total</span>
        <span className="footer-total">฿{formatNumber(total)}</span>
      </div>
    </main>
  );
});

Cart.displayName = "Cart";

export default Cart;
