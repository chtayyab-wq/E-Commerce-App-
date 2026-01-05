import { useEffect, useState } from "react";
import cartService from "../services/cartService";

const AdminCartModal = ({ open, onClose }) => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const load = async () => {
    setError("");
    try {
      setLoading(true);
      const data = await cartService.getCart();
      setCart(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load cart");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open) load();
  }, [open]);

  const handleRemove = async (productId) => {
    try {
      const res = await cartService.removeCartItem(productId);
      setCart(res);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to remove item");
    }
  };

  const handleQty = async (productId, qty) => {
    if (qty < 1) return;
    try {
      const res = await cartService.updateCartItem(productId, qty);
      setCart(res);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update quantity");
    }
  };

  if (!open) return null;

  return (
    <div className="modal-overlay d-flex align-items-center justify-content-center">
      <div className="cart-modal card elevated p-3">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="mb-0">My Cart</h5>
          <button className="btn btn-sm btn-outline-secondary" onClick={onClose} aria-label="Close cart">✕</button>
        </div>

        {loading && <div>Loading...</div>}
        {error && <div className="alert alert-danger">{error}</div>}

        {!loading && cart && (
          <div className="cart-items">
            {cart.items.length === 0 && <div className="text-muted">Cart is empty</div>}
            {cart.items.map((it) => (
              <div key={it._id || it.product._id} className="d-flex align-items-center gap-3 mb-3">
                <img src={it.product.image} alt={it.product.name} style={{ width: 64, height: 48, objectFit: 'cover', borderRadius: 6 }} />
                <div className="flex-grow-1">
                  <div className="fw-semibold">{it.product.name}</div>
                  <div className="text-muted small">${it.product.price}</div>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <button className="btn btn-sm btn-outline-secondary" onClick={() => handleQty(it.product._id, it.quantity - 1)}>-</button>
                  <div className="px-2">{it.quantity}</div>
                  <button className="btn btn-sm btn-outline-secondary" onClick={() => handleQty(it.product._id, it.quantity + 1)}>+</button>
                </div>
                <button className="btn btn-sm btn-danger" onClick={() => handleRemove(it.product._id)}>Remove</button>
              </div>
            ))}
          </div>
        )}

        <div className="d-flex justify-content-end mt-3">
          <button className="btn btn-primary btn-glow" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};

export default AdminCartModal;
