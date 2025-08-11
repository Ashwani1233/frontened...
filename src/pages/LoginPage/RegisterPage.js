
import React, { useState, useContext } from "react";
import { AuthContext } from "../../Contexts/AuthContext";
import "./AuthForm.css";

function RegisterPage({ onClose, switchToLogin }) {
  const { login } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Email is invalid";
    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      try {
        const response = await fetch("http://localhost:5000/api/users/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        const data = await response.json();
        if (!response.ok) {
          setServerError(data.message || "Registration failed");
        } else {
          login(data.user, data.token);
          if (onClose) onClose(); 
        }
      } catch (error) {
        console.error("Error:", error);
        setServerError("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <div className="form-container tata-login">
     
      <button className="close-btn" onClick={onClose} aria-label="Close register form">
        ×
      </button>

     
      <h2 className="tata-logo">
        TATA <span>CLiQ</span> <strong>FASHION</strong>
      </h2>
      <p className="subtitle">Create your account</p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <input
            id="name"
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>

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

        
        <button type="submit" className="continue-btn">
          Register
        </button>
      </form>

     
      <button type="button" className="link-toggle" onClick={switchToLogin}>
        Already have an account? Login here
      </button>

      
      <p className="terms-text">
        This site is protected by reCAPTCHA and the Google{" "}
        <a href="Privacy Policy">Privacy Policy</a> and <a href="/">Terms of Service</a> apply.
      </p>
      <p className="terms-text">
        By continuing, you agree to our <a href="/">Terms of Use</a> and{" "}
        <a href="/">Privacy Policy</a>
      </p>
    </div>
  );
}

export default RegisterPage;
