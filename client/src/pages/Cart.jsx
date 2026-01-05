import { useEffect, useMemo, useState } from "react";
import CartTable from "../components/CartTable";
import cartService from "../services/cartService";
import orderService from "../services/orderService";

const CheckoutModal = ({ open, onClose, total, onSuccess }) => {
  const [form, setForm] = useState({ name: "", email: "", address: "", phone: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async () => {
    setError("");
    if (!form.name || !form.email) return setError("Name and email are required");
    try {
      setLoading(true);
      await orderService.createOrder({ purchaser: form });
      onSuccess();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || "Purchase failed");
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="modal-overlay d-flex align-items-center justify-content-center">
      <div className="card elevated p-3" style={{ width: 520, maxWidth: '95%' }}>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="mb-0">Checkout</h5>
          <button className="btn btn-sm btn-outline-secondary" onClick={onClose}>✕</button>
        </div>
        {error && <div className="alert alert-danger">{error}</div>}
        <div className="mb-2">Total: <strong>${total.toFixed(2)}</strong></div>
        <div className="mb-2">
          <input className="form-control mb-2" placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className="form-control mb-2" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input className="form-control mb-2" placeholder="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          <input className="form-control" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </div>
        <div className="d-flex justify-content-end gap-2 mt-3">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary btn-glow" onClick={submit} disabled={loading}>{loading ? 'Processing...' : 'Buy'}</button>
        </div>
      </div>
    </div>
  );
};

const Cart = () => {
  const [cart, setCart] = useState({ items: [] });

  const loadCart = async () => {
    const data = await cartService.getCart();
    setCart(data);
  };

  useEffect(() => {
    loadCart().catch(console.error);
  }, []);

  const updateItem = async (productId, quantity) => {
    await cartService.updateCartItem(productId, quantity);
    loadCart();
  };

  const removeItem = async (productId) => {
    await cartService.removeCartItem(productId);
    loadCart();
  };

  const total = useMemo(
    () => cart.items?.reduce((sum, item) => sum + item.product.price * item.quantity, 0) || 0,
    [cart]
  );
  const [showCheckout, setShowCheckout] = useState(false);
  const [message, setMessage] = useState("");

  const handlePurchaseSuccess = () => {
    setMessage("Purchase successful — order recorded.");
    loadCart();
    setTimeout(() => setMessage(""), 4000);
  };

  return (
    <div>
      <h2 className="fw-bold mb-3">Your Cart</h2>
      {cart.items?.length ? (
        <>
          <CartTable items={cart.items} onUpdate={updateItem} onRemove={removeItem} />
          <div className="d-flex justify-content-between align-items-center mt-3">
            <div>{message && <div className="alert alert-success mb-0">{message}</div>}</div>
            <div className="text-end">
              <div className="fw-bold fs-5">Total: ${total.toFixed(2)}</div>
              <div className="mt-2">
                <button className="btn btn-primary btn-glow" onClick={() => setShowCheckout(true)}>Proceed to Buy</button>
              </div>
            </div>
          </div>
          <CheckoutModal open={showCheckout} onClose={() => setShowCheckout(false)} total={total} onSuccess={handlePurchaseSuccess} />
        </>
      ) : (
        <div className="alert alert-info">No items in cart yet.</div>
      )}
    </div>
  );
};

export default Cart;

