import ProductCard from "./ProductCard";

function ProductList({
  products,
  cart,
  onAddToCart,
  addingProductId,
  activeSearch,
  onClearSearch,
}) {
  if (products.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
            <line x1="8" y1="11" x2="14" y2="11" />
          </svg>
        </div>
        <h3>No Pieces Found</h3>
        <p>
          {activeSearch
            ? `We couldn't find any items matching "${activeSearch}".`
            : "Our collection is currently being updated."}
        </p>
        {activeSearch && (
          <button
            type="button"
            className="btn btn-outline"
            onClick={onClearSearch}
          >
            View Full Collection
          </button>
        )}
      </div>
    );
  }

  return (
    <section aria-label="Curated product collection">
      <div className="product-grid">
        {products.map((product) => {
          const cartItem = cart.find((item) => item.id === product.id);
          return (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              isAdding={addingProductId === product.id}
              quantityInCart={cartItem ? cartItem.quantity : 0}
            />
          );
        })}
      </div>
    </section>
  );
}

export default ProductList;
