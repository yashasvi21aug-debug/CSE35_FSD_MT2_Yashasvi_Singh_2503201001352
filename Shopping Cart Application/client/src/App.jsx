import { useEffect, useState, useRef } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import "./App.css";

const API_BASE_URL = "http://localhost:5000";
const SKELETON_COUNT = 8;

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [summary, setSummary] = useState({ totalItems: 0, totalPrice: 0 });
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSearch, setActiveSearch] = useState("");
  const [activeView, setActiveView] = useState("products");
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const [addingProductId, setAddingProductId] = useState(null);
  const [cartBusy, setCartBusy] = useState(false);

  const toastTimerRef = useRef(null);
  const collectionRef = useRef(null);

  function showToast(message) {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast(message);
    toastTimerRef.current = setTimeout(() => {
      setToast("");
    }, 2600);
  }

  // Cleanup toast timer on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // Load all products from Express backend
  async function fetchProducts() {
    setLoadingProducts(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/products`);
      if (!response.ok) {
        throw new Error("Failed to load products from the server.");
      }
      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError(
        err.message || "Could not connect to the backend server on port 5000."
      );
    } finally {
      setLoadingProducts(false);
    }
  }

  // Search products via Express backend
  async function searchProducts(query) {
    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      setActiveSearch("");
      await fetchProducts();
      return;
    }

    setLoadingProducts(true);
    setError("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/products/search?q=${encodeURIComponent(trimmedQuery)}`
      );
      if (!response.ok) {
        throw new Error("Failed to search products.");
      }
      const data = await response.json();
      setProducts(data);
      setActiveSearch(trimmedQuery);
    } catch (err) {
      setError(err.message || "Error searching products.");
    } finally {
      setLoadingProducts(false);
    }
  }

  // Fetch cart items and cart summary from Express backend
  async function fetchCartAndSummary() {
    try {
      const [cartRes, summaryRes] = await Promise.all([
        fetch(`${API_BASE_URL}/cart`),
        fetch(`${API_BASE_URL}/cart/summary`),
      ]);

      if (!cartRes.ok || !summaryRes.ok) {
        throw new Error("Failed to load shopping cart.");
      }

      const [cartData, summaryData] = await Promise.all([
        cartRes.json(),
        summaryRes.json(),
      ]);

      setCart(cartData);
      setSummary(summaryData);
    } catch (err) {
      setError(err.message || "Could not load cart data.");
    }
  }

  // Initial load
  useEffect(() => {
    fetchProducts();
    fetchCartAndSummary();
  }, []);

  // Add product to cart
  async function handleAddToCart(productId) {
    setAddingProductId(productId);
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/cart`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id: productId, quantity: 1 }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to add product to cart.");
      }

      setCart(data.cart);
      await fetchCartAndSummary();
      showToast(`${data.item.title} added to bag`);
    } catch (err) {
      setError(err.message || "Unable to add item to cart.");
    } finally {
      setAddingProductId(null);
    }
  }

  // Update quantity of a cart item
  async function handleUpdateQuantity(productId, newQuantity) {
    setCartBusy(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/cart/${productId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ quantity: newQuantity }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to update quantity.");
      }

      setCart(data.cart);
      await fetchCartAndSummary();
      if (newQuantity <= 0) {
        showToast("Item removed from bag");
      }
    } catch (err) {
      setError(err.message || "Unable to update cart quantity.");
    } finally {
      setCartBusy(false);
    }
  }

  // Remove a single item from cart
  async function handleRemoveItem(productId) {
    setCartBusy(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/cart/${productId}`, {
        method: "DELETE",
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to remove item.");
      }

      setCart(data.cart);
      await fetchCartAndSummary();
      showToast("Item removed from bag");
    } catch (err) {
      setError(err.message || "Unable to remove item from cart.");
    } finally {
      setCartBusy(false);
    }
  }

  // Clear entire cart
  async function handleClearCart() {
    setCartBusy(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/cart`, {
        method: "DELETE",
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to clear cart.");
      }

      setCart(data.cart);
      await fetchCartAndSummary();
      showToast("Shopping bag cleared");
    } catch (err) {
      setError(err.message || "Unable to clear cart.");
    } finally {
      setCartBusy(false);
    }
  }

  function handleSearchSubmit(event) {
    event.preventDefault();
    setActiveView("products");
    searchProducts(searchQuery);
    collectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleClearSearch() {
    setSearchQuery("");
    setActiveSearch("");
    fetchProducts();
  }

  function handleExploreClick() {
    collectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="app">
      <Navbar
        totalItems={summary.totalItems}
        activeView={activeView}
        onViewChange={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <svg
            className="toast-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <span>{toast}</span>
        </div>
      )}

      {activeView === "products" ? (
        <>
          <section className="hero-section" aria-label="Featured introduction">
            <div className="hero-inner">
              <div className="hero-frame">
                <span className="hero-eyebrow">Maison Market &middot; Edit 2026</span>
                <h1 className="hero-title">Discover Your Next Essential</h1>
                <div className="hero-divider" aria-hidden="true" />
                <p className="hero-subtitle">
                  Thoughtfully curated beauty, technology, fragrances, and home
                  objects designed to elevate the everyday.
                </p>
                <div className="hero-actions">
                  <button
                    type="button"
                    className="btn hero-cta"
                    onClick={handleExploreClick}
                  >
                    <span>Explore Collection</span>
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
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <polyline points="19 12 12 19 5 12" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </section>

          <main className="main-content">
            {error && (
              <div className="error-banner" role="alert">
                <span>{error}</span>
                <button
                  type="button"
                  className="error-dismiss-btn"
                  onClick={() => setError("")}
                  aria-label="Dismiss error"
                >
                  &times;
                </button>
              </div>
            )}

            <div
              id="curated-collection"
              ref={collectionRef}
              className="collection-section"
            >
              <div className="collection-header">
                <span className="section-eyebrow">
                  {activeSearch ? "Search Results" : "Seasonal Selection"}
                </span>
                <h2>
                  {activeSearch
                    ? `Results for "${activeSearch}"`
                    : "Curated Collection"}
                </h2>
                {!loadingProducts && (
                  <p className="section-subtitle">
                    {products.length}{" "}
                    {products.length === 1 ? "piece" : "pieces"} available
                  </p>
                )}
              </div>

              <div className="search-container">
                <SearchBar
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  onSearchSubmit={handleSearchSubmit}
                  onClearSearch={handleClearSearch}
                />
                {activeSearch && (
                  <button
                    type="button"
                    className="text-reset-btn"
                    onClick={handleClearSearch}
                  >
                    Reset search and view all products
                  </button>
                )}
              </div>

              {loadingProducts ? (
                <div className="loading-wrapper" role="status">
                  <p className="loading-caption">
                    Curating your collection&hellip;
                  </p>
                  <div className="product-grid" aria-hidden="true">
                    {Array.from({ length: SKELETON_COUNT }).map((_, index) => (
                      <div key={index} className="skeleton-card">
                        <div className="skeleton-image shimmer" />
                        <div className="skeleton-body">
                          <div className="skeleton-line shimmer short" />
                          <div className="skeleton-line shimmer" />
                          <div className="skeleton-line shimmer price" />
                          <div className="skeleton-btn shimmer" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <ProductList
                  products={products}
                  cart={cart}
                  onAddToCart={handleAddToCart}
                  addingProductId={addingProductId}
                  activeSearch={activeSearch}
                  onClearSearch={handleClearSearch}
                />
              )}
            </div>
          </main>
        </>
      ) : (
        <main className="main-content cart-main">
          {error && (
            <div className="error-banner" role="alert">
              <span>{error}</span>
              <button
                type="button"
                className="error-dismiss-btn"
                onClick={() => setError("")}
                aria-label="Dismiss error"
              >
                &times;
              </button>
            </div>
          )}

          <Cart
            cart={cart}
            summary={summary}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
            onContinueShopping={() => {
              setActiveView("products");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            cartBusy={cartBusy}
          />
        </main>
      )}

      <footer className="footer">
        <div className="footer-inner">
          <span className="footer-brand">Maison Market</span>
          <span className="footer-divider" aria-hidden="true" />
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} &middot; Curated Everyday
            Essentials
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
