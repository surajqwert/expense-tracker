import { CATEGORIES } from './ExpenseForm';
import MonthPicker from './MonthPicker';

export default function FilterBar({ filters, onChange }) {
  const set = (e) => onChange({ ...filters, [e.target.name]: e.target.value });

  return (
    <div className="card filters">
      <input className="search" name="search" placeholder="🔎 Search expenses..."
        value={filters.search} onChange={set} />
      <select className="cat" name="category" value={filters.category} onChange={set}>
        <option value="">All categories</option>
        {CATEGORIES.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>
      <MonthPicker value={filters.month} onChange={(month) => onChange({ ...filters, month })} />
      <button type="button" className="secondary"
        onClick={() => onChange({ search: '', category: '', month: '' })}>
        Clear
      </button>
    </div>
  );
}
