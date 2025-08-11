import React, { useState, useContext } from "react";
import { AuthContext } from "../../Contexts/AuthContext";
import LoginSuccessModal from "./LoginSuccessModal"; 
import "./AuthForm.css";

function LoginPage({ onClose, switchToRegister }) {
  const { login } = useContext(AuthContext);

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [showSuccess, setShowSuccess] = useState(false); 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.password) newErrors.password = "Password is required";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      try {
        const response = await fetch("http://localhost:5000/api/users/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        const data = await response.json();

        if (!response.ok) {
          setServerError(data.message || "Invalid credentials");
        } else {
          login(data.user, data.token);
          setShowSuccess(true);
        }
      } catch (error) {
        console.error("Login error:", error);
        setServerError("Something went wrong. Please try again.");
      }
    }
  };

  
  if (showSuccess) {
    return (
      <LoginSuccessModal
        onClose={() => {
          setShowSuccess(false);
          if (onClose) onClose(); 
        }}
      />
    );
  }

  return (
    <div className="tata-login-container">
      
      <button className="close-btn" onClick={onClose}>
        ×
      </button>

      
      <h2 className="tata-logo">
        TATA <span>CLiQ</span> <strong>FASHION</strong>
      </h2>
      <p className="subtitle">Please enter your email & password</p>

      
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <input
            id="email"
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>

        <div className="form-group">
          <input
            id="password"
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />
          {errors.password && <p className="error">{errors.password}</p>}
        </div>

        {serverError && <p className="error">{serverError}</p>}

        
        <p className="terms-text">
          This site is protected by reCAPTCHA and the Google{" "}
          <a href="/">Privacy Policy</a> and <a href="/">Terms of Service</a>{" "}
          apply.
        </p>
        <p className="terms-text">
          By continuing, you agree to our{" "}
          <a href="/">Terms of Use</a> and{" "}
          <a href="/">Privacy Policy</a>.
        </p>

        
        <button type="submit" className="continue-btn">
          Continue
        </button>
      </form>

     
      <p className="switch-text">
        Don’t have an account?{" "}
        <button
          type="button"
          className="link-button"
          onClick={switchToRegister}
        >
          Register here
        </button>
      </p>
    </div>
  );
}

export default LoginPage;
