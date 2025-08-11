import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./TrackOrderPage.css";

const TrackOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const navigate = useNavigate();

 
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token"); 
        const res = await fetch("http://localhost:5000/api/orders/my-orders", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        setOrders(data.orders || []);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  
  const filteredOrders =
    filter === "All"
      ? orders
      : orders.filter((o) => o.status.toLowerCase() === filter.toLowerCase());

  if (loading) return <div className="orders-loading">Loading orders...</div>;

  return (
    <div className="track-orders-container">
      
      <aside className="orders-sidebar">
        <h3>My Account</h3>
        <ul>
          <li onClick={() => navigate("/account")}>account</li>
          <li
            className="active"
            onClick={() => navigate("/track-orders")}
          >
            Track Orders
          </li>
          <li onClick={() => navigate("/wishlist")}>Wishlist</li>
          <li onClick={() => navigate("/logout")}>Logout</li>
        </ul>

        <div className="order-filter">
          <h4>Filter Orders</h4>
          <button
            className={filter === "All" ? "active" : ""}
            onClick={() => setFilter("All")}
          >
            All Orders
          </button>
          <button
            className={filter === "Delivered" ? "active" : ""}
            onClick={() => setFilter("Delivered")}
          >
            Delivered
          </button>
          <button
            className={filter === "Pending" ? "active" : ""}
            onClick={() => setFilter("Pending")}
          >
            Pending
          </button>
          <button
            className={filter === "Cancelled" ? "active" : ""}
            onClick={() => setFilter("Cancelled")}
          >
            Cancelled
          </button>
        </div>
      </aside>

      
      <main className="orders-list">
        <h2>My Orders</h2>

        {filteredOrders.length === 0 ? (
          <div className="no-orders">No orders found</div>
        ) : (
          filteredOrders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="order-header">
                <span>Order ID: {order.orderId}</span>
                <span className={`status ${order.status.toLowerCase()}`}>
                  {order.status}
                </span>
              </div>
              <div className="order-items">
                {order.items.map((item) => (
                  <div key={item._id} className="order-item">
                    <img src={item.image} alt={item.name} />
                    <div>
                      <h4>{item.name}</h4>
                      <p>Brand: {item.brand}</p>
                      <p>Size: {item.size} | Qty: {item.quantity}</p>
                      <p>₹{item.price}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="order-footer">
                <p>Ordered on: {new Date(order.createdAt).toLocaleDateString()}</p>
                <p>Payment: {order.paymentMethod}</p>
                <p>Total: ₹{order.totalAmount}</p>
              </div>
            </div>
          ))
        )}
      </main>
    </div>
  );
};

export default TrackOrdersPage;
