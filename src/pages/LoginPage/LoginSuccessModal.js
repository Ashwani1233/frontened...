import React from "react";
import "./LoginSuccessModal.css";

function LoginSuccessModal({ onClose }) {
  return (
    <div className="success-modal">
      
      <button className="close-btn" onClick={onClose}>
        ×
      </button>

      
      <img
        src="https://www.tatacliq.com/src/mobile-number-login/images/sucess_login_fashion.svg" 
        alt="Login Success"
        className="success-img"
      />

      
      <h2>You’re Successfully Logged In</h2>
      <p className="success-subtitle">Start CLiQing</p>

      
      <button className="continue-btn" onClick={onClose}>
        Continue
      </button>
    </div>
  );
}

export default LoginSuccessModal;
