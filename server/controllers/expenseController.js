const Expense = require('../models/Expense');

// GET /api/expenses?category=Food&month=2026-12&search=coffee
exports.getExpenses = async (req, res) => {
  const { category, month, search } = req.query;
  const filter = {};

  if (category) filter.category = category;
  if (search) filter.title = { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
  if (month) {
    const [y, m] = month.split('-').map(Number);
    filter.date = { $gte: new Date(y, m - 1, 1), $lt: new Date(y, m, 1) };
  }

  const expenses = await Expense.find(filter).sort({ date: -1 });
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  res.json({ count: expenses.length, total, expenses });
};

// POST /api/expenses
exports.createExpense = async (req, res) => {
  const expense = await Expense.create(req.body);
  res.status(201).json(expense);
};

// PUT /api/expenses/:id
exports.updateExpense = async (req, res) => {
  const expense = await Expense.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!expense) return res.status(404).json({ message: 'Expense not found' });
  res.json(expense);
};

// DELETE /api/expenses/:id
exports.deleteExpense = async (req, res) => {
  const expense = await Expense.findByIdAndDelete(req.params.id);
  if (!expense) return res.status(404).json({ message: 'Expense not found' });
  res.json({ message: 'Expense deleted' });
};

// GET /api/expenses/summary -> total per category
exports.getSummary = async (req, res) => {
  const summary = await Expense.aggregate([
    { $group: { _id: '$category', total: { $sum: '$amount' }, count: { $sum: 1 } } },
    { $sort: { total: -1 } },
  ]);
  res.json(summary);
};