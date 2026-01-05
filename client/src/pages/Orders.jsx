import { useEffect, useState } from "react";
import orderService from "../services/orderService";

const StatusBadge = ({ status }) => {
  const variants = {
    Pending: "warning",
    Confirmed: "info",
    Delivered: "success",
  };
  return <span className={`badge bg-${variants[status] || "secondary"} status-badge`}>{status}</span>;
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await orderService.getUserOrders();
      setOrders(data);
    } catch (err) {
      console.error("Failed to load orders:", err);
      setError(err.response?.data?.message || "Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) return <div className="alert alert-info">Loading orders...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div>
      {orders.length === 0 ? (
        <div className="alert alert-info">No orders yet. Start shopping!</div>
      ) : (
        <div className="row g-3">
          {orders.map((order) => (
            <div key={order._id} className="col-12 col-lg-6">
              <div className="card elevated p-3">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <div className="fw-semibold">Order #{order._id.slice(-6)}</div>
                    <div className="text-muted small">{new Date(order.createdAt).toLocaleString()}</div>
                  </div>
                  <StatusBadge status={order.status} />
                </div>

                <div className="border-top pt-2 mt-2">
                  <div className="text-muted small mb-2">Items:</div>
                  {order.items.map((it) => (
                    <div key={it.product._id} className="d-flex justify-content-between text-sm mb-1">
                      <span>{it.product.name} x {it.quantity}</span>
                      <span>${(it.price * it.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="border-top pt-2 mt-2 d-flex justify-content-between fw-bold">
                  <span>Total:</span>
                  <span>${order.total.toFixed(2)}</span>
                </div>

                <div className="border-top pt-2 mt-2 text-muted small">
                  <div>{order.purchaser.name}</div>
                  <div>{order.purchaser.email}</div>
                  {order.purchaser.phone && <div>{order.purchaser.phone}</div>}
                  {order.purchaser.address && <div>{order.purchaser.address}</div>}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
