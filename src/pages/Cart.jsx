import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";

import {
  updateQuantity,
  removeFromCart,
} from "../features/cart/cartSlice";

import {
  selectCartItems,
  selectSubtotal,
  selectTax,
  selectDiscount,
  selectTotal,
} from "../features/cart/cartSelectors";

function Cart() {
  const dispatch = useDispatch();

  // Get cart data using memoized selectors
  const cartItems = useSelector(selectCartItems);
  const subtotal = useSelector(selectSubtotal);
  const tax = useSelector(selectTax);
  const discount = useSelector(selectDiscount);
  const total = useSelector(selectTotal);

  return (
    <div className="cart-page">
      <h1>Shopping Cart 🛒</h1>

      {cartItems.length === 0 ? (
        <>
          <h2>Your cart is empty!</h2>
          <Link to="/">Continue Shopping</Link>
        </>
      ) : (
        <>
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.title} />

              <div>
                <h3>{item.title}</h3>

                <p>${item.price.toFixed(2)}</p>

                <div className="quantity-controls">
                  <button
                    className="quantity-btn"
                    onClick={() =>
                      dispatch(
                        updateQuantity({
                          id: item.id,
                          quantity: item.quantity - 1,
                        })
                      )
                    }
                    disabled={item.quantity === 1}
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    className="quantity-btn"
                    onClick={() =>
                      dispatch(
                        updateQuantity({
                          id: item.id,
                          quantity: item.quantity + 1,
                        })
                      )
                    }
                  >
                    +
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      dispatch(removeFromCart(item.id))
                    }
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </div>
          ))}

          <div className="cart-summary">
            <h3>Subtotal: ${subtotal.toFixed(2)}</h3>

            <h3>Tax (5%): ${tax.toFixed(2)}</h3>

            <h3>Discount: ${discount.toFixed(2)}</h3>

            <h2>Total: ${total.toFixed(2)}</h2>

            <Link to="/checkout">
              <button>Proceed to Checkout</button>
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;