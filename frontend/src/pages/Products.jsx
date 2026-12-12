import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import {
  getproducts,
  addproduct,
  updateproduct,
  removeproduct,
} from "../features/products/Productslice";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useTheme } from "../context/Themecontext";
const emptyForm = {
  name: "",
  price: "",
  image: "",
  category: "",
  description: "",
  stock: "0",
};
export default function Products() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { darkMode } = useTheme();
  const { products, loading, error } = useSelector((s) => s.products);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [debounce, setdebounce] = useState("");
  const [maxPrice, setMaxPrice] = useState(0);
  useEffect(() => {
    dispatch(getproducts());
  }, [dispatch]);
  useEffect(() => {
    console.log("User typing:", search);
    const timer = setTimeout(() => {
      console.log("Debounce executed:", search);
      setdebounce(search);
    }, 500);
    return () => {
      clearTimeout(timer);
      console.log("Previous timer cleared");
    };
  }, [search]);
  const highest = useMemo(
    () =>
      products.length
        ? Math.max(...products.map((p) => Number(p.price) || 0))
        : 0,
    [products],
  );
  useEffect(() => {
    setMaxPrice(highest);
  }, [highest]);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const reset = () => {
    setForm(emptyForm);
    setEditId(null);
  };
  const submit = async (e) => {
    e.preventDefault();
    const payload = {
      name: form.name.trim(),
      price: Number(form.price),
      image: form.image.trim(),
      category: form.category.trim(),
      description: form.description.trim(),
      stock: Number(form.stock) || 0,
    };
    const result = editId
      ? await dispatch(updateproduct({ id: editId, ...payload }))
      : await dispatch(addproduct(payload));
    if (
      editId
        ? updateproduct.fulfilled.match(result)
        : addproduct.fulfilled.match(result)
    ) {
      toast.success(editId ? "Product updated" : "Product added");
      reset();
    } else toast.error(result.payload || "Could not save product");
  };
  const edit = (p) => {
    setEditId(p.id);
    setForm({
      name: p.name,
      price: String(p.price),
      image: p.image,
      category: p.category || "",
      description: p.description || "",
      stock: String(p.stock ?? 0),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const remove = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    const result = await dispatch(removeproduct(id));
    if (removeproduct.fulfilled.match(result)) toast.success("Product deleted");
    else toast.error(result.payload || "Could not delete product");
  };
  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(debounce.toLowerCase()) &&
      Number(p.price) <= Number(maxPrice || highest),
  );

  return (
    <div className={`min-vh-100 ${darkMode ? "productdark" : "produclight"}`}>
      <ToastContainer
        position="top-right"
        theme={darkMode ? "dark" : "light"}
      />
      <Navbar />
      <div className="d-flex">
        <Sidebar />
        <main
          className={`products-content p-4 w-100 ${darkMode ? "maincontentdark" : "maincontentlight"}`}
        >
          <h2 className="mb-4">Products</h2>
          {error && <div className="alert alert-danger">{error}</div>}
          <form className="card shadow-sm border-0 p-4 mb-4" onSubmit={submit}>
            <h5>{editId ? "Update Product" : "Add Product"}</h5>
            <div className="row g-3">
              <div className="col-md-6">
                <input
                  className="form-control"
                  name="name"
                  placeholder="Product name"
                  required
                  maxLength="100"
                  value={form.name}
                  onChange={change}
                />
              </div>
              <div className="col-md-6">
                <input
                  className="form-control"
                  name="price"
                  type="number"
                  min="1"
                  placeholder="Price"
                  required
                  value={form.price}
                  onChange={change}
                />
              </div>
              <div className="col-md-6">
                <input
                  className="form-control"
                  name="image"
                  type="url"
                  placeholder="Image URL (https://...)"
                  required
                  value={form.image}
                  onChange={change}
                />
              </div>
              <div className="col-md-3">
                <input
                  className="form-control"
                  name="category"
                  placeholder="Category"
                  value={form.category}
                  onChange={change}
                />
              </div>
              <div className="col-md-3">
                <input
                  className="form-control"
                  name="stock"
                  type="number"
                  min="0"
                  placeholder="Stock"
                  value={form.stock}
                  onChange={change}
                />
              </div>
              <div className="col-12">
                <textarea
                  className="form-control"
                  name="description"
                  rows="2"
                  placeholder="Description (optional)"
                  value={form.description}
                  onChange={change}
                />
              </div>
            </div>
            {form.image && (
              <img
                src={form.image}
                alt="Preview"
                className="mt-3 rounded"
                style={{ width: 100, height: 100, objectFit: "cover" }}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            )}
            <div className="mt-3">
              <button
                className={`btn ${editId ? "btn-primary" : "btn-success"} me-2`}
                disabled={loading}
              >
                {editId ? "Save changes" : "Add product"}
              </button>
              {editId && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={reset}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
          <div className="row g-3 mb-3">
            <div className="col-md-7">
              <input
                className="form-control"
                placeholder="Search products"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="col-md-5">
              <label className="form-label">Maximum price: ₹{maxPrice}</label>
              <input
                className="form-range"
                type="range"
                min="0"
                max={highest || 1}
                value={Math.min(maxPrice, highest || 1)}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
              />
            </div>
          </div>
          {loading ? (
            <p>Loading products…</p>
          ) : (
            <div className="table-responsive">
              <table
                className={`table table-bordered align-middle ${darkMode ? "tabledark" : "tablelight"}`}
              >
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Actions</th>
                    <th>Details</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <img
                          src={p.image}
                          alt={p.name}
                          style={{
                            width: 90,
                            height: 75,
                            objectFit: "cover",
                            borderRadius: 8,
                          }}
                        />
                      </td>
                      <td>
                        {p.name}
                        <div className="small text-muted">{p.category}</div>
                      </td>
                      <td>₹{Number(p.price).toLocaleString("en-IN")}</td>
                      <td>{p.stock ?? 0}</td>
                      <td>
                        <button
                          className="btn btn-warning btn-sm me-2"
                          onClick={() => edit(p)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => remove(p.id)}
                        >
                          Delete
                        </button>
                      </td>
                      <td>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => navigate(`/viewproduct/${p.id}`)}
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                  {!filtered.length && (
                    <tr>
                      <td colSpan="6" className="text-center py-4">
                        No products found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
