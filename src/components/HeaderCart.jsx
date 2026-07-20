import { memo, useEffect, useRef } from "react";
import { MyCartContext } from "../management/Context";

const HeaderCart = memo(() => {
  const { amount } = MyCartContext();
  const badgeRef = useRef(null);
  const prevAmount = useRef(amount);

  useEffect(() => {
    if (prevAmount.current !== amount && badgeRef.current) {
      badgeRef.current.classList.remove("badge-bounce");
      // Force reflow to restart animation
      void badgeRef.current.offsetWidth;
      badgeRef.current.classList.add("badge-bounce");
      prevAmount.current = amount;
    }
  }, [amount]);

  return (
    <button className="button" id="header-cart-btn" aria-label={`Shopping cart with ${amount} items`}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
      <span className="cart-label">Cart</span>
      <span className="badge" ref={badgeRef}>{amount}</span>
    </button>
  );
});

HeaderCart.displayName = "HeaderCart";

export default HeaderCart;
