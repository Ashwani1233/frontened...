import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import SearchResultPage from './pages/SearchResultPage/SearchResultPage';
import Footer from './components/Footer/Footer';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage/LoginPage';
import RegisterPage from './pages/LoginPage/RegisterPage';
import ProductDetailPage from './pages/ProductDetailPage/ProductDetailPage';
import CategoryPage from './pages/CategoryPage/CategoryPage';
import CartPage from './pages/CartPage/CartPage'; 
import Wishlist from './pages/WishlistPage/WishlistPage'
import TrackOrderPage from "./pages/TrackOrderPage/TrackOrderPage";
import CheckoutPage from './pages/CheckoutPage/CheckoutPage';
import CliqCarePage from './pages/CliqCare/CliqCarePage';
import CliqCareTopicPage from './pages/CliqCare/CliqCareTopicPage';
import AccountPage from "./pages/AccountPage/AccountPage";
import SecureShoppingPage from './pages/SecurityPage/SecureShoppingPage';
import './App.css';
function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  const openLogin = () => {
    setShowLogin(true);
    setShowRegister(false);
  };

  const openRegister = () => {
    setShowRegister(true);
    setShowLogin(false);
  };

  const closeModals = () => {
    setShowLogin(false);
    setShowRegister(false);
  };

  return (
    <>
      <Navbar onSignInClick={openLogin} />

      <Routes>
             <Route path="/" element={<HomePage />} />
             <Route path="/search" element={<SearchResultPage />} />
             <Route path="/products" element={<CategoryPage />} />
             <Route path="/product/:id" element={<ProductDetailPage />} />
             <Route path="/category/:category" element={<CategoryPage />} />
             <Route path="/cart" element={<CartPage />} />
             <Route path="/wishlist" element={<Wishlist />} />
             <Route path="/checkout" element={<CheckoutPage />} />   
             <Route path="/track-orders" element={<TrackOrderPage />} />
             <Route path="/cliqcare" element={<CliqCarePage />} />
             <Route path="/cliqcare/topic/:topic" element={<CliqCareTopicPage />} />
             <Route path="/account" element={<AccountPage />} />
             <Route path="/secure-shopping" element={<SecureShoppingPage />} />

             </Routes>

             <Footer />

      
      {showLogin && (
        <div className="modal">
          <div className="modal-content">
            <LoginPage closeModal={closeModals} switchToRegister={openRegister} />
            <button className="close-btn" onClick={closeModals}>×</button>
          </div>
        </div>
      )}

      
      {showRegister && (
        <div className="modal">
          <div className="modal-content">
            <RegisterPage closeModal={closeModals} switchToLogin={openLogin} />
            <button className="close-btn" onClick={closeModals}>×</button>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
