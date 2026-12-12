import React, { useState } from "react";
import axios from "axios";
import { Eye, EyeOff } from 'lucide-react';
import { Link, useNavigate } from "react-router-dom";

function CreateAccount() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [showpassword, setshowpassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!formData.name.trim() || !formData.email.trim() || !formData.password) {
      setMessage("Please fill in all fields");
      return;
    }

    if (formData.password.length < 8) {
      setMessage("Password must be at least 8 characters");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post("http://localhost:5000/create-admin", {
        ...formData,
        name: formData.name.trim(),
        email: formData.email.trim(),
      });

      setMessage(response.data.message || "Account created successfully!");

      setFormData({
        name: "",
        email: "",
        password: "",
      });

      setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch (error) {
      setMessage(error.response?.data?.message || "Account creation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-account-container d-flex justify-content-center align-items-center">
      <div className="create-account-card">
        <div className="create-account-header text-center">
          <div className="admin-icon">
            <i className="bi bi-person-plus-fill"></i>
          </div>

          <h2>Create Account</h2>
          <p>Create your admin account to get started</p>
        </div>

        <form onSubmit={handleSubmit}>
          {message && <div className="alert alert-info">{message}</div>}

          <div className="mb-3">
            <label>Full Name</label>
            <input
              type="text"
              className="form-control"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label>Email Address</label>
            <input
              type="email"
              className="form-control"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label>Password</label>
            <input
              type={showpassword ? "text" : "password"}
              className="form-control"
              name="password"
              placeholder="Minimum 8 characters"
              value={formData.password}
              onChange={handleChange}
            />
            <span
      className="input-group-text"
      style={{ cursor: "pointer" }}
      onClick={() => setshowpassword(!showpassword)}
    >
      {showpassword ? <EyeOff size={18} /> : <Eye size={18} />}
    </span>
          </div>

          <button
            type="submit"
            className="btn create-account-btn w-100"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <div className="login-link text-center">
          <p>
            Already have an account? <Link to="/">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default CreateAccount;
