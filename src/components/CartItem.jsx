import { memo, useState } from "react";
import { MyCartContext } from "../management/Context";

const CartItem = memo(({ id, name, image_url, price, quantity }) => {
  const { removeItem, toggleQuantity, formatNumber } = MyCartContext();
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <article className="item" id={`cart-item-${id}`}>
      <div className="product_image">
        {!imgLoaded && !imgError && <div className="img-skeleton" />}
        {imgError ? (
          <div className="img-fallback" aria-label={`${name} image unavailable`}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
          </div>
        ) : (
          <img
            src={image_url}
            alt={name}
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgError(true)}
            style={{ opacity: imgLoaded ? 1 : 0 }}
          />
        )}
      </div>

      <div className="description">
        <span className="item-name">{name}</span>
        <span className="item-price">฿{formatNumber(price)}</span>
      </div>

      <div className="quantity" role="group" aria-label={`Quantity for ${name}`}>
        <button
          className="minus-btn"
          onClick={() => toggleQuantity(id, "minus")}
          aria-label={`Decrease quantity of ${name}`}
          id={`minus-${id}`}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </button>
        <span className="qty-value" aria-live="polite">{quantity}</span>
        <button
          className="plus-btn"
          onClick={() => toggleQuantity(id, "plus")}
          aria-label={`Increase quantity of ${name}`}
          id={`plus-${id}`}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </button>
      </div>

      <div className="total-price" aria-label={`Subtotal: ${formatNumber(quantity * price)} Baht`}>
        ฿{formatNumber(quantity * price)}
      </div>

      <div className="remove">
        <button
          className="remove-btn"
          onClick={() => removeItem(id)}
          aria-label={`Remove ${name} from cart`}
          id={`remove-${id}`}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            <line x1="10" y1="11" x2="10" y2="17" />
            <line x1="14" y1="11" x2="14" y2="17" />
          </svg>
        </button>
      </div>
    </article>
  );
});

CartItem.displayName = "CartItem";

export default CartItem;
