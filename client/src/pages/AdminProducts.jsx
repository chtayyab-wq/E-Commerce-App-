import { useEffect, useState } from "react";
import productService from "../services/productService";
import { useAuth } from "../context/AuthContext";

const emptyForm = { name: "", description: "", price: 0, stock: 0, image: "" };

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const { user } = useAuth();

  const load = async () => {
    try {
      const data = await productService.getProducts();
      setProducts(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load products");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    
    if (!user?.role || user.role !== "admin") {
      setError("You must be an admin to manage products");
      return;
    }
    
    try {
      if (editingId) {
        await productService.updateProduct(editingId, form);
        setSuccess("Product updated successfully!");
      } else {
        await productService.createProduct(form);
        setSuccess("Product created successfully!");
      }
      setForm(emptyForm);
      setEditingId(null);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save product");
    }
  };

  const handleEdit = (product) => {
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      stock: product.stock,
      image: product.image || "",
    });
    setEditingId(product._id);
  };

  const handleDelete = async (id) => {
    try {
      await productService.deleteProduct(id);
      setSuccess("Product deleted successfully!");
      setError("");
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete product");
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm({ ...form, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="row g-4">
      <div className="col-12 col-lg-4">
        <div className="card elevated shadow-sm">
          <div className="card-body">
            <h5 className="fw-bold mb-3">{editingId ? "Update Product" : "Add Product"}</h5>
            {error && <div className="alert alert-danger alert-dismissible fade show" role="alert">
              {error}
              <button type="button" className="btn-close" onClick={() => setError("")}></button>
            </div>}
            {success && <div className="alert alert-success alert-dismissible fade show" role="alert">
              {success}
              <button type="button" className="btn-close" onClick={() => setSuccess("")}></button>
            </div>}
            <form className="d-grid gap-3" onSubmit={handleSubmit}>
              <div>
                <label className="form-label fw-bold">Product Name</label>
                <input
                  className="form-control"
                  placeholder="Enter product name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="form-label fw-bold">Description</label>
                <textarea
                  className="form-control"
                  placeholder="Enter product description"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="form-label fw-bold">Price ($)</label>
                <input
                  className="form-control"
                  placeholder="0.00"
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                  required
                />
              </div>
              <div>
                <label className="form-label fw-bold">Stock Quantity</label>
                <input
                  className="form-control"
                  placeholder="0"
                  type="number"
                  min="0"
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })}
                />
              </div>
              <div>
                <label className="form-label fw-bold">Product Image</label>
                <input
                  className="form-control"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                />
              </div>
              <div>
                <label className="form-label fw-bold">Or Image URL</label>
                <input
                  className="form-control"
                  placeholder="https://example.com/image.jpg"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                />
              </div>
              {form.image && (
                <div className="mt-2">
                  <label className="form-label fw-bold">Image Preview</label>
                  <img src={form.image} alt="Preview" className="img-fluid rounded" style={{ maxHeight: "150px" }} />
                </div>
              )}
              <button className="btn btn-primary btn-glow">{editingId ? "Save Changes" : "Create"}</button>
              {editingId && (
                <button
                  className="btn btn-secondary"
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setForm(emptyForm);
                  }}
                >
                  Cancel
                </button>
              )}
            </form>
          </div>
        </div>
      </div>
      <div className="col-12 col-lg-8">
        <div className="table-responsive">
          <table className="table table-striped align-middle">
            <thead className="table-light">
              <tr>
                <th>Name</th>
                <th>Price</th>
                <th>Stock</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id}>
                  <td>{product.name}</td>
                  <td>${product.price}</td>
                  <td>{product.stock}</td>
                  <td className="d-flex gap-2">
                    <button className="btn btn-sm btn-outline-primary btn-glow" onClick={() => handleEdit(product)}>
                      Edit
                    </button>
                    <button className="btn btn-sm btn-outline-danger btn-glow" onClick={() => handleDelete(product._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminProducts;

