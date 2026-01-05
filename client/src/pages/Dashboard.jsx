import { useEffect, useState } from "react";
import orderService from "../services/orderService";
import { useAuth } from "../context/AuthContext";

const StatusBadge = ({ status }) => {
  const variants = {
    Pending: "warning",
    Confirmed: "info",
    Delivered: "success",
  };
  return <span className={`badge bg-${variants[status] || "secondary"} status-badge`}>{status}</span>;
};

const Dashboard = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { user } = useAuth();

  const load = async () => {
    try {
      setLoading(true);
      const data = await orderService.getOrders();
      setOrders(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.role === "admin") {
      load();
    }
  }, [user]);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const updated = await orderService.updateOrderStatus(orderId, newStatus);
      setOrders(orders.map((o) => (o._id === orderId ? updated : o)));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update status");
    }
  };

  if (user?.role !== "admin") {
    return (
      <div className="alert alert-info">
        Welcome back! Browse products or manage your cart using the sidebar.
      </div>
    );
  }

  if (loading) return <div className="alert alert-info">Loading orders...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold">Admin Dashboard - Orders</h2>
          <p className="text-muted">View and manage all customer orders and delivery status.</p>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="alert alert-info">No orders yet.</div>
      ) : (
        <div className="row g-3">
          {orders.map((order) => (
            <div key={order._id} className="col-12 col-lg-6">
              <div className="card elevated p-3">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <div className="fw-semibold">{order.user.name}</div>
                    <div className="text-muted small">{order.user.email}</div>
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

                <div className="border-top pt-2 mt-2 mb-3">
                  <div className="text-muted small">Customer Details:</div>
                  <div className="text-sm">{order.purchaser.name}</div>
                  <div className="text-sm">{order.purchaser.email}</div>
                  {order.purchaser.phone && <div className="text-sm">{order.purchaser.phone}</div>}
                  {order.purchaser.address && <div className="text-sm">{order.purchaser.address}</div>}
                </div>

                <div className="border-top pt-2 mt-2">
                  <div className="text-muted small mb-2">Update Status:</div>
                  <div className="d-flex gap-2">
                    <button
                      className={`btn btn-sm ${order.status === "Pending" ? "btn-warning" : "btn-outline-warning"} btn-glow`}
                      onClick={() => handleStatusChange(order._id, "Pending")}
                    >
                      Pending
                    </button>
                    <button
                      className={`btn btn-sm ${order.status === "Confirmed" ? "btn-info" : "btn-outline-info"} btn-glow`}
                      onClick={() => handleStatusChange(order._id, "Confirmed")}
                    >
                      Confirmed
                    </button>
                    <button
                      className={`btn btn-sm ${order.status === "Delivered" ? "btn-success" : "btn-outline-success"} btn-glow`}
                      onClick={() => handleStatusChange(order._id, "Delivered")}
                    >
                      Delivered
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;

