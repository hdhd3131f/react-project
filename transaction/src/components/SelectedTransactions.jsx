import "./css/SelectedTransactions.css";

function SelectedTransactions({ title, items , onClear , onComplete}) {
  const total = items.reduce((sum, t) => sum + Number(t.price), 0);
  return (
    <div className="container">
      <div className="title">
        <h3>{title}</h3>
      </div>
      {items.length === 0 && <p className="noItems">No selected items</p>}
      {items.map((t) => (
        <div className="transaction tran" key={t.id}>
          <div className="name">{t.name}</div>
          <div className="price"> ${t.price}</div>
        </div>
      ))}
      <div className="total">
        <div className="t">Total :</div>
        <div className="t-price">{total}$</div>
      </div>
      <div className="subtotal">
         <div className="s">SubTotal :</div>
        <div className="s-price">{total}$</div>
      </div>

    <div className="buttons bt">
      <button type="submit" onClick={onClear}>Clear</button>
      {total > 1 && (
  <button type="button" onClick={onComplete}>
    Complete
  </button>
)}
      </div>
    </div>
  );
}

export default SelectedTransactions;
