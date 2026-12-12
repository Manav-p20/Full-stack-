import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../features/auth/Authslice";
import { useTheme } from "../context/Themecontext";
export default function Navbar() {
  const { darkMode, toggleTheme } = useTheme();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((s) => s.auth.user);
  const handleLogout = () => {
    if (!window.confirm("Are you sure you want to log out")) {
      return;
    }
    dispatch(logout());
    navigate("/login", { replace: true });
  };
  return (
    <nav className="navbar px-3 px-md-5 py-3 d-flex justify-content-between">
      <span className="fw-semibold">
        Admin Dashboard{user?.name ? ` · ${user.name}` : ""}
      </span>
      <div className="d-flex gap-2">
        <button className="btn btn-outline-primary" onClick={toggleTheme}>
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
        <button className="btn btn-danger" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}
