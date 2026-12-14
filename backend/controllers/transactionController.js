import Transaction from "../models/Transaction.js";

export async function getTransactions(req, res, next) {
  try {
    const { type, category, search, month } = req.query;
    const filter = {};
    if (type && ["income", "expense"].includes(type)) filter.type = type;
    if (category) filter.category = category;
    if (search) filter.title = { $regex: search, $options: "i" };
    if (month) {
      const start = new Date(`${month}-01T00:00:00`);
      const end = new Date(start);
      end.setMonth(end.getMonth() + 1);
      filter.date = { $gte: start, $lt: end };
    }
    const transactions = await Transaction.find(filter).sort({ date: -1, createdAt: -1 });
    res.json({ success: true, count: transactions.length, data: transactions });
  } catch (error) { next(error); }
}

export async function createTransaction(req, res, next) {
  try {
    const { title, amount, type, category, date, note } = req.body;
    if (!title?.trim() || !amount || Number(amount) <= 0 || !["income", "expense"].includes(type)) {
      return res.status(400).json({ success: false, message: "Enter a title, a positive amount and a valid type." });
    }
    const transaction = await Transaction.create({ title, amount: Number(amount), type, category, date: date || new Date(), note });
    res.status(201).json({ success: true, data: transaction });
  } catch (error) { next(error); }
}

export async function updateTransaction(req, res, next) {
  try {
    const transaction = await Transaction.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!transaction) return res.status(404).json({ success: false, message: "Transaction not found" });
    res.json({ success: true, data: transaction });
  } catch (error) { next(error); }
}

export async function deleteTransaction(req, res, next) {
  try {
    const transaction = await Transaction.findByIdAndDelete(req.params.id);
    if (!transaction) return res.status(404).json({ success: false, message: "Transaction not found" });
    res.json({ success: true, message: "Transaction deleted" });
  } catch (error) { next(error); }
}

export async function getSummary(req, res, next) {
  try {
    const transactions = await Transaction.find();
    const income = transactions.filter(item => item.type === "income").reduce((sum, item) => sum + item.amount, 0);
    const expense = transactions.filter(item => item.type === "expense").reduce((sum, item) => sum + item.amount, 0);
    const categoryTotals = {};
    transactions.filter(item => item.type === "expense").forEach(item => {
      categoryTotals[item.category] = (categoryTotals[item.category] || 0) + item.amount;
    });
    const monthly = {};
    transactions.forEach(item => {
      const key = new Date(item.date).toLocaleString("en-US", { month: "short", year: "numeric" });
      monthly[key] ||= { month: key, income: 0, expense: 0 };
      monthly[key][item.type] += item.amount;
    });
    res.json({
      success: true,
      data: {
        income, expense, balance: income - expense,
        categoryTotals: Object.entries(categoryTotals).map(([name, value]) => ({ name, value })),
        monthly: Object.values(monthly).slice(-6)
      }
    });
  } catch (error) { next(error); }
}