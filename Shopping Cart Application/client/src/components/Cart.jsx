function Cart({
  cart,
  summary,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onContinueShopping,
  cartBusy,
}) {
  if (cart.length === 0) {
    return (
      <section className="cart-section" aria-label="Shopping bag">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">Maison Market</span>
            <h2>Shopping Bag</h2>
            <p className="section-subtitle">
              Your curated selection will appear here
            </p>
          </div>
        </div>

        <div className="empty-state">
          <div className="empty-icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </div>
          <h3>Your Shopping Bag is Empty</h3>
          <p>
            Explore our collection to discover thoughtfully selected everyday
            essentials.
          </p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={onContinueShopping}
          >
            Explore Collection
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="cart-section" aria-label="Shopping bag">
      <div className="section-header">
        <div>
          <span className="section-eyebrow">Maison Market</span>
          <h2>Shopping Bag</h2>
          <p className="section-subtitle">
            {summary.totalItems}{" "}
            {summary.totalItems === 1 ? "essential" : "essentials"} reserved in
            your bag
          </p>
        </div>

        <button
          type="button"
          className="btn btn-danger-outline"
          onClick={onClearCart}
          disabled={cartBusy}
        >
          <svg
            className="btn-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6" />
            <path d="M14 11v6" />
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
          </svg>
          Clear Cart
        </button>
      </div>

      <div className="cart-layout">
        <div className="cart-items-list">
          {cart.map((item) => (
            <article key={item.id} className="cart-item">
              <div className="cart-item-image-wrap">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="cart-item-image"
                />
              </div>

              <div className="cart-item-info">
                <span className="cart-item-category">
                  {item.category ? item.category.replace(/-/g, " ") : "Essential"}
                </span>
                <h3 className="cart-item-title">{item.title}</h3>
                <p className="cart-item-unit-price">
                  ${Number(item.price).toFixed(2)} each
                </p>
              </div>

              <div className="cart-item-controls">
                <div
                  className="qty-control"
                  aria-label={`Quantity for ${item.title}`}
                >
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                    disabled={cartBusy}
                    aria-label={`Decrease quantity of ${item.title}`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <line x1="6" y1="12" x2="18" y2="12" />
                    </svg>
                  </button>
                  <span className="qty-value">{item.quantity}</span>
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                    disabled={cartBusy}
                    aria-label={`Increase quantity of ${item.title}`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <line x1="12" y1="6" x2="12" y2="18" />
                      <line x1="6" y1="12" x2="18" y2="12" />
                    </svg>
                  </button>
                </div>

                <p className="cart-item-subtotal">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>

                <button
                  type="button"
                  className="remove-item-btn"
                  onClick={() => onRemoveItem(item.id)}
                  disabled={cartBusy}
                  aria-label={`Remove ${item.title} from bag`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.65"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                  <span>Remove</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        <aside className="cart-summary-card" aria-label="Order summary">
          <div className="summary-header">
            <span className="section-eyebrow">Summary</span>
            <h3>Order Overview</h3>
          </div>

          <div className="summary-row">
            <span>Total Items</span>
            <strong>{summary.totalItems}</strong>
          </div>

          <div className="summary-row">
            <span>Subtotal</span>
            <strong>${Number(summary.totalPrice).toFixed(2)}</strong>
          </div>

          <div className="summary-row">
            <span>Delivery</span>
            <span className="shipping-free">Complimentary</span>
          </div>

          <div className="summary-divider" />

          <div className="summary-row summary-total">
            <span>Total</span>
            <strong>${Number(summary.totalPrice).toFixed(2)}</strong>
          </div>

          <p className="summary-note">
            All prices include taxes. Express packaging included with every
            order.
          </p>

          <button
            type="button"
            className="btn btn-primary summary-continue-btn"
            onClick={onContinueShopping}
          >
            Continue Shopping
          </button>
        </aside>
      </div>
    </section>
  );
}

export default Cart;
