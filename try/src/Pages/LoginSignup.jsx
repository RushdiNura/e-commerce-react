import React, { useEffect, useState } from "react";
import "./CSS/LoginSignup.css";
import { useNavigate, useLocation } from "react-router-dom";

const LoginSignup = () => {
  // Initialize in Signup mode by default
  const [isLogin, setIsLogin] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Reset form completely on every page load or navigation
  useEffect(() => {
    const cleanState = () => {
      setFormData({ name: "", email: "", password: "" });
      setErrors({});
      setAgreeTerms(false);
    };
    cleanState();
  }, [location.pathname]); // Reset when URL changes

  const toggleMode = () => {
    setIsLogin(!isLogin);
    // Clear all fields when switching modes
    setFormData({ name: "", email: "", password: "" });
    setErrors({});
    setAgreeTerms(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: "" });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!isLogin && !formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(formData.email))
      newErrors.email = "Invalid email";
    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 6)
      newErrors.password = "Minimum 6 characters";
    if (!isLogin && !agreeTerms)
      newErrors.agreeTerms = "You must agree to terms";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      isLogin ? navigate("/") : alert("Account created successfully!");
      // Clear form after successful submission
      setFormData({ name: "", email: "", password: "" });
      setAgreeTerms(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-container">
        <div className="auth-header">
          <h2>{isLogin ? "Login" : "Create Account"}</h2>
          <p>{isLogin ? "Access your account" : "Get started with us"}</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="auth-form"
          autoComplete="off"
          key={isLogin ? "login-form" : "signup-form"} // Force re-render
        >
          {!isLogin && (
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                className={errors.name ? "error" : ""}
                autoComplete="new-name" // Prevent autofill
              />
              {errors.name && (
                <span className="error-message">{errors.name}</span>
              )}
            </div>
          )}

          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? "error" : ""}
              autoComplete="new-email"
            />
            {errors.email && (
              <span className="error-message">{errors.email}</span>
            )}
          </div>

          <div className="form-group">
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className={errors.password ? "error" : ""}
              autoComplete="new-password"
            />
            {errors.password && (
              <span className="error-message">{errors.password}</span>
            )}
          </div>

          {!isLogin && (
            <div className="terms-group">
              <label>
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={() => setAgreeTerms(!agreeTerms)}
                />
                <span>
                  I agree to the <a href="/terms">Terms</a> and{" "}
                  <a href="/privacy">Privacy Policy</a>
                </span>
              </label>
              {errors.agreeTerms && (
                <span className="error-message">{errors.agreeTerms}</span>
              )}
            </div>
          )}

          <button type="submit" disabled={isSubmitting} className="auth-button">
            {isSubmitting ? (
              <div className="spinner"></div>
            ) : isLogin ? (
              "Login"
            ) : (
              "Sign Up"
            )}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button type="button" onClick={toggleMode} className="toggle-btn">
              {isLogin ? "Sign Up" : "Login"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginSignup;
