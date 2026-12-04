import { ArrowUpCircle, ArrowDownCircle, DollarSign } from "lucide-react";
import { CATEGORIES } from "../data/mockData";

export default function Dashboard({ transactions, budgets }) {
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = totalIncome - totalExpense;

  const getSpentByCategory = (category) =>
    transactions
      .filter((t) => t.type === "expense" && t.category === category)
      .reduce((acc, t) => acc + t.amount, 0);

  return (
    <div className="page-container">
      <h2>Resumen Financiero</h2>

      <div className="cards-grid">
        <div className="card balance">
          <div className="card-header">
            <span>Balance Total</span>
            <DollarSign size={20} />
          </div>
          <h3>${balance.toLocaleString()}</h3>
        </div>

        <div className="card income">
          <div className="card-header">
            <span>Ingresos Totales</span>
            <ArrowUpCircle size={20} />
          </div>
          <h3>+${totalIncome.toLocaleString()}</h3>
        </div>

        <div className="card expense">
          <div className="card-header">
            <span>Gastos Totales</span>
            <ArrowDownCircle size={20} />
          </div>
          <h3>-${totalExpense.toLocaleString()}</h3>
        </div>
      </div>

      <div className="section-box">
        <h3>Estado de Presupuestos por Categoría</h3>
        <div className="progress-list">
          {CATEGORIES.map((cat) => {
            const spent = getSpentByCategory(cat);
            const limit = budgets[cat] || 0;
            const percentage = limit > 0 ? Math.min((spent / limit) * 100, 100) : 0;
            const isOver = spent > limit;

            return (
              <div key={cat} className="progress-item">
                <div className="progress-labels">
                  <span>{cat}</span>
                  <span className={isOver ? "text-danger" : ""}>
                    ${spent.toLocaleString()} / ${limit.toLocaleString()} ({Math.round((spent / (limit || 1)) * 100)}%)
                  </span>
                </div>
                <div className="progress-bar-bg">
                  <div
                    className={`progress-bar-fill ${isOver ? "danger" : percentage > 80 ? "warning" : ""}`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}