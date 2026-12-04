import { useState } from "react";
import { CATEGORIES } from "../data/mockData";

export default function Budgets({ budgets, onUpdateBudgets }) {
  const [formBudgets, setFormBudgets] = useState(budgets);
  const [savedMsg, setSavedMsg] = useState(false);

  const handleChange = (cat, val) => {
    setFormBudgets({ ...formBudgets, [cat]: Number(val) });
  };

  const handleSave = (e) => {
    e.preventDefault();
    onUpdateBudgets(formBudgets);
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 2500);
  };

  return (
    <div className="page-container">
      <h2>Configurar Presupuestos Mensuales</h2>
      <form className="form-card" onSubmit={handleSave}>
        {CATEGORIES.map((cat) => (
          <div key={cat} className="form-group">
            <label>Límite mensual para {cat} ($)</label>
            <input
              type="number"
              min="0"
              value={formBudgets[cat] || 0}
              onChange={(e) => handleChange(cat, e.target.value)}
            />
          </div>
        ))}
        <button type="submit" className="btn-primary">Actualizar Límites</button>
        {savedMsg && <p className="success-banner">Presupuestos actualizados correctamente.</p>}
      </form>
    </div>
  );
}