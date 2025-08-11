import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";
import { FaMicrophone, FaHeart, FaShoppingBag, FaUser } from "react-icons/fa";
import BrandsDropdown from "../dropdown/BrandsDropdown";
import CategoryDropdown from "../dropdown/CategoryDropdown";


import { useWishlist } from "../../Contexts/WishlistContext";
import { useCart } from "../../Contexts/CartContext";

function Navbar({ onSignInClick }) {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [showBrandsDropdown, setShowBrandsDropdown] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [showAccountMenu, setShowAccountMenu] = useState(false);

  const { wishlistItems } = useWishlist();     
  const { cartItems } = useCart();            

  const isLoggedIn = !!localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
    window.location.reload();
  };

  const handleSearch = () => {
    if (searchQuery.trim()) navigate(`/search?q=${searchQuery}`);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div className="navbar-container">
     
      <div className="top-navbar">
        <div className="top-left"></div>

        <div className="top-right">
          <span onClick={() => navigate("/cliqcare")} style={{ cursor: "pointer" }}>
            CLiQ Care
          </span>

          <span onClick={() => navigate("/track-orders")} style={{ cursor: "pointer" }}>
            Track Orders
          </span>

         
          <div
            className="account-section"
            onMouseEnter={() => setShowAccountMenu(true)}
            onMouseLeave={() => setShowAccountMenu(false)}
          >
            <FaUser className="user-icon" />
            {isLoggedIn ? (
              <>
                <span className="ml-1" style={{ cursor: "pointer" }} onClick={() => navigate("/account")}>
                  My Account
                </span>
                {showAccountMenu && (
                  <div className="account-dropdown">
                    <span onClick={() => navigate("/account")}>Dashboard</span>
                    <span onClick={() => navigate("/account?tab=orders")}>My Orders</span>
                    <span onClick={() => navigate("/wishlist")}>Wishlist</span>
                    <span onClick={handleLogout}>Logout</span>
                  </div>
                )}
              </>
            ) : (
              <span className="ml-1" style={{ cursor: "pointer" }} onClick={onSignInClick}>
                Sign In / Sign Up
              </span>
            )}
          </div>
        </div>
      </div>

      
      <div className="bottom-navbar">
        
        <div className="logo" onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
          <span className="tata">TATA</span>
          <span className="cliq">CLiQ</span>
          <span className="fashion">
            <span className="pink">FAS</span>
            <span className="blue">HION</span>
          </span>
        </div>

       
        <div className="nav-links">
          <div
            className="categories-container"
            onMouseEnter={() => setShowCategoryDropdown(true)}
            onMouseLeave={() => setShowCategoryDropdown(false)}
          >
            <span className="categories-title">Categories ▾</span>
            {showCategoryDropdown && (
              <div className="categories-dropdown">
                <CategoryDropdown />
              </div>
            )}
          </div>

          <div
            className="brands-container"
            onMouseEnter={() => setShowBrandsDropdown(true)}
            onMouseLeave={() => setShowBrandsDropdown(false)}
          >
            <span className="brands-title">Brands ▾</span>
            {showBrandsDropdown && (
              <div className="brands-dropdown">
                <BrandsDropdown />
              </div>
            )}
          </div>
        </div>

        
        <div className="search-box">
          <input
            type="text"
            placeholder="Search for Categories"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <FaMicrophone className="mic-icon" onClick={handleSearch} />
        </div>

        
        <div className="nav-icons">
          
          <div
            className="icon-wrapper"
            onClick={() => navigate("/wishlist")}
            style={{ cursor: "pointer", position: "relative" }}
          >
            <FaHeart />
            {wishlistItems.length > 0 && (
              <span className="icon-badge">{wishlistItems.length}</span>
            )}
          </div>

          <div
            className="icon-wrapper"
            onClick={() => navigate("/cart")}
            style={{ cursor: "pointer", position: "relative" }}
          >
            <FaShoppingBag />
            {cartItems.length > 0 && (
              <span className="icon-badge">{cartItems.length}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
