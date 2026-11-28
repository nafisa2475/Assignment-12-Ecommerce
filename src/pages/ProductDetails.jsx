import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";

import {
  fetchProducts,
  selectProductById,
} from "../features/products/productSlice";

import { addToCart } from "../features/cart/cartSlice";

function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const product = useSelector((state) =>
    selectProductById(state, Number(id))
  );

  const status = useSelector(
    (state) => state.products.status
  );

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  if (status === "loading") {
    return <h2>Loading Product...</h2>;
  }

  if (!product) {
    return <h2>Product not found!</h2>;
  }

  return (
    <div className="product-details">
      <img src={product.image} alt={product.title} />

      <div>
        <h1>{product.title}</h1>

        <h3>Price: ${product.price}</h3>

        <p>{product.description}</p>

        <p>Category: {product.category}</p>

        <p>Rating: ⭐ {product.rating?.rate}</p>

        <button onClick={() => dispatch(addToCart(product))}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;