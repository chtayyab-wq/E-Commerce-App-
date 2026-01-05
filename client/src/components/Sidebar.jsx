import { NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";

const Sidebar = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [openMobile, setOpenMobile] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  // Hide sidebar on authentication pages
  const hideOnPaths = ["/login", "/signup"];
  if (hideOnPaths.includes(location.pathname)) return null;

  useEffect(() => {
    const handler = () => setOpenMobile((s) => !s);
    window.addEventListener("toggleSidebar", handler);
    return () => window.removeEventListener("toggleSidebar", handler);
  }, []);

  // Close mobile sidebar when route changes to ensure consistent behavior
  useEffect(() => {
    setOpenMobile(false);
  }, [location.pathname]);

  const items = [
    { to: "/", label: "Home", icon: "M3 12h18" },
    ...(user?.role === "admin" ? [{ to: "/dashboard", label: "Dashboard", icon: "M3 12h18" }] : []),
    ...(user && user.role !== "admin" ? [{ to: "/cart", label: "Cart", icon: "M3 12h18" }, { to: "/orders", label: "My Orders", icon: "M3 12h18" }] : []),
    ...(user?.role === "admin" ? [{ to: "/admin/products", label: "Admin Products", icon: "M3 12h18" }] : []),
  ];

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={`d-none d-md-flex flex-column text-white sidebar-desktop p-2 ${collapsed ? "sidebar-collapsed" : ""}`}
        style={{ width: collapsed ? 72 : 220 }}
      >
        <div className="d-flex align-items-center justify-content-between px-2 py-2">
          <div className="d-flex align-items-center gap-2">
            <div className="logo-mark small rounded d-flex align-items-center justify-content-center" style={{ width: 36, height: 36 }}>
              <span className="logo-e large-e">E</span>
            </div>
            {!collapsed && <h6 className="mb-0 text-uppercase fw-semibold">Menu</h6>}
          </div>
          <div className="d-flex align-items-center gap-1">
            <button
              className="btn btn-sm btn-outline-light no-glow"
              onClick={() => setCollapsed((c) => !c)}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {collapsed ? "›" : "‹"}
            </button>
          </div>
        </div>

        <nav className="nav flex-column mt-3 px-1 gap-1">
          {items.map((it) => (
            <NavLink
              key={it.to}
              to={it.to}
              className={({ isActive }) => `nav-link sidebar-link d-flex align-items-center gap-2 px-2 py-2 text-white ${isActive || location.pathname === it.to ? 'active' : ''}`}
                  title={it.label}
                  aria-current={location.pathname === it.to ? 'page' : undefined}
                  tabIndex={0}
            >
              <div className="icon-wrapper d-flex align-items-center justify-content-center" style={{ width: 36, height: 36 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="8" stroke="#cbd5e1" strokeWidth="1.2" />
                </svg>
              </div>
              {!collapsed && <span className="flex-grow-1">{it.label}</span>}
              {(location.pathname === it.to || location.pathname.startsWith(it.to + '/')) && !collapsed && (
                <span className="ms-auto badge bg-transparent status-indicator" />
              )}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Mobile slide-in sidebar */}
      <div className={`mobile-sidebar bg-dark text-white ${openMobile ? "open" : ""} d-md-none`}>
        <div className="p-3">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="text-uppercase fw-semibold mb-0">Menu</h5>
            <button className="btn btn-outline-light btn-sm" onClick={() => setOpenMobile(false)} aria-label="Close menu">
              ✕
            </button>
          </div>
          <nav className="nav flex-column gap-2">
            {items.map((it) => (
              <NavLink key={it.to} className="nav-link sidebar-link text-white" to={it.to} onClick={() => setOpenMobile(false)}>
                {it.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>

      {/* Overlay for mobile when open */}
      {openMobile && <div className="mobile-overlay d-md-none" onClick={() => setOpenMobile(false)} />}
    </>
  );
};

export default Sidebar;

