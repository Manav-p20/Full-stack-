
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";
import Protectedroute from "./components/Protectedroute";
import CreateAccount from "./pages/CreateAccount";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const Login = lazy(() => import("./pages/Login"));
const Orders = lazy(() => import("./pages/Orders"));
const Products = lazy(() => import("./pages/Products"));
const Users = lazy(() => import("./pages/Users"));
const Viewproduct = lazy(() => import("./pages/Viewproduct"));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<h3>Loading...</h3>}>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/create-account" element={<CreateAccount />} />

          <Route path="/login" element={<Login />} />

          {/* PROTECTED ROUTES */}
          <Route element={<Protectedroute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/products" element={<Products />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/users" element={<Users />} />
            <Route path="/viewproduct/:id" element={<Viewproduct />} />
          </Route>

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
