<div align="center">

# 💰 Expense Tracker

**A full-stack MERN app to track, filter and understand your spending.**

![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Tests](https://img.shields.io/badge/tests-9%20passing-brightgreen)

[🎥 Watch the demo](TODO-demo-link) · [🐛 Report a bug](https://github.com/surajqwert/expense-tracker/issues)

<img src="docs/light.png" alt="Light mode" width="48%" />
<img src="docs/dark.png" alt="Dark mode" width="48%" />

</div>

---

## 📌 Problem it solves

Tracking everyday spending in notes or memory makes it hard to see where money goes.
This app lets you record expenses in seconds, filter them by category, month or keyword,
and see totals and a per-category breakdown at a glance.

## ✨ Features

| Feature | Details |
|---|---|
| Full CRUD | Add, view, edit and delete expenses |
| Smart filters | Search by title, filter by category, browse by month |
| Live summary | Total, expense count, top category and per-category bars |
| Validation | Server-side (Mongoose) with clear messages shown in the UI |
| Error handling | Central Express error handler, loading and empty states |
| Dark / light mode | Remembers your choice, follows system theme first |
| Tested | 9 automated API tests on a separate test database |

## 🛠️ Tech stack

| Layer | Technology |
|---|---|
| Database | MongoDB Atlas, Mongoose |
| Backend | Node.js, Express 5 |
| Frontend | React (Vite), Axios |
| Testing | Jest, Supertest |
| Tooling | Nodemon, Code0 (VS Code AI extension) |

## 🏗️ Architecture

```mermaid
flowchart LR
  A[React UI] -->|Axios HTTP| B[Express routes]
  B --> C[Controllers]
  C --> D[Mongoose model]
  D --> E[(MongoDB Atlas)]
  C -.errors.-> F[Error handler middleware]
```

```
expense-tracker/
├── client/                 # React app (Vite)
│   └── src/
│       ├── components/     # ExpenseForm, ExpenseList, FilterBar, MonthPicker, Stats, Summary
│       ├── services/api.js # Axios API helper
│       └── App.jsx         # State, data fetching, theme
├── server/
│   ├── config/db.js        # MongoDB connection
│   ├── models/Expense.js   # Schema and validation
│   ├── controllers/        # Business logic
│   ├── routes/             # API endpoints
│   ├── middleware/         # Error handling
│   ├── tests/              # Jest + Supertest
│   ├── app.js              # Express app (importable for tests)
│   └── server.js           # Starts the server
└── docs/                   # Screenshots
```

**Request flow:** the user submits the form → React calls the API with Axios → the Express route
passes it to a controller → Mongoose validates and saves to MongoDB → JSON comes back and the UI refetches.

### API endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/expenses?category=&month=YYYY-MM&search=` | List expenses with total |
| POST | `/api/expenses` | Create an expense |
| PUT | `/api/expenses/:id` | Update an expense |
| DELETE | `/api/expenses/:id` | Delete an expense |
| GET | `/api/expenses/summary` | Totals per category |

## 🚀 Setup and installation

**Prerequisites:** Node.js 18+ and a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster.

```bash
git clone https://github.com/surajqwert/expense-tracker.git
cd expense-tracker

# Backend
cd server
npm install
cp .env.example .env     # then fill in your own MongoDB values

# Frontend
cd ../client
npm install
```

`server/.env` needs:

```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/expense-tracker
MONGO_URI_TEST=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/expense-tracker-test
```

## ▶️ Run the app

Use two terminals:

```bash
# Terminal 1
cd server && npm run dev      # http://localhost:5000

# Terminal 2
cd client && npm run dev      # http://localhost:5173
```

## 🧪 Testing

```bash
cd server && npm test
```

9 tests cover creating, validating, filtering, updating and deleting expenses, plus bad IDs and
special characters in search. Tests run against a **separate database** (`MONGO_URI_TEST`)
and refuse to run if it matches the real one.

## 📸 Screenshots

| Validation errors | Filtered view |
|---|---|
| ![Validation](docs/validation-error.png) | ![Filtered](docs/filtered.png) |

🎥 **Demo video:** TODO-demo-link

## 🤖 AI development experience (Code0)

I used the Code0 VS Code extension to explain code, review, test and debug. I treated its output as
a draft: I ran everything myself and fixed what was wrong.

<details>
<summary><b>Task 1: TODO title (for example, understanding data refetching)</b></summary>

- **What I asked:** TODO
- **How it helped:** TODO
- **What I verified myself:** TODO
- **Outcome:** TODO
</details>

<details>
<summary><b>Task 2: TODO title (for example, reviewing the controller)</b></summary>

- **What I asked:** TODO
- **How it helped:** TODO
- **What I verified myself:** TODO
- **Outcome:** TODO
</details>

<details>
<summary><b>Task 3: TODO title (for example, writing API tests)</b></summary>

- **What I asked:** TODO
- **How it helped:** TODO
- **What I verified myself:** TODO
- **Outcome:** TODO
</details>

## 🐞 Bugs found and fixed

- **Regex search crash:** a test sent `?search=(` and the API returned 500 because user input went into a MongoDB regex. Fixed by escaping special characters.
- **Empty files:** blank `db.js` and `Expense.js` caused `connectDB is not a function`. Found by reading the stack trace and checking line counts.
- **Corrupted CSS:** a truncated paste broke `App.css` ("Unclosed block"). Fixed by rewriting the file in smaller parts.

## 🔒 Security

Secrets live only in `server/.env`, which is git-ignored. `.env.example` has placeholders only.
A database password that was accidentally exposed was rotated in Atlas.

## ⚠️ Known limitations

- No authentication (single-user)
- No pagination
- Currency is fixed to INR (₹)
- The summary by category is all-time and ignores the active filters
- Tests need a separate Atlas database

## 🔮 Future improvements

User login with JWT, pagination, CSV export, charts, and recurring expenses.

---

<div align="center">Built by <a href="https://github.com/surajqwert">Suraj Swain</a></div>