function ProductCard({ product, onAddToCart, isAdding, quantityInCart }) {
  const formattedCategory = product.category
    ? product.category.replace(/-/g, " ")
    : "Essential";

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="product-image"
          loading="lazy"
        />
        <span className="product-category">{formattedCategory}</span>
        {quantityInCart > 0 && (
          <span className="product-in-bag-badge">In Bag &middot; {quantityInCart}</span>
        )}
      </div>

      <div className="product-body">
        <h3 className="product-title" title={product.title}>
          {product.title}
        </h3>

        <div className="product-footer">
          <div className="product-price-row">
            <p className="product-price">${Number(product.price).toFixed(2)}</p>
            {quantityInCart > 0 && (
              <span className="product-qty-note">{quantityInCart} selected</span>
            )}
          </div>

          <button
            type="button"
            className="btn btn-primary add-to-cart-btn"
            onClick={() => onAddToCart(product.id)}
            disabled={isAdding}
          >
            {isAdding ? (
              <span>Adding&hellip;</span>
            ) : (
              <>
                <svg
                  className="btn-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                <span>{quantityInCart > 0 ? "Add Another" : "Add to Cart"}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
