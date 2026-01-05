const CartTable = ({ items, onUpdate, onRemove }) => {
  return (
    <div className="table-responsive">
      <table className="table table-bordered align-middle">
        <thead className="table-light">
          <tr>
            <th>Product</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Total</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.product._id}>
              <td>{item.product.name}</td>
              <td style={{ maxWidth: 120 }}>
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) => onUpdate(item.product._id, Number(e.target.value))}
                  className="form-control"
                />
              </td>
              <td>${item.product.price}</td>
              <td>${(item.product.price * item.quantity).toFixed(2)}</td>
              <td>
                <button className="btn btn-sm btn-danger" onClick={() => onRemove(item.product._id)}>
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CartTable;

