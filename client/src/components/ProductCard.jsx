const ProductCard = ({ product, onAdd }) => {
  return (
    <div className="card product-card elevated bg-white" style={{ transitionProperty: "transform, box-shadow" }}>
      <div className="product-image">
        {product.image ? (
          <img src={product.image} alt={product.name} />
        ) : (
          <div className="bg-light d-flex align-items-center justify-content-center" style={{height: '100%'}}>No Image</div>
        )}
      </div>

      <div className="card-body d-flex flex-column p-3">
        <h5 className="product-title">{product.name}</h5>

        <div className="product-desc text-muted">{product.description}</div>

        <div className="product-actions d-flex justify-content-between align-items-center mt-3">
          <span className="fw-bold text-lg">${product.price}</span>
          {onAdd ? (
            <button className="btn btn-primary btn-sm btn-glow action-btn" onClick={() => onAdd(product._id)}>
              Add to Cart
            </button>
          ) : (
            <button className="btn btn-outline-secondary btn-sm action-btn" disabled>
              View
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

