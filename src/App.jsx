import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Dashboard from "./pages/Dashboard";
import AddTransaction from "./pages/AddTransaction";
import History from "./pages/History";
import Budgets from "./pages/Budgets";
import { INITIAL_TRANSACTIONS, INITIAL_BUDGETS } from "./data/mockData";
import "./App.css";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("finanzapp_transactions");
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  const [budgets, setBudgets] = useState(() => {
    const saved = localStorage.getItem("finanzapp_budgets");
    return saved ? JSON.parse(saved) : INITIAL_BUDGETS;
  });

  useEffect(() => {
    localStorage.setItem("finanzapp_transactions", JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem("finanzapp_budgets", JSON.stringify(budgets));
  }, [budgets]);

  const addTransaction = (newTx) => {
    setTransactions([newTx, ...transactions]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  return (
    <div className="app-layout">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="main-content">
        {activeTab === "dashboard" && <Dashboard transactions={transactions} budgets={budgets} />}
        {activeTab === "add" && <AddTransaction onAdd={addTransaction} setActiveTab={setActiveTab} />}
        {activeTab === "history" && <History transactions={transactions} onDelete={deleteTransaction} />}
        {activeTab === "budgets" && <Budgets budgets={budgets} onUpdateBudgets={setBudgets} />}
      </main>

      <Footer />
    </div>
  );
}