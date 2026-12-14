import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowDownLeft, ArrowUpRight, Wallet, Plus, Search, Bell, CalendarDays, MoreHorizontal, Pencil, Trash2, TrendingUp, RefreshCw } from "lucide-react";
import Sidebar from "./components/Sidebar.jsx";
import TransactionModal from "./components/TransactionModal.jsx";
import { MonthlyChart, CategoryChart } from "./components/Charts.jsx";
import { getTransactions, getSummary, createTransaction, updateTransaction, deleteTransaction } from "./services/api.js";

const money = value => `₹${Number(value || 0).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
const dateText = value => new Date(value).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({ income: 0, expense: 0, balance: 0, categoryTotals: [], monthly: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const [tx, totals] = await Promise.all([getTransactions(), getSummary()]);
      setTransactions(tx.data.data);
      setSummary(totals.data.data);
      setError("");
    } catch {
      setError("Cannot connect to the API. Start the backend and check your MongoDB connection.");
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const visibleTransactions = useMemo(() => transactions.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || item.type === filter;
    return matchesSearch && matchesFilter;
  }), [transactions, search, filter]);

  const save = async data => {
    if (editing) await updateTransaction(editing._id, data);
    else await createTransaction(data);
    setEditing(null);
    await refresh();
  };

  const edit = item => { setEditing(item); setModalOpen(true); };
  const remove = async id => {
    if (window.confirm("Delete this transaction?")) { await deleteTransaction(id); refresh(); }
  };
  const openAdd = () => { setEditing(null); setModalOpen(true); };

  const table = <div className="table-card"><div className="table-top"><div><h3>Recent transactions</h3><p>Your latest money movements</p></div><button className="text-button" onClick={() => setPage("transactions")}>View all <span>→</span></button></div>
    {transactions.length ? <TransactionTable items={transactions.slice(0, 5)} onEdit={edit} onDelete={remove}/> : <EmptyState onAdd={openAdd}/>}
  </div>;

  return <div className="app-shell">
    <Sidebar page={page} setPage={setPage}/>
    <main className="main-content">
      <header className="topbar"><div><p className="breadcrumb">Workspace <span>/</span> {page[0].toUpperCase() + page.slice(1)}</p><h1>{page === "dashboard" ? "Good evening, Jeeva" : page === "transactions" ? "Transactions" : "Your analytics"}</h1><p className="subheading">{page === "dashboard" ? "Here's what's happening with your money today." : page === "transactions" ? "Keep track of every rupee coming in and going out." : "Understand your spending habits at a glance."}</p></div><div className="top-actions"><button className="icon-button notification"><Bell size={19}/><i/></button><div className="top-avatar">JD</div></div></header>
      {error && <div className="alert"><span>{error}</span><button onClick={refresh}><RefreshCw size={15}/> Retry</button></div>}
      {page === "dashboard" && <Dashboard summary={summary} transactions={transactions} table={table} onAdd={openAdd}/>}
      {page === "transactions" && <section className="page-section"><div className="section-toolbar"><div className="search-box"><Search size={17}/><input placeholder="Search transactions..." value={search} onChange={e => setSearch(e.target.value)}/></div><div className="toolbar-right"><select value={filter} onChange={e => setFilter(e.target.value)}><option value="all">All transactions</option><option value="income">Income</option><option value="expense">Expenses</option></select><button className="button-primary" onClick={openAdd}><Plus size={17}/> Add transaction</button></div></div><div className="table-card full-table"><div className="table-top"><div><h3>All transactions</h3><p>{visibleTransactions.length} records found</p></div></div>{visibleTransactions.length ? <TransactionTable items={visibleTransactions} onEdit={edit} onDelete={remove}/> : <EmptyState onAdd={openAdd}/>}</div></section>}
      {page === "analytics" && <section className="page-section"><div className="chart-grid analytics-grid"><div className="panel"><div className="panel-heading"><div><h3>Income vs expenses</h3><p>Monthly cash flow overview</p></div><span className="pill">Last 6 months</span></div><MonthlyChart data={summary.monthly}/></div><div className="panel"><div className="panel-heading"><div><h3>Spending by category</h3><p>Where your money goes</p></div></div><CategoryChart data={summary.categoryTotals}/></div></div><div className="summary-strip"><div><span>Total income</span><strong className="green-text">{money(summary.income)}</strong></div><div><span>Total expenses</span><strong className="purple-text">{money(summary.expense)}</strong></div><div><span>Net balance</span><strong>{money(summary.balance)}</strong></div></div></section>}
      <footer className="footer"><span>© 2026 ExpenseFlow</span><span>Made to make money feel simpler.</span></footer>
    </main>
    {loading && <div className="loading-bar"/>}
    <TransactionModal open={modalOpen} onClose={() => { setModalOpen(false); setEditing(null); }} onSave={save} editing={editing}/>
  </div>;
}

function Dashboard({ summary, transactions, table, onAdd }) {
  const cards = [
    { title: "Total balance", value: summary.balance, icon: Wallet, style: "balance-card", note: "Your current net balance" },
    { title: "Total income", value: summary.income, icon: ArrowDownLeft, style: "income-card", note: "Money received" },
    { title: "Total expenses", value: summary.expense, icon: ArrowUpRight, style: "expense-card", note: "Money spent" }
  ];
  return <section className="page-section">
    <div className="section-intro"><div><span className="date-label"><CalendarDays size={14}/> YOUR FINANCIAL SNAPSHOT</span><h2>Financial overview</h2></div><button className="button-primary" onClick={onAdd}><Plus size={17}/> Add transaction</button></div>
    <div className="stats-grid">{cards.map(card => <div className={`stat-card ${card.style}`} key={card.title}><div className="stat-top"><span>{card.title}</span><div className="stat-icon"><card.icon size={19}/></div></div><strong>{money(card.value)}</strong><small>{card.note}</small></div>)}</div>
    <div className="chart-grid"><div className="panel"><div className="panel-heading"><div><h3>Cash flow</h3><p>Income and expenses over time</p></div><div className="chart-key"><span><i className="key-income"/> Income</span><span><i className="key-expense"/> Expenses</span></div></div>{summary.monthly.length ? <MonthlyChart data={summary.monthly}/> : <div className="empty-chart">Add transactions to see your cash flow.</div>}</div><div className="panel"><div className="panel-heading"><div><h3>Spending breakdown</h3><p>Expenses by category</p></div><MoreHorizontal size={20} color="#9aa2b1"/></div><CategoryChart data={summary.categoryTotals}/></div></div>
    {table}
  </section>;
}

function TransactionTable({ items, onEdit, onDelete }) {
  return <div className="table-scroll"><table><thead><tr><th>TRANSACTION</th><th>CATEGORY</th><th>DATE</th><th>AMOUNT</th><th>TYPE</th><th></th></tr></thead><tbody>{items.map(item => <tr key={item._id}><td><div className="transaction-name"><div className={`transaction-symbol ${item.type}`}>{item.type === "income" ? <ArrowDownLeft size={17}/> : <ArrowUpRight size={17}/>}</div><div><strong>{item.title}</strong><small>{item.note || "—"}</small></div></div></td><td><span className="category-tag">{item.category}</span></td><td className="muted-cell">{dateText(item.date)}</td><td className={`amount-cell ${item.type}`}>{item.type === "income" ? "+" : "−"}{money(item.amount)}</td><td><span className={`type-badge ${item.type}`}>{item.type}</span></td><td><div className="row-actions"><button title="Edit" onClick={() => onEdit(item)}><Pencil size={15}/></button><button title="Delete" onClick={() => onDelete(item._id)}><Trash2 size={15}/></button></div></td></tr>)}</tbody></table></div>;
}

function EmptyState({ onAdd }) {
  return <div className="empty-state"><div className="empty-icon"><TrendingUp size={25}/></div><h3>No transactions yet</h3><p>Add your first income or expense to bring your dashboard to life.</p><button className="button-primary" onClick={onAdd}><Plus size={16}/> Add first transaction</button></div>;
}