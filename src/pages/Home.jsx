import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import {
  fetchProducts,
  selectAllProducts,
} from "../features/products/productSlice";

import {
  addToCart,
  updateQuantity,
  removeFromCart,
} from "../features/cart/cartSlice";

function Home() {
  const dispatch = useDispatch();

  const items = useSelector(selectAllProducts) || [];

  const { status, error } = useSelector(
    (state) => state.products
  );

  const cartItems = useSelector(
    (state) => state.cart.items
  ) || [];

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  const categories = [
    ...new Set(items.map((product) => product.category)),
  ];

  let filteredProducts = items.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  if (status === "loading") {
    return <h2>Loading Products...</h2>;
  }

  if (status === "failed") {
    return <h2>Error: {error}</h2>;
  }

  return (
    <div className="home">
      <h1>Welcome to ShopEase 🛍️</h1>

      <div className="filters">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="all">All Categories</option>

          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Sort Products</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>

      <div className="product-grid">
        {filteredProducts.length === 0 ? (
          <h2>No products found</h2>
        ) : (
          filteredProducts.map((product) => {
            const cartItem = cartItems.find(
              (item) => item.id === product.id
            );

            return (
              <div className="product-card" key={product.id}>
                <Link to={`/product/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.title}
                  />

                  <h3>{product.title}</h3>
                </Link>

                <p className="price">
                  ${product.price.toFixed(2)}
                </p>

                {cartItem ? (
                  <div className="quantity-controls">
                    <button
                      className="quantity-btn"
                      onClick={() =>
                        dispatch(
                          updateQuantity({
                            id: product.id,
                            quantity: cartItem.quantity - 1,
                          })
                        )
                      }
                      disabled={cartItem.quantity === 1}
                    >
                      −
                    </button>

                    <span>{cartItem.quantity}</span>

                    <button
                      className="quantity-btn"
                      onClick={() =>
                        dispatch(
                          updateQuantity({
                            id: product.id,
                            quantity: cartItem.quantity + 1,
                          })
                        )
                      }
                    >
                      +
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        dispatch(removeFromCart(product.id))
                      }
                      title="Delete product"
                    >
                      🗑️
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => dispatch(addToCart(product))}
                  >
                    Add to Cart
                  </button>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default Home;