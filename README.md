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
