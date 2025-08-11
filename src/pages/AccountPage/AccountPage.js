import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import "./AccountPage.css";

const AccountPage = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [selectedTab, setSelectedTab] = useState("recentOrders");
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [loading, setLoading] = useState(true);

  
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    label: "Home",
    street: "",
    city: "",
    state: "",
    pincode: "",
    phone: "",
  });

  
  const [newCard, setNewCard] = useState({ cardNumber: "", expiry: "", name: "" });

  
  const fetchAccountData = useCallback(async () => {
    try {
      const res = await fetch("http://localhost:5000/api/user/account", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setUser(data.user);
        setOrders(data.orders || []);
        setFormData({
          name: data.user.name || "",
          email: data.user.email || "",
          label: data.user.address?.label || "Home",
          street: data.user.address?.street || "",
          city: data.user.address?.city || "",
          state: data.user.address?.state || "",
          pincode: data.user.address?.pincode || "",
          phone: data.user.address?.phone || "",
        });
      }
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch account data:", error);
      setLoading(false);
    }
  }, [token]);

  
  const fetchWishlist = useCallback(async () => {
    try {
      const res = await fetch("http://localhost:5000/api/wishlist", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setWishlist(data.wishlist || []);
      }
    } catch (error) {
      console.error("Failed to fetch wishlist:", error);
    }
  }, [token]);

 
  const fetchPaymentMethods = useCallback(async () => {
    try {
      const res = await fetch("http://localhost:5000/api/payment", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setPaymentMethods(data.paymentMethods || []);
      }
    } catch (error) {
      console.error("Failed to fetch payment methods:", error);
    }
  }, [token]);

  
  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }
    fetchAccountData();
  }, [token, navigate, fetchAccountData]);

  
  useEffect(() => {
    if (selectedTab === "wishlist") fetchWishlist();
    else if (selectedTab === "paymentModes") fetchPaymentMethods();
  }, [selectedTab, fetchWishlist, fetchPaymentMethods]);

  
  const handleEditToggle = () => setEditMode((prev) => !prev);

  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  
  const handleSaveProfile = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/user/account/update", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          address: {
            label: formData.label,
            street: formData.street,
            city: formData.city,
            state: formData.state,
            pincode: formData.pincode,
            phone: formData.phone,
          },
        }),
      });
      const data = await res.json();
      if (data.success) {
        setUser(data.user);
        setEditMode(false);
        alert("Profile updated successfully!");
      } else {
        alert(data.message || "Update failed.");
      }
    } catch (error) {
      console.error("Error updating profile:", error);
    }
  };

  
  const handleAddCard = async () => {
    if (!newCard.cardNumber || !newCard.expiry || !newCard.name) {
      alert("Please fill all card details");
      return;
    }
    try {
      const res = await fetch("http://localhost:5000/api/payment/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newCard),
      });
      const data = await res.json();
      if (data.success) {
        setPaymentMethods(data.paymentMethods);
        setNewCard({ cardNumber: "", expiry: "", name: "" });
      } else {
        alert(data.message || "Failed to add card");
      }
    } catch (error) {
      console.error("Failed to add card:", error);
    }
  };

 
  const handleRemoveCard = async (cardId) => {
    try {
      const res = await fetch(`http://localhost:5000/api/payment/${cardId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setPaymentMethods(data.paymentMethods);
      } else {
        alert(data.message || "Failed to remove card");
      }
    } catch (error) {
      console.error("Failed to remove card:", error);
    }
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading...</p>;
  if (!user) return null;

  return (
    <div className="account-container">
      
      <aside className="account-sidebar">
        <h3>Menu</h3>
        <ul>
          <li onClick={() => setSelectedTab("recentOrders")}>📜 Orders</li>
          <li onClick={() => setSelectedTab("wishlist")}>❤️ Wishlist</li>
          <li onClick={() => setSelectedTab("paymentModes")}>💳 Payment Modes</li>
          <li onClick={() => setSelectedTab("alerts")}>🔔 Alerts</li>
          <li onClick={() => setSelectedTab("coupons")}>🎟️ Coupons</li>
        </ul>
      </aside>

      
      <main className="account-main">
        <h2>My Account</h2>

        {selectedTab === "recentOrders" && (
          <>
            <h3>Recent Orders</h3>
            {orders.length === 0 ? (
              <div className="empty-orders">
                <p><strong>You have not made any purchase yet</strong></p>
                <button className="continue-shopping" onClick={() => navigate("/")}>
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div className="order-list">
                {orders.map((order) => (
                  <div key={order._id} className="order-card">
                    <p><strong>Order #{order.orderNumber}</strong></p>
                    <p>Status: {order.status}</p>
                    <p>Total: ₹{order.totalAmount}</p>
                    <p>Placed on: {new Date(order.createdAt).toLocaleDateString()}</p>
                    <button onClick={() => navigate(`/track-orders/${order._id}`)}>
                      View Details
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {selectedTab === "wishlist" && (
          <div>
            <h3>My Wishlist</h3>
            {wishlist.length === 0 ? (
              <p>No items in wishlist.</p>
            ) : (
              <div className="wishlist-grid">
                {wishlist.map((item) =>
                  item.product ? (
                    <div key={item._id} className="wishlist-item">
                      <img src={item.product.image} alt={item.product.name} />
                      <p>{item.product.name}</p>
                      <p>₹{item.product.price}</p>
                      <button onClick={() => navigate(`/product/${item.product._id}`)}>
                        View Product
                      </button>
                    </div>
                  ) : (
                    <div key={item._id} className="wishlist-item">
                      <p> Product not found</p>
                    </div>
                  )
                )}
              </div>
            )}
          </div>
        )}

        {selectedTab === "paymentModes" && (
          <div className="payment-section">
            <h3>Saved Cards</h3>
            {paymentMethods.length === 0 && <p>No saved payment methods.</p>}
            {paymentMethods.map((card) => (
              <div key={card._id} className="saved-card">
                <p>💳 {card.cardNumber.replace(/\d(?=\d{4})/g, "*")}</p>
                <p>Expiry: {card.expiry}</p>
                <p>Card Holder: {card.name}</p>
                <button onClick={() => handleRemoveCard(card._id)}>Remove</button>
              </div>
            ))}

            <h4>Add New Card</h4>
            <input
              type="text"
              placeholder="Card Number"
              name="cardNumber"
              value={newCard.cardNumber}
              onChange={(e) => setNewCard({ ...newCard, cardNumber: e.target.value })}
            />
            <input
              type="text"
              placeholder="Expiry (MM/YY)"
              name="expiry"
              value={newCard.expiry}
              onChange={(e) => setNewCard({ ...newCard, expiry: e.target.value })}
            />
            <input
              type="text"
              placeholder="Card Holder Name"
              name="name"
              value={newCard.name}
              onChange={(e) => setNewCard({ ...newCard, name: e.target.value })}
            />
            <button onClick={handleAddCard}>Add Card</button>
          </div>
        )}

        {selectedTab === "alerts" && (
          <div>
            <h3>Alerts</h3>
            <p>Feature coming soon!</p>
          </div>
        )}

        {selectedTab === "coupons" && (
          <div>
            <h3>Coupons</h3>
            <p>Feature coming soon!</p>
          </div>
        )}

        
        <section className="profile-info">
          <h3>Profile Info</h3>
          {!editMode ? (
            <div className="profile-details">
              <p><strong>Name:</strong> {user.name}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Address Label:</strong> {user.address?.label || "-"}</p>
              <p><strong>Street:</strong> {user.address?.street || "-"}</p>
              <p><strong>City:</strong> {user.address?.city || "-"}</p>
              <p><strong>State:</strong> {user.address?.state || "-"}</p>
              <p><strong>Pincode:</strong> {user.address?.pincode || "-"}</p>
              <p><strong>Phone:</strong> {user.address?.phone || "-"}</p>
              <button onClick={handleEditToggle}>Edit Profile</button>
            </div>
          ) : (
            <div className="profile-edit-form">
              <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" />
              <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" />
              <input name="label" value={formData.label} onChange={handleChange} placeholder="Address Label" />
              <input name="street" value={formData.street} onChange={handleChange} placeholder="Street" />
              <input name="city" value={formData.city} onChange={handleChange} placeholder="City" />
              <input name="state" value={formData.state} onChange={handleChange} placeholder="State" />
              <input name="pincode" value={formData.pincode} onChange={handleChange} placeholder="Pincode" />
              <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone" />
              <button onClick={handleSaveProfile}>Save</button>
              <button onClick={handleEditToggle}>Cancel</button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default AccountPage;
