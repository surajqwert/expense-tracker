export default function Summary({ summary }) {
  const grand = summary.reduce((sum, s) => sum + s.total, 0);

  return (
    <div className="card">
      <h2>📊 By category</h2>
      <span className="muted">All time · ₹{grand.toFixed(2)} total</span>
      {summary.length === 0 ? (
        <span className="muted">No data yet.</span>
      ) : (
        <ul className="plain">
          {summary.map((s) => (
            <li key={s._id}>
              <div className="bar-row">
                <span>{s._id} ({s.count})</span>
                <strong>₹{s.total.toFixed(2)}</strong>
              </div>
              <div className="bar">
                <div className="bar-fill" style={{ width: `${(s.total / grand) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
