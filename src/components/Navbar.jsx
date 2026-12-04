import { LayoutDashboard, PlusCircle, History, PieChart, Wallet } from "lucide-react";

export default function Navbar({ activeTab, setActiveTab }) {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
    { id: "add", label: "Registrar", icon: <PlusCircle size={18} /> },
    { id: "history", label: "Historial", icon: <History size={18} /> },
    { id: "budgets", label: "Presupuestos", icon: <PieChart size={18} /> }
  ];

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Wallet size={24} />
        <span>FinanzApp</span>
      </div>
      <div className="nav-links">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`nav-btn ${activeTab === item.id ? "active" : ""}`}
            onClick={() => setActiveTab(item.id)}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}