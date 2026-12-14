import { useEffect, useState } from "react";
import { X } from "lucide-react";

const categories = ["Salary", "Food", "Transport", "Shopping", "Bills", "Health", "Education", "Entertainment", "Other"];
const empty = { title: "", amount: "", type: "expense", category: "Food", date: new Date().toISOString().slice(0, 10), note: "" };

export default function TransactionModal({ open, onClose, onSave, editing }) {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setForm(editing ? { ...editing, date: new Date(editing.date).toISOString().slice(0, 10) } : empty);
      setError("");
    }
  }, [open, editing]);

  if (!open) return null;
  const change = event => setForm({ ...form, [event.target.name]: event.target.value });
  const submit = async event => {
    event.preventDefault();
    if (!form.title.trim() || !form.amount || Number(form.amount) <= 0) {
      setError("Please enter a title and a valid amount.");
      return;
    }
    try { await onSave({ ...form, amount: Number(form.amount) }); onClose(); }
    catch (e) { setError(e.response?.data?.message || "Unable to save transaction."); }
  };

  return <div className="modal-backdrop" onMouseDown={onClose}>
    <form className="modal" onSubmit={submit} onMouseDown={e => e.stopPropagation()}>
      <div className="modal-heading"><div><p className="eyebrow">YOUR MONEY, YOUR WAY</p><h2>{editing ? "Edit transaction" : "Add transaction"}</h2></div><button type="button" className="icon-button" onClick={onClose}><X size={20} /></button></div>
      <div className="type-switch"><button type="button" className={form.type === "expense" ? "selected expense-selected" : ""} onClick={() => setForm({ ...form, type: "expense" })}>Expense</button><button type="button" className={form.type === "income" ? "selected income-selected" : ""} onClick={() => setForm({ ...form, type: "income" })}>Income</button></div>
      <label>Transaction name<input name="title" placeholder="e.g. Grocery shopping" value={form.title} onChange={change} /></label>
      <div className="form-row"><label>Amount (₹)<input name="amount" type="number" min="0.01" step="0.01" placeholder="0.00" value={form.amount} onChange={change} /></label><label>Date<input name="date" type="date" value={form.date} onChange={change} /></label></div>
      <label>Category<select name="category" value={form.category} onChange={change}>{categories.map(c => <option key={c}>{c}</option>)}</select></label>
      <label>Note <span className="optional">(optional)</span><textarea name="note" rows="3" placeholder="Add a little detail..." value={form.note} onChange={change} /></label>
      {error && <p className="form-error">{error}</p>}
      <div className="modal-actions"><button type="button" className="button-secondary" onClick={onClose}>Cancel</button><button className="button-primary" type="submit">{editing ? "Save changes" : "Add transaction"}</button></div>
    </form>
  </div>;
}