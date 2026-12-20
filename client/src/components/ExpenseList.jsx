const ICONS = { Food: '🍔', Transport: '🚌', Bills: '🧾', Shopping: '🛍️', Health: '💊', Other: '📦' };

export default function ExpenseList({ expenses, onEdit, onDelete }) {
  if (expenses.length === 0) {
    return (
      <div className="empty">
        <span className="big-emoji">🪙</span>
        No expenses found. Add one or change your filters.
      </div>
    );
  }

  return (
    <ul className="list">
      {expenses.map((e, i) => (
        <li key={e._id} className="item" style={{ animationDelay: `${i * 40}ms` }}>
          <div className="item-left">
            <div className="icon">{ICONS[e.category] || '📦'}</div>
            <div>
              <div className="item-title">{e.title}</div>
              <div className="meta">
                <span className={`badge badge-${e.category}`}>{e.category}</span>
                <span>{new Date(e.date).toLocaleDateString()}</span>
              </div>
              {e.note && <span className="note">{e.note}</span>}
            </div>
          </div>
          <div className="item-right">
            <span className="amount">₹{e.amount.toFixed(2)}</span>
            <button className="secondary" onClick={() => onEdit(e)}>Edit</button>
            <button className="danger" onClick={() => onDelete(e)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
