import { useSelector } from "react-redux";

function Orders() {
  const orders = useSelector((state) => state.orders.items);

  return (
    <div className="orders-page">
      <h1>My Orders 📦</h1>

      {orders.length === 0 ? (
        <h3>No orders placed yet.</h3>
      ) : (
        orders.map((order, index) => (
          <div className="order-card" key={index}>
            <h3>Order #{index + 1}</h3>
            <p>Date: {order.date}</p>
            <p>Total: ${order.total.toFixed(2)}</p>

            <h4>Products:</h4>
            {order.items.map((item) => (
              <p key={item.id}>
                {item.title} × {item.quantity}
              </p>
            ))}
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;