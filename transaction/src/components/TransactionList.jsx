import "./css/TransactionList.css"

function TransactionList({ title, items, onSelect }) {
  return (
    <div className="container">
     <div className="title">
      <h3>{title}</h3>
      </div>
      {items.length === 0 && <p className="noItems">No items yet</p>}

      {items.map((t) => (
        <div
        className="transaction"
          key={t.id}
          onClick={() => onSelect && onSelect(t)}
          style={{
            cursor: onSelect ? "pointer" : "default",
            marginBottom: "8px",
          }}
        >
            {t.name} (${t.price})
        </div>
      ))}
    </div>
  );
}

export default TransactionList;
