# Maison Market — Full Stack Shopping Cart

A responsive full-stack shopping cart application built with **React (Vite)** and **Node.js (Express)**. Designed with a clean, minimalist luxury aesthetic, **Maison Market** fetches product data strictly through the Express backend from [DummyJSON](https://dummyjson.com/products) and manages cart operations using RESTful APIs and an in-memory store.

---

## Features

- **Curated Product Catalog** — Displays product images, titles, categories, and prices in a responsive grid.
- **Product Search** — Search products dynamically through the Express backend (`GET /products/search?q=...`) with quick reset.
- **Shopping Bag Management**
  - Add products to cart (`POST /cart`).
  - View live item count badge in the sticky navigation bar.
  - Increase or decrease item quantities (`PUT /cart/:id`).
  - Remove individual items (`DELETE /cart/:id`).
  - Clear the entire cart (`DELETE /cart`).
  - Live order summary calculating total items and total price (`GET /cart/summary`).
- **Luxury Minimalist UI** — Warm ivory (`#F8F6F1`), charcoal black (`#1C1C1C`), and champagne gold (`#C5A572`) theme with `Cormorant Garamond` serif headings and `DM Sans` body typography using plain CSS.
- **States & Feedback** — Skeleton loading states, empty cart and empty search states, error banners, and toast notifications.
- **Responsive Design** — Optimized across desktop (4 columns), tablet (2–3 columns), and mobile (1–2 columns) screens.

---

## Screenshots

| Hero Section | Curated Collection & Search |
| :---: | :---: |
| ![Hero Section](screenshot/1.png) | ![Curated Collection](screenshot/2.png) |

| Product Added to Bag | Shopping Bag & Summary |
| :---: | :---: |
| ![Product Added](screenshot/3.png) | ![Shopping Bag](screenshot/5.png) |

| Empty Shopping Bag |
| :---: |
| ![Empty Shopping Bag](screenshot/6.png) |

---

## Technology Stack

- **Frontend:** React 18, Vite 6, HTML5, Plain CSS3, Fetch API
- **Backend:** Node.js, Express 4, CORS
- **Data Source:** [DummyJSON Products API](https://dummyjson.com/products) (fetched server-side by Express)

---

## Folder Structure

```text
maison-market-shopping-cart/
├── client/                     # React + Vite frontend
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx
│       ├── App.jsx             # State management & API integration
│       ├── App.css             # Responsive luxury theme styles
│       ├── index.css           # CSS variables & typography
│       └── components/
│           ├── Navbar.jsx      # Brand header & live bag icon
│           ├── SearchBar.jsx   # Product search form
│           ├── ProductList.jsx # Responsive product grid
│           ├── ProductCard.jsx # Individual product card
│           └── Cart.jsx        # Shopping bag & order summary
├── server/                     # Node.js + Express backend
│   ├── package.json
│   ├── package-lock.json
│   └── server.js               # Express API & DummyJSON proxy
├── screenshot/                 # Application screenshots
├── .gitignore
└── README.md
```

---

## API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/products` | Fetch all products from DummyJSON |
| `GET` | `/products/:id` | Fetch a single product by ID |
| `GET` | `/products/search?q=phone` | Search products by keyword |
| `POST` | `/cart` | Add a product to the cart (`{ "id": 1, "quantity": 1 }`) |
| `GET` | `/cart` | Retrieve all items currently in the cart |
| `PUT` | `/cart/:id` | Update item quantity (`{ "quantity": 2 }`; removes item if `<= 0`) |
| `DELETE` | `/cart/:id` | Remove a specific item from the cart |
| `DELETE` | `/cart` | Clear the entire cart |
| `GET` | `/cart/summary` | Calculate and return `{ totalItems, totalPrice }` |

---

## Setup & Running Locally

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/maison-market-shopping-cart.git
cd maison-market-shopping-cart
```

### 2. Start the Backend Server (`server/`)

```bash
cd server
npm install
npm start
```

The Express API will run at `http://localhost:5000`.

### 3. Start the Frontend Client (`client/`)

Open a second terminal window:

```bash
cd client
npm install
npm run dev
```

The React app will run at `http://localhost:5173`.

### 4. Production Build (Optional)

```bash
cd client
npm run build
```

---

## Note

The cart is stored in an in-memory array on the Express server, so cart contents reset whenever the backend server restarts.
