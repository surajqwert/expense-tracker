import { useState, useEffect, useCallback } from 'react';
import {
  getExpenses, createExpense, updateExpense, deleteExpense, getSummary, getErrorMessages,
} from './services/api';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import FilterBar from './components/FilterBar';
import Summary from './components/Summary';
import Stats from './components/Stats';
import './App.css';

const getInitialTheme = () => {
  try {
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
  } catch {
    /* ignore */
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [expenses, setExpenses] = useState([]);
  const [total, setTotal] = useState(0);
  const [summary, setSummary] = useState([]);
  const [filters, setFilters] = useState({ search: '', category: '', month: '' });
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formErrors, setFormErrors] = useState([]);
  const [pageError, setPageError] = useState('');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  const load = useCallback(async () => {
    setLoading(true);
    setPageError('');
    try {
      const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v));
      const [data, sum] = await Promise.all([getExpenses(params), getSummary()]);
      setExpenses(data.expenses);
      setTotal(data.total);
      setSummary(sum);
    } catch (err) {
      setPageError(getErrorMessages(err)[0]);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    load();
  }, [load]);

  const handleSubmit = async (data) => {
    setSaving(true);
    setFormErrors([]);
    try {
      if (editing) {
        await updateExpense(editing._id, data);
        setEditing(null);
      } else {
        await createExpense(data);
      }
      await load();
      return true;
    } catch (err) {
      setFormErrors(getErrorMessages(err));
      return false;
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (expense) => {
    if (!window.confirm(`Delete "${expense.title}"?`)) return;
    try {
      await deleteExpense(expense._id);
      if (editing?._id === expense._id) setEditing(null);
      await load();
    } catch (err) {
      setPageError(getErrorMessages(err)[0]);
    }
  };

  return (
    <div className="container">
      <header className="hero">
        <div>
          <h1>💰 Expense Tracker</h1>
          <p>Track, filter and understand your spending</p>
        </div>
        <button
          className="theme-toggle"
          aria-label="Toggle dark mode"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </header>

      {pageError && <p className="errors">{pageError}</p>}

      <div className="layout">
        <aside>
          <ExpenseForm
            editing={editing}
            onSubmit={handleSubmit}
            onCancel={() => { setEditing(null); setFormErrors([]); }}
            errors={formErrors}
            saving={saving}
          />
          <Summary summary={summary} />
        </aside>

        <main>
          <Stats total={total} count={expenses.length} summary={summary} />
          <FilterBar filters={filters} onChange={setFilters} />
          {loading ? (
            <div className="empty">Loading...</div>
          ) : (
            <ExpenseList expenses={expenses} onEdit={setEditing} onDelete={handleDelete} />
          )}
        </main>
      </div>
    </div>
  );
}
