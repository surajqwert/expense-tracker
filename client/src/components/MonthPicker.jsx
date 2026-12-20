const pad = (n) => String(n).padStart(2, '0');

const shiftMonth = (value, delta) => {
  const now = new Date();
  const [y, m] = value ? value.split('-').map(Number) : [now.getFullYear(), now.getMonth() + 1];
  const d = new Date(y, m - 1 + delta, 1);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
};

const labelFor = (value) => {
  const [y, m] = value.split('-').map(Number);
  return new Date(y, m - 1, 1).toLocaleString('en-US', { month: 'long', year: 'numeric' });
};

export default function MonthPicker({ value, onChange }) {
  const thisMonth = () => {
    const now = new Date();
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}`;
  };

  return (
    <div className="month-picker">
      <button type="button" className="arrow" aria-label="Previous month"
        onClick={() => onChange(shiftMonth(value, -1))}>‹</button>
      <span className="month-label">{value ? labelFor(value) : 'All time'}</span>
      <button type="button" className="arrow" aria-label="Next month"
        onClick={() => onChange(shiftMonth(value, 1))}>›</button>
      <button type="button" className={`all ${value ? '' : 'active'}`}
        onClick={() => onChange(value ? '' : thisMonth())}>
        {value ? 'All time' : 'This month'}
      </button>
    </div>
  );
}
