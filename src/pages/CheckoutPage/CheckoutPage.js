import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../Contexts/CartContext";
import { AuthContext, getToken } from "../../Contexts/AuthContext";
import "./CheckoutPage.css";

function CheckoutPage() {
  const navigate = useNavigate();
  const { cartItems, clearCart } = useCart();
  const { user } = useContext(AuthContext);

  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [address, setAddress] = useState({
    name: user?.name || "",
    phone: "",
    street: "",
    city: "",
    pincode: "",
  });

  const [loading, setLoading] = useState(false);

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  
  const handleInputChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  
  const getFormattedItems = () => {
    return cartItems.map((item) => ({
      productId: item.productId || item._id, 
      name: item.title || item.name || "Unnamed Product",
      brand: item.brand || "Unknown Brand",
      image: item.image || "",
      price: item.price,
      quantity: item.quantity || 1,
      size: item.selectedSize || "Free Size",
    }));
  };

 
  const handlePlaceOrder = async () => {
    const token = getToken();

    if (!token) {
      alert("Please login to place an order");
      navigate("/login");
      return;
    }

    if (!address.name || !address.phone || !address.street || !address.city || !address.pincode) {
      alert("Please fill all delivery details");
      return;
    }

    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    setLoading(true);

    try {
      const formattedItems = getFormattedItems(); 

      const res = await fetch("http://localhost:5000/api/orders/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          items: formattedItems,
          totalAmount,
          paymentMethod,
          shippingAddress: address,
        }),
      });

      const data = await res.json();

      if (!data.success) {
        alert(data.message || "Failed to create order");
        setLoading(false);
        return;
      }

      
      if (paymentMethod === "COD") {
        alert("Order placed successfully (COD)");
        clearCart();
        navigate("/track-orders");
        return;
      }

      
      if (paymentMethod === "Razorpay") {
        openRazorpayCheckout(data, formattedItems);
      }
    } catch (error) {
      console.error("Order error:", error);
      alert("Something went wrong");
      setLoading(false);
    }
  };

 
  const openRazorpayCheckout = (orderData, formattedItems) => {
    const options = {
      key: "rzp_test_dDbFqiyJX1LC2N",
      amount: orderData.razorpayAmount,
      currency: orderData.razorpayCurrency,
      name: "TataCliq Fashion",
      description: "Order Payment",
      order_id: orderData.razorpayOrderId,
      handler: async function (response) {
       
        await verifyRazorpayPayment(response, orderData.orderId, formattedItems);
      },
      prefill: {
        name: address.name,
        contact: address.phone,
      },
      theme: { color: "#ff3f6c" },
    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();
  };

 
  const verifyRazorpayPayment = async (paymentResponse, orderId, formattedItems) => {
    const token = getToken();

    try {
      const res = await fetch("http://localhost:5000/api/orders/verify-payment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...paymentResponse,
          orderId,
          items: formattedItems, 
          totalAmount,
        }),
      });

      const data = await res.json();

      if (data.success) {
        alert("Payment successful! Order placed.");
        clearCart();
        navigate("/track-orders");
      } else {
        alert("Payment verification failed");
      }
    } catch (error) {
      console.error("Verification error:", error);
      alert("Payment verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>

      
      <div className="checkout-section">
        <h3>Shipping Address</h3>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={address.name}
          onChange={handleInputChange}
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={address.phone}
          onChange={handleInputChange}
        />
        <input
          type="text"
          name="street"
          placeholder="Street Address"
          value={address.street}
          onChange={handleInputChange}
        />
        <input
          type="text"
          name="city"
          placeholder="City"
          value={address.city}
          onChange={handleInputChange}
        />
        <input
          type="text"
          name="pincode"
          placeholder="Pincode"
          value={address.pincode}
          onChange={handleInputChange}
        />
      </div>

      
      <div className="checkout-section">
        <h3>Order Summary</h3>
        {cartItems.map((item, idx) => (
          <div key={idx} className="checkout-item">
            <span>
              {item.title} ({item.selectedSize}) x {item.quantity}
            </span>
            <span>₹{item.price * item.quantity}</span>
          </div>
        ))}
        <h4>Total: ₹{totalAmount}</h4>
      </div>

     
      <div className="checkout-section">
        <h3>Payment Method</h3>
        <label>
          <input
            type="radio"
            value="COD"
            checked={paymentMethod === "COD"}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />{" "}
          Cash on Delivery
        </label>
        <label>
          <input
            type="radio"
            value="Razorpay"
            checked={paymentMethod === "Razorpay"}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />{" "}
          Razorpay
        </label>
      </div>

      
      <button
        className="checkout-btn"
        onClick={handlePlaceOrder}
        disabled={loading}
      >
        {loading ? "Processing..." : "Place Order"}
      </button>
    </div>
  );
}

export default CheckoutPage;
