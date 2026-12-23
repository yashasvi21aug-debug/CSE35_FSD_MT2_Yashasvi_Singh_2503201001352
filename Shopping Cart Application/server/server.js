const dns = require("dns");
const express = require("express");
const cors = require("cors");

// Prefer IPv4 first to avoid intermittent connection timeouts with external APIs
dns.setDefaultResultOrder("ipv4first");

const app = express();
const PORT = 5000;
const DUMMYJSON_BASE_URL = "https://dummyjson.com/products";

// Middleware
app.use(cors());
app.use(express.json());

// In-memory array to store cart items
let cart = [];

// Helper function to calculate cart summary
function calculateCartSummary() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return {
    totalItems,
    totalPrice: Number(totalPrice.toFixed(2)),
  };
}

// Health check route
app.get("/", (req, res) => {
  res.json({ message: "Shopping Cart API is running on port 5000" });
});

// 1. GET /products - Get all products from DummyJSON
app.get("/products", async (req, res) => {
  try {
    const response = await fetch(DUMMYJSON_BASE_URL);
    if (!response.ok) {
      return res
        .status(response.status)
        .json({ error: "Failed to fetch products from DummyJSON" });
    }

    const data = await response.json();
    res.json(data.products);
  } catch (error) {
    console.error("Error fetching products:", error.message);
    res.status(500).json({ error: "Unable to load products. Please try again." });
  }
});

// 2. GET /products/search?q=phone - Search products (must be before /products/:id)
app.get("/products/search", async (req, res) => {
  try {
    const query = (req.query.q || "").trim();

    if (!query) {
      const response = await fetch(DUMMYJSON_BASE_URL);
      if (!response.ok) {
        return res
          .status(response.status)
          .json({ error: "Failed to fetch products from DummyJSON" });
      }
      const data = await response.json();
      return res.json(data.products);
    }

    const response = await fetch(
      `${DUMMYJSON_BASE_URL}/search?q=${encodeURIComponent(query)}`
    );
    if (!response.ok) {
      return res
        .status(response.status)
        .json({ error: "Failed to search products from DummyJSON" });
    }

    const data = await response.json();
    res.json(data.products);
  } catch (error) {
    console.error("Error searching products:", error.message);
    res.status(500).json({ error: "Unable to search products. Please try again." });
  }
});

// 3. GET /products/:id - Get a single product by ID
app.get("/products/:id", async (req, res) => {
  try {
    const productId = Number(req.params.id);

    if (!Number.isInteger(productId) || productId <= 0) {
      return res.status(400).json({ error: "Invalid product ID" });
    }

    const response = await fetch(`${DUMMYJSON_BASE_URL}/${productId}`);
    if (response.status === 404) {
      return res.status(404).json({ error: "Product not found" });
    }
    if (!response.ok) {
      return res
        .status(response.status)
        .json({ error: "Failed to fetch product from DummyJSON" });
    }

    const product = await response.json();
    res.json(product);
  } catch (error) {
    console.error("Error fetching product by ID:", error.message);
    res.status(500).json({ error: "Unable to load product details." });
  }
});

// 4. GET /cart/summary - Calculate total items and total price
app.get("/cart/summary", (req, res) => {
  res.json(calculateCartSummary());
});

// 5. GET /cart - Get all items in the cart
app.get("/cart", (req, res) => {
  res.json(cart);
});

// 6. POST /cart - Add product to cart
app.post("/cart", async (req, res) => {
  try {
    const { id, quantity = 1 } = req.body;
    const productId = Number(id);
    const qtyToAdd = Number(quantity);

    if (!Number.isInteger(productId) || productId <= 0) {
      return res.status(400).json({ error: "A valid product id is required" });
    }

    if (!Number.isInteger(qtyToAdd) || qtyToAdd <= 0) {
      return res
        .status(400)
        .json({ error: "Quantity must be a positive integer" });
    }

    const existingItem = cart.find((item) => item.id === productId);

    if (existingItem) {
      existingItem.quantity += qtyToAdd;
      return res.status(200).json({
        message: "Product quantity updated in cart",
        item: existingItem,
        cart,
        summary: calculateCartSummary(),
      });
    }

    // Fetch authoritative product details from DummyJSON
    const response = await fetch(`${DUMMYJSON_BASE_URL}/${productId}`);
    if (response.status === 404) {
      return res.status(404).json({ error: "Product not found" });
    }
    if (!response.ok) {
      return res
        .status(response.status)
        .json({ error: "Failed to fetch product details" });
    }

    const product = await response.json();

    const newItem = {
      id: product.id,
      title: product.title,
      category: product.category,
      price: product.price,
      thumbnail: product.thumbnail,
      quantity: qtyToAdd,
    };

    cart.push(newItem);

    res.status(201).json({
      message: "Product added to cart",
      item: newItem,
      cart,
      summary: calculateCartSummary(),
    });
  } catch (error) {
    console.error("Error adding to cart:", error.message);
    res.status(500).json({ error: "Unable to add product to cart." });
  }
});

// 7. PUT /cart/:id - Update quantity of an item in the cart
app.put("/cart/:id", (req, res) => {
  const productId = Number(req.params.id);
  const newQuantity = Number(req.body.quantity);

  if (!Number.isInteger(productId) || productId <= 0) {
    return res.status(400).json({ error: "Invalid product ID" });
  }

  if (!Number.isInteger(newQuantity) || Number.isNaN(newQuantity)) {
    return res.status(400).json({ error: "Quantity must be an integer" });
  }

  const itemIndex = cart.findIndex((item) => item.id === productId);
  if (itemIndex === -1) {
    return res.status(404).json({ error: "Item not found in cart" });
  }

  // If quantity is 0 or less, remove the item from cart
  if (newQuantity <= 0) {
    cart.splice(itemIndex, 1);
    return res.json({
      message: "Item removed from cart",
      cart,
      summary: calculateCartSummary(),
    });
  }

  cart[itemIndex].quantity = newQuantity;

  res.json({
    message: "Cart item quantity updated",
    item: cart[itemIndex],
    cart,
    summary: calculateCartSummary(),
  });
});

// 8. DELETE /cart/:id - Remove an individual item from the cart
app.delete("/cart/:id", (req, res) => {
  const productId = Number(req.params.id);

  if (!Number.isInteger(productId) || productId <= 0) {
    return res.status(400).json({ error: "Invalid product ID" });
  }

  const itemIndex = cart.findIndex((item) => item.id === productId);
  if (itemIndex === -1) {
    return res.status(404).json({ error: "Item not found in cart" });
  }

  const removedItem = cart.splice(itemIndex, 1)[0];

  res.json({
    message: "Item removed from cart",
    removedItem,
    cart,
    summary: calculateCartSummary(),
  });
});

// 9. DELETE /cart - Clear entire cart
app.delete("/cart", (req, res) => {
  cart = [];
  res.json({
    message: "Cart cleared successfully",
    cart,
    summary: calculateCartSummary(),
  });
});

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({ error: "API endpoint not found" });
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
