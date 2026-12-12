
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate, Link } from "react-router-dom";

import {
  loginAdmin,
  setName,
  setEmail,
  setPassword,
  clearAuthError,
} from "../features/auth/Authslice";

import { useTheme } from "../context/Themecontext";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { darkMode } = useTheme();

  const {
    name,
    email,
    password,
    isAuthenticated,
    loading,
    error,
  } = useSelector((state) => state.auth);

  const [localError, setLocalError] = useState("");

  useEffect(() => {
    return () => dispatch(clearAuthError());
  }, [dispatch]);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const submit = async (e) => {
    e.preventDefault();
    setLocalError("");

    if (!name.trim() || !email.trim() || !password) {
      setLocalError("Please enter admin name, email, and password.");
      return;
    }

    const result = await dispatch(
      loginAdmin({
        name: name.trim(),
        email: email.trim(),
        password,
      })
    );

    if (loginAdmin.fulfilled.match(result)) {
      navigate("/dashboard", { replace: true });
    }
  };

  return (
    <div
      className={`min-vh-100 d-flex align-items-center justify-content-center login-page ${
        darkMode ? "theme-dark" : "theme-light"
      }`}
    >
      <div className="container" style={{ maxWidth: 520 }}>
        <div className="card shadow-lg border-0 rounded-4">
          <div className="card-body p-4 p-md-5">

            <div className="text-center mb-4">
              <h2 className="fw-bold">Admin Login</h2>
              <p className="text-muted">
                Sign in with your backend admin account
              </p>
            </div>

            <form onSubmit={submit}>

              {/* Admin Name */}
              <label className="form-label" htmlFor="name">
                Admin Name
              </label>

              <input
                id="name"
                type="text"
                className="form-control form-control-lg mb-3"
                placeholder="Enter admin name"
                value={name}
                onChange={(e) => dispatch(setName(e.target.value))}
                autoComplete="username"
              />

              {/* Email */}
              <label className="form-label" htmlFor="email">
                Email Address
              </label>

              <input
                id="email"
                type="email"
                className="form-control form-control-lg mb-3"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => dispatch(setEmail(e.target.value))}
                autoComplete="email"
              />

              {/* Password */}
              <label className="form-label" htmlFor="password">
                Password
              </label>

              <input
                id="password"
                type="password"
                className="form-control form-control-lg mb-3"
                placeholder="Enter password"
                value={password}
                onChange={(e) => dispatch(setPassword(e.target.value))}
                autoComplete="current-password"
              />

              {/* Error */}
              {(localError || error) && (
                <div className="alert alert-danger py-2">
                  {localError || error}
                </div>
              )}

              {/* Login Button */}
              <button
                type="submit"
                className="btn btn-primary btn-lg w-100"
                disabled={loading}
              >
                {loading ? "Signing in..." : "Login"}
              </button>

<p className="py-3 px-5">
          Don't have an account? <Link to="/create-account">Create Account</Link>
        </p>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
