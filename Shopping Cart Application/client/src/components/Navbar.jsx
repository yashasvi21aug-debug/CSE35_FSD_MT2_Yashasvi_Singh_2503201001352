function Navbar({ totalItems, activeView, onViewChange }) {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <button
          type="button"
          className="brand"
          onClick={() => onViewChange("products")}
          aria-label="Maison Market home"
        >
          <span className="brand-monogram" aria-hidden="true">
            <svg
              viewBox="0 0 32 32"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            >
              <rect x="4" y="4" width="24" height="24" rx="2" />
              <path d="M9.5 22V10.5L16 17.5L22.5 10.5V22" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="12" y1="24.5" x2="20" y2="24.5" stroke="#C5A572" strokeWidth="1.4" />
            </svg>
          </span>
          <span className="brand-wordmark">
            <span className="brand-title">Maison Market</span>
            <span className="brand-tagline">Fine Everyday Goods</span>
          </span>
        </button>

        <nav className="nav-links" aria-label="Main navigation">
          <button
            type="button"
            className={`nav-link ${activeView === "products" ? "active" : ""}`}
            onClick={() => onViewChange("products")}
          >
            Products
          </button>

          <button
            type="button"
            className={`cart-nav-btn ${activeView === "cart" ? "active" : ""}`}
            onClick={() => onViewChange("cart")}
            aria-label={`Open shopping bag with ${totalItems} items`}
          >
            <svg
              className="cart-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span className="cart-nav-label">Bag</span>
            <span className="cart-badge">{totalItems}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
