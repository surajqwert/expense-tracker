import { useState, useEffect } from 'react';

export const CATEGORIES = ['Food', 'Transport', 'Bills', 'Shopping', 'Health', 'Other'];

const emptyForm = () => ({
  title: '',
  amount: '',
  category: 'Food',
  date: new Date().toISOString().slice(0, 10),
  note: '',
});

export default function ExpenseForm({ editing, onSubmit, onCancel, errors, saving }) {
  const [form, setForm] = useState(emptyForm());

  useEffect(() => {
    if (editing) {
      setForm({
        title: editing.title,
        amount: editing.amount,
        category: editing.category,
        date: editing.date.slice(0, 10),
        note: editing.note || '',
      });
    } else {
      setForm(emptyForm());
    }
  }, [editing]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await onSubmit({ ...form, amount: Number(form.amount) });
    if (ok) setForm(emptyForm());
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>{editing ? '✏️ Edit expense' : '➕ Add expense'}</h2>

      {errors.length > 0 && (
        <ul className="errors">
          {errors.map((msg) => (
            <li key={msg}>{msg}</li>
          ))}
        </ul>
      )}

      <div className="field">
        <label htmlFor="title">Title</label>
        <input id="title" name="title" placeholder="e.g. Lunch with team" value={form.title} onChange={handleChange} />
      </div>

      <div className="two-col">
        <div className="field">
          <label htmlFor="amount">Amount (₹)</label>
          <input id="amount" name="amount" type="number" step="0.01" placeholder="0.00"
            value={form.amount} onChange={handleChange} />
        </div>
        <div className="field">
          <label htmlFor="category">Category</label>
          <select id="category" name="category" value={form.category} onChange={handleChange}>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="date">Date</label>
        <input id="date" name="date" type="date" value={form.date} onChange={handleChange} />
      </div>

      <div className="field">
        <label htmlFor="note">Note</label>
        <textarea id="note" name="note" placeholder="Optional details" value={form.note} onChange={handleChange} />
      </div>

      <div className="row">
        <button type="submit" disabled={saving}>
          {saving ? 'Saving...' : editing ? 'Update expense' : 'Add expense'}
        </button>
        {editing && (
          <button type="button" className="secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
