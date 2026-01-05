import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState, useRef, useEffect } from "react";
import AdminCartModal from "./AdminCartModal";
import { useLocation } from "react-router-dom";

const Logo = () => (
  <div className="d-flex align-items-center gap-2">
    <div className="logo-mark rounded-md shadow-sm d-flex align-items-center justify-content-center bg-primary text-white" style={{ width: 36, height: 36 }}>
      <span className="logo-e fw-bold fs-5">E</span>
    </div>
    <span className="fw-bold navbar-brand mb-0 ms-1 nav-brand-text">E-Store</span>
  </div>
);

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showAdminCart, setShowAdminCart] = useState(false);
  const [openProfile, setOpenProfile] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const profileRef = useRef(null);

  // Profile dropdown باہر کلک کرنے پر بند کرنے کے لیے
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setOpenProfile(false);
      }
    };

    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setOpenProfile(false);
        setShowMobileSearch(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  // Logout فنکشن — اب یہ ٹھیک سے کام کرے گا
  const handleLogout = async () => {
    try {
      console.log("Logout clicked — starting logout process");
      await logout(); // اگر آپ کا logout async ہے تو await ضروری ہے
      console.log("Logout successful — redirecting to login");
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout میں خرابی آئی:", error);
      // اگر backend error بھی ہو تو بھی یوزر کو login پر بھیج دیں
      navigate("/login", { replace: true });
    }
  };

  return (
    <>
      <nav className="navbar-modern px-3 py-2 d-flex align-items-center justify-content-between shadow-sm bg-white position-relative" style={{ height: 64 }}>
        {/* Left: Logo + Hamburger */}
        <div className="d-flex align-items-center gap-3">
          <button
            className="btn btn-ghost p-2 d-md-none"
            onClick={() => window.dispatchEvent(new CustomEvent("toggleSidebar"))}
            aria-label="Toggle sidebar"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M4 6h16M4 12h16M4 18h16" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>

          <Link to="/" className="text-decoration-none">
            <Logo />
          </Link>
        </div>

        {/* Desktop Search — Center */}
        <div className="d-none d-md-flex flex-grow-1 mx-4 max-w-600">
          <SearchBox />
        </div>

        {/* Right Icons & Profile */}
        <div className="d-flex align-items-center gap-3">
          {/* Mobile Search Button */}
          <button
            className="btn btn-ghost p-2 d-md-none"
            onClick={() => setShowMobileSearch(true)}
            aria-label="Open search"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <circle cx="11" cy="11" r="7" strokeWidth="1.8" />
              <path d="M21 21l-4.35-4.35" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>

          {/* removed unused notifications icon to keep toolbar clean */}

          {/* Cart or Admin Cart */}
          {user?.role !== "admin" && (
            <Link to="/cart" className="btn btn-ghost p-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M6 6h15l-1.5 9h-13L4 4H2" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </Link>
          )}

          {user?.role === "admin" && (
            <button className="btn btn-ghost px-3 py-2 small" onClick={() => setShowAdminCart(true)}>
              Admin Cart
            </button>
          )}

          {/* User Logged In */}
          {user ? (
            <div className="dropdown d-flex align-items-center" ref={profileRef}>
              <div className="d-flex align-items-center gap-2">
                <button
                  className="btn btn-ghost d-flex align-items-center gap-2"
                  onClick={() => setOpenProfile(!openProfile)}
                  aria-expanded={openProfile}
                  aria-label="Account menu"
                >
                  <div
                    className="avatar rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
                    style={{ width: 36, height: 36, fontSize: "14px" }}
                  >
                    {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                  </div>
                  <span className="d-none d-lg-inline">{user.name || "Account"}</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M6 9l6 6 6-6" strokeWidth="2" />
                  </svg>
                </button>

                {/* Visible logout button for clarity */}
                <button
                  className="btn btn-sm btn-outline-danger align-self-center"
                  onClick={handleLogout}
                  aria-label="Logout"
                  title="Logout"
                >
                  Logout
                </button>
              </div>

              {openProfile && (
                <div className="dropdown-menu dropdown-menu-end shadow mt-2 p-2" style={{ minWidth: 220 }}>
                  <div className="px-3 py-2 border-bottom">
                    <div className="fw-bold">{user.name}</div>
                    {user.email && <div className="text-muted small">{user.email}</div>}
                  </div>
                  <Link to="/profile" className="dropdown-item py-2">Profile</Link>
                  <Link to="/orders" className="dropdown-item py-2">My Orders</Link>
                  <hr className="dropdown-divider my-2" />
                  <button onClick={() => { setOpenProfile(false); handleLogout(); }} className="dropdown-item text-danger py-2">
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Guest User */
            <div className="d-flex gap-2">
              <Link to="/login" className="btn btn-outline-primary btn-sm">Login</Link>
              <Link to="/signup" className="btn btn-primary btn-sm">Sign Up</Link>
            </div>
          )}
        </div>
      </nav>

      {/* Mobile Search Overlay */}
      {showMobileSearch && (
        <div className="position-fixed top-0 start-0 end-0 bg-white shadow-lg d-md-none" style={{ zIndex: 1050, paddingTop: "env(safe-area-inset-top)" }}>
          <div className="p-3 border-bottom d-flex align-items-center gap-3">
            <button
              onClick={() => setShowMobileSearch(false)}
              className="btn btn-ghost p-2"
              aria-label="Close search"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M18 6L6 18M6 6l12 12" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            <SearchBox autoFocus onClose={() => setShowMobileSearch(false)} />
          </div>
        </div>
      )}

      <AdminCartModal open={showAdminCart} onClose={() => setShowAdminCart(false)} />
    </>
  );
};

const SearchBox = ({ autoFocus = false, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const initialTerm = params.get("q") || "";
  const [term, setTerm] = useState(initialTerm);

  const performSearch = (value) => {
    const query = (value || "").trim();
    if (!query) {
      navigate("/");
    } else {
      navigate(`/?q=${encodeURIComponent(query)}`);
    }
    onClose?.();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    performSearch(term);
  };

  return (
    <form onSubmit={handleSubmit} className="w-100">
      <div className="input-group">
        <span className="input-group-text bg-transparent border-0 text-muted">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="11" cy="11" r="7" strokeWidth="1.6" />
            <path d="M21 21l-4.35-4.35" strokeWidth="1.6" />
          </svg>
        </span>
        <input
          type="text"
          autoFocus={autoFocus}
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          className="form-control border-0 shadow-none"
          placeholder="Search products, orders..."
          style={{ paddingLeft: 0 }}
        />
        {onClose && (
          <button type="button" className="btn btn-close" onClick={onClose} aria-label="Close"></button>
        )}
      </div>
    </form>
  );
};

export default Navbar;