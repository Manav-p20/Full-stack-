import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDashboard } from "../features/Dashboard/Dashboardslice";
import { changeAdminPassword } from "../features/auth/Authslice";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useTheme } from "../context/Themecontext";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
export default function Dashboard() {
  const dispatch = useDispatch();
  const { darkMode } = useTheme();
  const [passwordForm, setPasswordForm] = React.useState({
    currentPassword: "",
    newPassword: "",
  });
  const [passwordMessage, setPasswordMessage] = React.useState("");
  const { stats, sales, products, loading, error } = useSelector(
    (s) => s.dashboard,
  );
  const user = useSelector((s) => s.auth.user);
  useEffect(() => {
    dispatch(fetchDashboard());
  }, [dispatch]);
  const orders = stats.totalorder || [];
  const firstOrder = orders[0] || {};
  const previous = Number(firstOrder.previousmonthsale || 0);
  const current = Number(firstOrder.currentmonthsale || 0);
  const growth = previous
    ? (((current - previous) / previous) * 100).toFixed(1)
    : current
      ? "100.0"
      : "0.0";
  if (loading)
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <h3>Loading dashboard…</h3>
      </div>
    );
  const submitPassword = async (e) => {
    e.preventDefault();
    setPasswordMessage("");
    const result = await dispatch(changeAdminPassword(passwordForm));
    if (changeAdminPassword.fulfilled.match(result)) {
      setPasswordMessage("Password changed successfully.");
      setPasswordForm({ currentPassword: "", newPassword: "" });
    } else setPasswordMessage(result.payload || "Could not change password.");
  };
  return (
    <div
      className={`min-vh-100 ${darkMode ? "dashboard-dark" : "dashboard-light"}`}
    >
      <Navbar />
      <div className="d-flex">
        <Sidebar />
        <main className="container-fluid p-4">
          <h2 className="mb-4">Welcome, {user?.name || "Admin"}</h2>
          {error && <div className="alert alert-danger">{error}</div>}
          <div className="row g-3 mb-4">
            <div className="col-md-4">
              <div className="card bg-primary text-white p-3 border-0 shadow-sm">
                <h5>Total Products</h5>
                <h3>{products.length}</h3>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card bg-success text-white p-3 border-0 shadow-sm">
                <h5>Total Orders</h5>
                <h3>{orders.length}</h3>
                <small>{growth}% compared with previous month</small>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card bg-warning text-white p-3 border-0 shadow-sm">
                <h5>Total Users</h5>
                <h3>{(stats.totalusers || []).length}</h3>
              </div>
            </div>
          </div>
          <div className="card border-0 shadow-sm p-3">
            <h4>Sales Overview (January - December)</h4>
            <div style={{ width: "100%", height: 300 }}>
             
<div className={darkMode ? "chartdark" : "chartlight"}>
  <ResponsiveContainer width="100%" height="100%">
    <AreaChart
      data={sales}
      margin={{
        top: 10,
        right: 15,
        left: 5,
        bottom: 0,
      }}
    >
      <defs>
        <linearGradient
          id={darkMode ? "salesDark" : "salesLight"}
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop
            offset="0%"
            stopColor={darkMode ? "#A78BFA" : "#4F46E5"}
            stopOpacity={0.4}
          />

          <stop
            offset="100%"
            stopColor={darkMode ? "#A78BFA" : "#4F46E5"}
            stopOpacity={0.02}
          />
        </linearGradient>
      </defs>

      <CartesianGrid
        strokeDasharray="3 3"
        vertical={false}
        stroke={darkMode ? "#374151" : "#D1D5DB"}
      />

      <XAxis
        dataKey="name"
        tick={{
          fontSize: 12,
          fill: darkMode ? "#D1D5DB" : "#374151",
        }}
        axisLine={false}
        tickLine={false}
      />

      <YAxis
        tick={{
          fontSize: 12,
          fill: darkMode ? "#D1D5DB" : "#374151",
        }}
        axisLine={false}
        tickLine={false}
        width={55}
        tickFormatter={(value) => `${value / 1000}k`}
      />

      <Tooltip
        formatter={(value) => [
          `₹${Number(value).toLocaleString("en-IN")}`,
          "Sales",
        ]}
        contentStyle={{
          borderRadius: "10px",
          border: `1px solid ${darkMode ? "#4B5563" : "#D1D5DB"}`,
          backgroundColor: darkMode ? "#111827" : "#FFFFFF",
          color: darkMode ? "#FFFFFF" : "#111827",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          fontSize: "13px",
        }}
        labelStyle={{
          color: darkMode ? "#FFFFFF" : "#111827",
          fontWeight: "600",
        }}
      />

      <Area
        type="monotone"
        dataKey="sales"
        stroke={darkMode ? "#A78BFA" : "#4F46E5"}
        strokeWidth={3}
        fill={`url(#${darkMode ? "salesDark" : "salesLight"})`}
        dot={{
          r: 4,
          fill: darkMode ? "#C4B5FD" : "#4F46E5",
          strokeWidth: 1,
        }}
        activeDot={{
          r: 6,
          fill: darkMode ? "#DDD6FE" : "#4338CA",
        }}
      />
    </AreaChart>
  </ResponsiveContainer>
</div>
            </div>
          </div>
          <form
            className="card border-0 shadow-sm p-3 mt-4"
            onSubmit={submitPassword}
          >
            <h5>Change Admin Password</h5>
            <div className="row g-2">
              <div className="col-md-5">
                <input
                  className="form-control"
                  type="password"
                  required
                  placeholder="Current password"
                  value={passwordForm.currentPassword}
                  onChange={(e) =>
                    setPasswordForm({
                      ...passwordForm,
                      currentPassword: e.target.value,
                    })
                  }
                />
              </div>
              <div className="col-md-5">
                <input
                  className="form-control"
                  type="password"
                  required
                  minLength="8"
                  placeholder="New password (upper, lower, number)"
                  value={passwordForm.newPassword}
                  onChange={(e) =>
                    setPasswordForm({
                      ...passwordForm,
                      newPassword: e.target.value,
                    })
                  }
                />
              </div>
              <div className="col-md-2">
                <button className="btn btn-outline-primary w-100">
                  Change
                </button>
              </div>
            </div>
            {passwordMessage && (
              <small className="mt-2">{passwordMessage}</small>
            )}
          </form>
        </main>
      </div>
    </div>
  );
}
