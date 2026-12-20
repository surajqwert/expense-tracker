const ICONS = { Food: '🍔', Transport: '🚌', Bills: '🧾', Shopping: '🛍️', Health: '💊', Other: '📦' };

export default function Stats({ total, count, summary }) {
  const top = summary[0]?._id;

  return (
    <div className="stats">
      <div className="stat">
        <div className="stat-icon">💸</div>
        <div>
          <div className="stat-label">Total (view)</div>
          <div className="stat-value">₹{total.toFixed(2)}</div>
        </div>
      </div>
      <div className="stat">
        <div className="stat-icon">🧮</div>
        <div>
          <div className="stat-label">Expenses</div>
          <div className="stat-value">{count}</div>
        </div>
      </div>
      <div className="stat">
        <div className="stat-icon">{top ? ICONS[top] : '🏆'}</div>
        <div>
          <div className="stat-label">Top category</div>
          <div className="stat-value">{top || '-'}</div>
        </div>
      </div>
    </div>
  );
}
