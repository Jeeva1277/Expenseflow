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
