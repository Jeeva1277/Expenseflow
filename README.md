<<<<<<< HEAD
# ExpenseFlow — MERN Personal Expense Tracker

ExpenseFlow is a responsive personal finance dashboard built with React, Express, Node.js and MongoDB. It supports transaction CRUD, income/expense summaries, category breakdowns and monthly cash-flow charts.

## Features
- Dashboard with balance, income and expense totals
- Create, edit, delete and list transactions
- Search transactions and filter by income/expense
- Category-based spending breakdown
- Monthly income vs expense chart
- MongoDB persistence through Mongoose
- Responsive layout for desktop, tablet and mobile

## Requirements
- Node.js 18+
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## Setup

### 1. Backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env` and update `MONGODB_URI` if needed.
```bash
npm run dev
```
Backend runs at `http://localhost:5000`.

### 2. Frontend
Open a second terminal:
```bash
cd frontend
npm install
```
Copy `.env.example` to `.env` if you need a custom API URL.
```bash
npm run dev
```
Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## API
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | API health check |
| GET | `/api/transactions` | List transactions |
| GET | `/api/transactions/summary` | Dashboard and chart summary |
| POST | `/api/transactions` | Create transaction |
| PUT | `/api/transactions/:id` | Update transaction |
| DELETE | `/api/transactions/:id` | Delete transaction |

Optional list query parameters: `type`, `category`, `search`, `month` (`YYYY-MM`).

## Notes
- This is a portfolio/demo application, not a banking product.
- Currency is displayed in Indian Rupees (INR).
- Dashboard totals are calculated from all saved transactions.
- The first run starts with an empty database. Add transactions to populate the charts.
=======
ExpenseFlow – Personal Expense Tracker

ExpenseFlow is a full-stack personal finance management application built using the MERN stack. It helps users track income and expenses, manage transactions, and understand their spending habits through an interactive dashboard.

Features

- Add, edit, and delete transactions.
- Track income and expenses.
- Categorize financial transactions.
- View total income, expenses, and balance.
- Interactive charts for financial analysis.
- Search and filter transactions.
- Responsive user interface.

Tech Stack

Frontend: React.js, Vite, CSS
Backend: Node.js, Express.js
Database: MongoDB
Charts: Recharts
API: Axios

Project Structure

ExpenseFlow/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
│
├── README.md
└── .gitignore

Installation and Setup

1. Clone Repository

git clone YOUR_REPOSITORY_URL
cd ExpenseFlow

2. Backend Setup

cd backend
npm install

Configure your MongoDB connection in the ".env" file using ".env.example" as a reference.

Start the backend:

npm run dev

3. Frontend Setup

Open another terminal:

cd frontend
npm install
npm run dev

Open the application at:

http://localhost:5173

Project Objective

The main objective of ExpenseFlow is to simplify personal financial management by providing an organized platform to record transactions, monitor spending, and visualize financial activities.

Author

Jeeva N

---

ExpenseFlow – Track Smart. Spend Better.
>>>>>>> 17cd5de4e074642bdba2997c7d2a6f473ad433d1
