import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import productService from "../services/productService";
import cartService from "../services/cartService";
import ProductCard from "../components/ProductCard";
import { useAuth } from "../context/AuthContext";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const location = useLocation();
  const { user } = useAuth();

  useEffect(() => {
    productService.getProducts().then((data) => {
      setProducts(data || []);
    }).catch(console.error);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = (params.get("q") || "").trim().toLowerCase();
    if (!q) {
      setFiltered(products);
      return;
    }
    const results = products.filter((p) => {
      const title = (p.name || p.title || "").toString().toLowerCase();
      const desc = (p.description || "").toString().toLowerCase();
      return title.includes(q) || desc.includes(q);
    });
    setFiltered(results);
  }, [products, location.search]);

  const addToCart = async (productId) => {
    if (!user) return alert("Login to add items");
    await cartService.addToCart(productId, 1);
    alert("Added to cart");
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 className="fw-bold">Products</h2>
          <p className="text-muted">Browse our catalog and add to your cart.</p>
        </div>
      </div>
      <div className="row g-3">
        {filtered.length === 0 ? (
          <div className="col-12">
            <div className="p-4 bg-transparent border rounded text-center text-muted">No products found.</div>
          </div>
        ) : (
          filtered.map((product) => (
            <div className="col-12 col-md-4 col-lg-3" key={product._id}>
              <ProductCard product={product} onAdd={addToCart} />
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Home;

