import { useState } from "react";
import { CATEGORIES } from "../data/mockData";

export default function AddTransaction({ onAdd, setActiveTab }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("Comida");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !amount || Number(amount) <= 0) return;

    onAdd({
      id: Date.now(),
      title: title.trim(),
      amount: parseFloat(amount),
      type,
      category: type === "income" ? "Ingresos" : category,
      date
    });

    setTitle("");
    setAmount("");
    setActiveTab("dashboard");
  };

  return (
    <div className="page-container">
      <h2>Registrar Movimiento</h2>
      <form className="form-card" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Tipo de movimiento</label>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="expense">Gasto (-)</option>
            <option value="income">Ingreso (+)</option>
          </select>
        </div>

        <div className="form-group">
          <label>Concepto o descripción</label>
          <input
            type="text"
            placeholder="Ej. Cena, Pasajes, Pago de proyecto..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Monto ($)</label>
          <input
            type="number"
            step="0.01"
            min="1"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>

        {type === "expense" && (
          <div className="form-group">
            <label>Categoría</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        )}

        <div className="form-group">
          <label>Fecha</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        </div>

        <button type="submit" className="btn-primary">Guardar Movimiento</button>
      </form>
    </div>
  );
}