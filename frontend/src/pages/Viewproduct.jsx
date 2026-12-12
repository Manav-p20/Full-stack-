import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { Showproduct } from "../features/viewproduct/Viewslice";
export default function Viewproduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {
    productspage: product,
    loading,
    error,
  } = useSelector((s) => s.productspage);
  useEffect(() => {
    dispatch(Showproduct(id));
  }, [dispatch, id]);
  return (
    <div className="min-vh-100">
      <Navbar />
      <div className="d-flex">
        <Sidebar />
        <main className="container-fluid p-4">
          <button
            className="btn btn-outline-secondary mb-4"
            onClick={() => navigate("/products")}
          >
            ← Back to Products
          </button>
          {loading ? (
            <p>Loading product…</p>
          ) : error ? (
            <div className="alert alert-danger">{error}</div>
          ) : (
            product && (
              <div className="card shadow-sm border-0">
                <div className="row g-0">
                  <div className="col-md-5 p-4 d-flex justify-content-center">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="img-fluid rounded"
                      style={{ maxHeight: 350, objectFit: "contain" }}
                    />
                  </div>
                  <div className="col-md-7">
                    <div className="card-body p-4">
                      <h2>{product.name}</h2>
                      {product.category && (
                        <span className="badge bg-secondary mb-3">
                          {product.category}
                        </span>
                      )}
                      <h3 className="text-success">
                        ₹{Number(product.price).toLocaleString("en-IN")}
                      </h3>
                      <p>{product.description}</p>
                      <p>Stock: {product.stock ?? 0}</p>
                    </div>
                  </div>
                </div>
              </div>
            )
          )}
        </main>
      </div>
    </div>
  );
}
