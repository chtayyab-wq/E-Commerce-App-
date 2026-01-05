const DashboardTable = ({ data }) => {
  return (
    <div className="table-responsive">
      <table className="table table-striped align-middle">
        <thead className="table-light">
          <tr>
            <th>User</th>
            <th>Email</th>
            <th>Product</th>
            <th>Qty</th>
            <th>Added</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={`${row.user.email}-${idx}`}>
              <td>{row.user.name}</td>
              <td>{row.user.email}</td>
              <td>{row.product?.name}</td>
              <td>{row.quantity}</td>
              <td>{new Date(row.addedAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DashboardTable;

