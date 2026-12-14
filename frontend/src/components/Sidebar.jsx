import { LayoutDashboard, ArrowLeftRight, ChartNoAxesCombined, Wallet, CircleHelp } from "lucide-react";

export default function Sidebar({ page, setPage }) {
  const items = [
    { id: "dashboard", label: "Overview", icon: LayoutDashboard },
    { id: "transactions", label: "Transactions", icon: ArrowLeftRight },
    { id: "analytics", label: "Analytics", icon: ChartNoAxesCombined }
  ];
  return <aside className="sidebar">
    <div className="brand"><div className="brand-mark"><Wallet size={21} /></div><span>expense<span className="brand-light">flow</span></span></div>
    <p className="nav-label">WORKSPACE</p>
    <nav>{items.map(item => <button key={item.id} className={`nav-item ${page === item.id ? "active" : ""}`} onClick={() => setPage(item.id)}><item.icon size={19} />{item.label}</button>)}</nav>
    <div className="sidebar-bottom"><div className="help-icon"><CircleHelp size={18} /></div><div><strong>Need a hand?</strong><small>Manage your money with ease.</small></div></div>
    <div className="profile"><div className="avatar">JD</div><div><strong>Jeeva</strong><small>Personal account</small></div><span className="profile-dot" /></div>
  </aside>;
}