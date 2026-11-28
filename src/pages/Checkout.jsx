import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../features/cart/cartSlice";
import { addOrder } from "../features/orders/ordersSlice";

function Checkout() {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const tax = subtotal * 0.05;
  const discount = subtotal > 100 ? subtotal * 0.10 : 0;
  const total = subtotal + tax - discount;

  const placeOrder = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    dispatch(
      addOrder({
        items: [...cartItems],
        total: total,
        date: new Date().toLocaleString(),
      })
    );

    dispatch(clearCart());

    alert("Order placed successfully!");
  };

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>
      <h3>Total Amount: ${total.toFixed(2)}</h3>
      <button onClick={placeOrder}>Place Order</button>
    </div>
  );
}

export default Checkout;