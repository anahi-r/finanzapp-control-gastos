import { useState } from "react";
import { Trash2, Search } from "lucide-react";
import { CATEGORIES } from "../data/mockData";

export default function History({ transactions, onDelete }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("Todas");

  const filtered = transactions.filter((t) => {
    const matchesText = t.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = filterCategory === "Todas" || t.category === filterCategory;
    return matchesText && matchesCat;
  });

  return (
    <div className="page-container">
      <h2>Historial de Movimientos</h2>

      <div className="filters-bar">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Buscar por concepto..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
          <option value="Todas">Todas las categorías</option>
          <option value="Ingresos">Ingresos</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="empty-msg">No se encontraron movimientos con esos filtros.</p>
      ) : (
        <div className="history-list">
          {filtered.map((item) => (
            <div key={item.id} className="history-item">
              <div>
                <h4>{item.title}</h4>
                <span className="badge">{item.category}</span>
                <small className="date-text"> • {item.date}</small>
              </div>
              <div className="history-actions">
                <span className={item.type === "income" ? "text-success" : "text-danger"}>
                  {item.type === "income" ? "+" : "-"}${item.amount.toLocaleString()}
                </span>
                <button className="btn-icon" onClick={() => onDelete(item.id)} title="Eliminar">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}