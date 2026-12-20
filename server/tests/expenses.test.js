require('dotenv').config({ quiet: true });
const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');
const Expense = require('../models/Expense');

beforeAll(async () => {
  const uri = process.env.MONGO_URI_TEST;
  // Safety: never run tests against the real database
  if (!uri || uri === process.env.MONGO_URI) {
    throw new Error('Set MONGO_URI_TEST to a different database than MONGO_URI');
  }
  await mongoose.connect(uri);
});

afterEach(async () => {
  await Expense.deleteMany({});
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

describe('POST /api/expenses', () => {
  it('creates a valid expense', async () => {
    const res = await request(app)
      .post('/api/expenses')
      .send({ title: 'Coffee', amount: 120, category: 'Food' });
    expect(res.status).toBe(201);
    expect(res.body.title).toBe('Coffee');
    expect(await Expense.countDocuments()).toBe(1);
  });

  it('rejects a negative amount', async () => {
    const res = await request(app)
      .post('/api/expenses')
      .send({ title: 'Bad', amount: -5 });
    expect(res.status).toBe(400);
    expect(res.body.errors).toContain('Amount must be greater than 0');
  });

  it('rejects a missing title', async () => {
    const res = await request(app).post('/api/expenses').send({ amount: 50 });
    expect(res.status).toBe(400);
    expect(res.body.errors).toContain('Title is required');
  });
});

describe('GET /api/expenses', () => {
  beforeEach(async () => {
    await Expense.create([
      { title: 'Lunch', amount: 100, category: 'Food' },
      { title: 'Bus', amount: 40, category: 'Transport' },
    ]);
  });

  it('returns all expenses with a total', async () => {
    const res = await request(app).get('/api/expenses');
    expect(res.status).toBe(200);
    expect(res.body.count).toBe(2);
    expect(res.body.total).toBe(140);
  });

  it('filters by category', async () => {
    const res = await request(app).get('/api/expenses?category=Food');
    expect(res.body.count).toBe(1);
    expect(res.body.expenses[0].title).toBe('Lunch');
  });

  it('handles special characters in search', async () => {
    const res = await request(app).get('/api/expenses?search=(');
    expect(res.status).toBe(200);
  });
});

describe('PUT and DELETE /api/expenses/:id', () => {
  it('updates an expense', async () => {
    const exp = await Expense.create({ title: 'Tea', amount: 20 });
    const res = await request(app).put(`/api/expenses/${exp._id}`).send({ amount: 30 });
    expect(res.status).toBe(200);
    expect(res.body.amount).toBe(30);
  });

  it('deletes an expense, then returns 404 on a repeat', async () => {
    const exp = await Expense.create({ title: 'Tea', amount: 20 });
    const first = await request(app).delete(`/api/expenses/${exp._id}`);
    expect(first.status).toBe(200);
    const second = await request(app).delete(`/api/expenses/${exp._id}`);
    expect(second.status).toBe(404);
  });

  it('returns 400 for an invalid id', async () => {
    const res = await request(app).delete('/api/expenses/123');
    expect(res.status).toBe(400);
  });
});
